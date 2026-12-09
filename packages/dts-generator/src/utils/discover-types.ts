import * as path from "path";
import {
  existsSync,
  readdirSync,
  readFileSync,
  realpathSync,
  statSync,
} from "fs";

/**
 * Type packages which are not in the "@types" scope, but are recognized as
 * type dependencies when declared in package.json (like "@types/*" packages).
 */
const NON_AT_TYPES_PACKAGES = ["@openui5/types", "@sapui5/types"];

/**
 * Walks up from the given directory to the file system root and returns all
 * directories on the way (starting with the given one).
 */
function selfAndAncestors(startDir: string): string[] {
  const dirs: string[] = [];
  let dir = path.resolve(startDir);
  while (true) {
    dirs.push(dir);
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return dirs;
}

/**
 * Resolves the directory of the given package by looking into the
 * "node_modules" directories from the given directory upwards, like Node.js
 * does. Returns undefined when the package cannot be found.
 */
function findPackageDir(name: string, cwd: string): string | undefined {
  for (const dir of selfAndAncestors(cwd)) {
    const candidate = path.join(dir, "node_modules", name);
    if (existsSync(path.join(candidate, "package.json"))) {
      return candidate;
    }
  }
  return undefined;
}

/**
 * Resolves the given type package to its absolute path, plus the absolute
 * paths of the "@types/*" packages it depends on (e.g. "@openui5/types" needs
 * "@types/jquery" and "@types/qunit", but does not reference them itself, so
 * they must be in "types" as well). Dependencies whose "@types/" name is in
 * "skipTypes" are left out, as they are already included by name. Returns an
 * empty array when the package cannot be found.
 */
function resolveTypePackage(
  name: string,
  cwd: string,
  skipTypes: Set<string>,
): string[] {
  const packageDir = findPackageDir(name, cwd);
  if (!packageDir) {
    return [];
  }
  const result = [packageDir];
  let dependencies: Record<string, string> = {};
  try {
    dependencies =
      JSON.parse(readFileSync(path.join(packageDir, "package.json"), "utf8"))
        .dependencies ?? {};
  } catch {
    // no readable package.json: no dependencies
  }
  for (const dependency of Object.keys(dependencies)) {
    if (
      dependency.startsWith("@types/") &&
      !skipTypes.has(dependency.slice("@types/".length))
    ) {
      // resolve from the real location: with pnpm the dependencies are only
      // next to the real package directory, not next to the symlink
      const dependencyDir = findPackageDir(
        dependency,
        realpathSync(packageDir),
      );
      if (dependencyDir) {
        result.push(dependencyDir);
      }
    }
  }
  return result;
}

export function discoverTypes(cwd: string = process.cwd()): {
  typeRoots: string[];
  types: string[];
} {
  const declaredTypes = new Set<string>();
  const declaredNonAtTypesPackages = new Set<string>();
  for (const dir of selfAndAncestors(cwd)) {
    let pkg;
    try {
      pkg = JSON.parse(readFileSync(path.join(dir, "package.json"), "utf8"));
    } catch {
      continue; // no package.json at this level
    }
    for (const deps of [pkg.dependencies, pkg.devDependencies]) {
      if (deps) {
        for (const name of Object.keys(deps)) {
          if (name.startsWith("@types/")) {
            declaredTypes.add(name.slice("@types/".length));
          } else if (NON_AT_TYPES_PACKAGES.includes(name)) {
            declaredNonAtTypesPackages.add(name);
          }
        }
      }
    }
    break;
  }

  const typeRoots: string[] = [];
  const types = new Set<string>();
  for (const dir of selfAndAncestors(cwd)) {
    const candidate = path.join(dir, "node_modules", "@types");
    try {
      for (const entry of readdirSync(candidate, { withFileTypes: true })) {
        if (!declaredTypes.has(entry.name)) {
          continue;
        }
        // Accept both real directories and symlinks that resolve to
        // directories (pnpm uses symlinks in node_modules).
        const isDir =
          entry.isDirectory() ||
          (entry.isSymbolicLink() &&
            statSync(path.join(candidate, entry.name)).isDirectory());
        if (isDir) {
          types.add(entry.name);
        }
      }
      typeRoots.push(candidate);
    } catch {
      // doesn't exist at this level
    }
  }

  // Packages outside of the "@types" scope cannot be found via "typeRoots",
  // so they are added to "types" with their absolute path.
  for (const name of declaredNonAtTypesPackages) {
    for (const packageDir of resolveTypePackage(name, cwd, types)) {
      types.add(packageDir);
    }
  }

  return { typeRoots, types: [...types] };
}

/**
 * Returns the "typeRoots" and "types" compiler options to use for the compile
 * check: the type packages discovered from package.json plus the given
 * additional type packages.
 *
 * Additional packages given with a scoped name (like "@openui5/types") are
 * resolved to their absolute path, because TypeScript cannot find them via
 * "typeRoots". Other names (like "jquery") are passed on as they are.
 *
 * Returns an empty object when neither type roots nor types were found, so
 * the TypeScript defaults apply.
 */
export function getTypeOptionsForCheck(
  additionalTypePackages: string[] = [],
  cwd: string = process.cwd(),
): { typeRoots?: string[]; types?: string[] } {
  const discovered = discoverTypes(cwd);
  const types = new Set(discovered.types);
  for (const name of additionalTypePackages) {
    const resolved = name.startsWith("@")
      ? resolveTypePackage(name, cwd, types)
      : [];
    if (resolved.length > 0) {
      resolved.forEach((packageDir) => types.add(packageDir));
    } else {
      types.add(name);
    }
  }

  if (discovered.typeRoots.length === 0 && types.size === 0) {
    return {};
  }
  return {
    ...(discovered.typeRoots.length > 0 && {
      typeRoots: discovered.typeRoots,
    }),
    types: [...types],
  };
}
