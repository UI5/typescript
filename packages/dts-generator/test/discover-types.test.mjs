// Tests for the discovery of type packages used in the compile check.
// Run after building: node --test test/
import { test, describe, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import ts from "typescript";
import {
  discoverTypes,
  getTypeOptionsForCheck,
} from "../dist/utils/discover-types.js";

let projectDir;

beforeEach(() => {
  // realpath: on macOS the temp dir is behind a symlink (/var -> /private/var)
  projectDir = fs.realpathSync(
    fs.mkdtempSync(path.join(os.tmpdir(), "dts-gen-discover-types-")),
  );
});

afterEach(() => {
  fs.rmSync(projectDir, { recursive: true, force: true });
});

/** writes the package.json of the test project with the given devDependencies */
function writeProjectPackageJson(devDependencies) {
  fs.writeFileSync(
    path.join(projectDir, "package.json"),
    JSON.stringify({ name: "test-project", devDependencies }),
  );
}

/**
 * creates a minimal fake package with an index.d.ts in the node_modules
 * directory below baseDir (default: the test project)
 */
function addFakePackage(
  name,
  { dts = "export {};", dependencies = {}, baseDir = projectDir } = {},
) {
  const dir = path.join(baseDir, "node_modules", name);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(
    path.join(dir, "package.json"),
    JSON.stringify({
      name,
      version: "1.0.0",
      types: "index.d.ts",
      dependencies,
    }),
  );
  fs.writeFileSync(path.join(dir, "index.d.ts"), dts);
  return dir;
}

describe("discoverTypes", () => {
  test("finds declared @types packages", () => {
    writeProjectPackageJson({ "@types/jquery": "1.0.0" });
    addFakePackage("@types/jquery");
    addFakePackage("@types/undeclared");

    const result = discoverTypes(projectDir);

    assert.deepEqual(result.types, ["jquery"]);
    assert.deepEqual(result.typeRoots, [
      path.join(projectDir, "node_modules", "@types"),
    ]);
  });

  for (const name of ["@openui5/types", "@sapui5/types"]) {
    test(`finds declared ${name} by absolute path`, () => {
      writeProjectPackageJson({ [name]: "1.0.0" });
      const packageDir = addFakePackage(name);

      const result = discoverTypes(projectDir);

      assert.deepEqual(result.types, [packageDir]);
      assert.deepEqual(result.typeRoots, []);
    });
  }

  test("adds the @types dependencies of @openui5/types, even when not declared", () => {
    writeProjectPackageJson({ "@openui5/types": "1.0.0" });
    const ui5Dir = addFakePackage("@openui5/types", {
      dependencies: { "@types/jquery": "1.0.0", "@types/qunit": "1.0.0" },
    });
    const jqueryDir = addFakePackage("@types/jquery");
    const qunitDir = addFakePackage("@types/qunit");

    const result = discoverTypes(projectDir);

    assert.deepEqual(result.types, [ui5Dir, jqueryDir, qunitDir]);
    assert.deepEqual(result.typeRoots, [
      path.join(projectDir, "node_modules", "@types"),
    ]);
  });

  test("does not add @types dependencies of @openui5/types again when declared", () => {
    writeProjectPackageJson({
      "@openui5/types": "1.0.0",
      "@types/jquery": "1.0.0",
    });
    const ui5Dir = addFakePackage("@openui5/types", {
      dependencies: { "@types/jquery": "1.0.0" },
    });
    addFakePackage("@types/jquery");

    assert.deepEqual(discoverTypes(projectDir).types, ["jquery", ui5Dir]);
  });

  test("finds the @types dependencies of @openui5/types in a pnpm layout", () => {
    // pnpm: node_modules/@openui5/types is a symlink into the store, and its
    // dependencies are only next to the real directory in the store
    writeProjectPackageJson({ "@openui5/types": "1.0.0" });
    const storeDir = path.join(
      projectDir,
      "node_modules",
      ".pnpm",
      "@openui5+types@1.0.0",
    );
    const realUi5Dir = addFakePackage("@openui5/types", {
      dependencies: { "@types/jquery": "1.0.0" },
      baseDir: storeDir,
    });
    const jqueryDir = addFakePackage("@types/jquery", { baseDir: storeDir });
    const linkedUi5Dir = path.join(
      projectDir,
      "node_modules",
      "@openui5",
      "types",
    );
    fs.mkdirSync(path.dirname(linkedUi5Dir), { recursive: true });
    fs.symlinkSync(realUi5Dir, linkedUi5Dir, "dir");

    assert.deepEqual(discoverTypes(projectDir).types, [
      linkedUi5Dir,
      jqueryDir,
    ]);
  });

  test("ignores a declared @openui5/types which is not installed", () => {
    writeProjectPackageJson({ "@openui5/types": "1.0.0" });

    assert.deepEqual(discoverTypes(projectDir), { typeRoots: [], types: [] });
  });
});

describe("getTypeOptionsForCheck", () => {
  test("returns no options when nothing is found", () => {
    writeProjectPackageJson({});

    assert.deepEqual(getTypeOptionsForCheck([], projectDir), {});
  });

  test("resolves additional scoped packages to absolute paths, also without any @types dir", () => {
    writeProjectPackageJson({});
    const packageDir = addFakePackage("@openui5/types");

    assert.deepEqual(getTypeOptionsForCheck(["@openui5/types"], projectDir), {
      types: [packageDir],
    });
  });

  test("passes unscoped and unresolvable additional packages on unchanged", () => {
    writeProjectPackageJson({ "@types/jquery": "1.0.0" });
    addFakePackage("@types/jquery");

    assert.deepEqual(
      getTypeOptionsForCheck(["qunit", "@not/installed"], projectDir),
      {
        typeRoots: [path.join(projectDir, "node_modules", "@types")],
        types: ["jquery", "qunit", "@not/installed"],
      },
    );
  });

  test("does not add a package twice when declared and given as additional package", () => {
    writeProjectPackageJson({ "@openui5/types": "1.0.0" });
    const packageDir = addFakePackage("@openui5/types");

    assert.deepEqual(getTypeOptionsForCheck(["@openui5/types"], projectDir), {
      types: [packageDir],
    });
  });

  test("the returned options let TypeScript compile against @openui5/types next to @types packages", () => {
    // the situation which failed before: a node_modules/@types dir exists, so "typeRoots"
    // is set, and "@openui5/types" could then not be resolved by name
    writeProjectPackageJson({ "@openui5/types": "1.0.0" });
    // like the real @openui5/types: uses the jQuery types without referencing them
    addFakePackage("@types/jquery", {
      dts: "declare namespace JQuery { type Event = { type: string }; }",
    });
    addFakePackage("@openui5/types", {
      dependencies: { "@types/jquery": "1.0.0" },
      dts:
        "declare namespace jQuery { export type Event = JQuery.Event; }\n" +
        'declare module "sap/ui/core/Control" { export default class Control { getId(): string; } }',
    });
    const mainFile = path.join(projectDir, "main.ts");
    fs.writeFileSync(
      mainFile,
      'import Control from "sap/ui/core/Control";\nexport const id: string = new Control().getId();\n',
    );

    const options = {
      noEmit: true,
      strict: true,
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      ...getTypeOptionsForCheck([], projectDir),
    };
    const program = ts.createProgram([mainFile], options);
    const diagnostics = ts
      .getPreEmitDiagnostics(program)
      .map((d) => ts.flattenDiagnosticMessageText(d.messageText, "\n"));

    assert.deepEqual(diagnostics, []);
  });
});
