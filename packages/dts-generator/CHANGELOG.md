# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 5.0.0

### Major Changes

- [#682](https://github.com/UI5/typescript/pull/682) [`7601964`](https://github.com/UI5/typescript/commit/7601964a2bb23d3191e3a22b954d24145e15e8b2) Thanks [@akudev](https://github.com/akudev)! - Remove the dtslint check, which was only needed for publishing the types at DefinitelyTyped as `@types/openui5`.

  BREAKING CHANGE: the `checkDtslint` API, the `CheckDtslintConfig` type and the `--checkDtslint` option of `runCheck` have been removed. The dependencies `@definitelytyped/dtslint`, `@definitelytyped/eslint-plugin` and `resolve` are no longer installed.

### Patch Changes

- [#682](https://github.com/UI5/typescript/pull/682) [`7601964`](https://github.com/UI5/typescript/commit/7601964a2bb23d3191e3a22b954d24145e15e8b2) Thanks [@akudev](https://github.com/akudev)! - Compile check: also discover `@openui5/types` and `@sapui5/types` (and the `@types/*` packages they depend on) as type dependencies, and resolve scoped package names given in `dependenciesTypePackagesForCheck`. Before, passing `@openui5/types` failed with "Cannot find type definition file".

## 4.0.6

### Patch Changes

- [#651](https://github.com/UI5/typescript/pull/651) [`6b650fb`](https://github.com/UI5/typescript/commit/6b650fb5f0e6a20c3cd2f09e8d80824579753bb4) Thanks [@akudev](https://github.com/akudev)! - Updated dependencies

## [4.0.5](https://github.com/UI5/typescript/compare/@ui5/dts-generator@4.0.4...@ui5/dts-generator@4.0.5) (2026-05-29)

### Bug Fixes

- **dts-generator:** regenerate api-report from monorepo root context ([c506db9](https://github.com/UI5/typescript/commit/c506db9a910b5254aabe28db6be59c1dd74abb9e))

## [4.0.4](https://github.com/UI5/typescript/compare/@ui5/dts-generator@4.0.3...@ui5/dts-generator@4.0.4) (2026-05-29)

### Bug Fixes

- **dts-generator:** escape [@types](https://github.com/types) in TSDoc to fix api-extractor report ([035233f](https://github.com/UI5/typescript/commit/035233f141dd105fbb900774ecb241f83b5ebcd5))

## [4.0.3](https://github.com/UI5/typescript/compare/@ui5/dts-generator@4.0.2...@ui5/dts-generator@4.0.3) (2026-05-29)

### Bug Fixes

- **dts-generator:** add [@types](https://github.com/types) discovery to generate check-compile path ([fe0da50](https://github.com/UI5/typescript/commit/fe0da50165eeace90230e8872bb2083b0f5c9cbf))

## [4.0.2](https://github.com/UI5/typescript/compare/@ui5/dts-generator@4.0.1...@ui5/dts-generator@4.0.2) (2026-05-28)

### Bug Fixes

- **dts-generator:** fix runCheck for TS6 compatibility ([4932904](https://github.com/UI5/typescript/commit/4932904aff94bd6c5264ca18cae2b5ae6679a581))

## [4.0.1](https://github.com/UI5/typescript/compare/@ui5/dts-generator@4.0.0...@ui5/dts-generator@4.0.1) (2026-05-26)

### Bug Fixes

- **dts-generator:** align module option with moduleResolution for TS6 ([1c3293e](https://github.com/UI5/typescript/commit/1c3293e1903dd3520226776c40c353c87bc6ccb9))

## [4.0.0](https://github.com/UI5/typescript/compare/@ui5/dts-generator@3.11.0...@ui5/dts-generator@4.0.0) (2026-05-11)

### Bug Fixes

- **dts-generator:** add explicit @types/node devDependency ([e930e8c](https://github.com/UI5/typescript/commit/e930e8c6e18ce9e6dfab55080b543f15400072b9))
- **dts-generator:** address review comment ([7b656a3](https://github.com/UI5/typescript/commit/7b656a3d189f71cb21fa20311fbb7b428e3bd296))

- chore(dts-generator)!: update TypeScript to 6.0.3 across repo ([050d7df](https://github.com/UI5/typescript/commit/050d7df30c5d9b7bfb7614058493f2bab7be9189))
- feat(dts-generator)!: drop Node.js 16/18 support, require >=20 ([1d2518f](https://github.com/UI5/typescript/commit/1d2518fdb72ac9361497ff052ed90e74362a949b))

### BREAKING CHANGES

- The re-exported ModuleResolutionKind enum no longer
  includes the deprecated NodeJs value. Consumers using
  ModuleResolutionKind.NodeJs must switch to Node16.
  The runCheck CLI now uses Node16 module resolution instead of Node10,
  which enforces file extensions and respects package.json exports.

Adapt all tsconfigs for TS6 changed defaults:

- explicit types arrays (TS6 defaults to [])
- explicit rootDir (TS6 requires it with outDir)
- explicit strict: false where previously relying on default
- moduleResolution: "node" → "bundler" in test-packages
- dedicated tsconfig for API type-check test (TS6 errors on tsc + files

* tsconfig)

- The minimum supported Node.js version is now 20.0.0.
  CI tests on Node 22 and 24 only.

## [3.11.0](https://github.com/UI5/typescript/compare/@ui5/dts-generator@3.10.1...@ui5/dts-generator@3.11.0) (2026-04-24)

### Features

- **dts-generator:** add bindContext declarations and tests to TypedJSONModel ([b2575d1](https://github.com/UI5/typescript/commit/b2575d12456b99a4b9385ce785e1d21d4337a1e8))
- **dts-generator:** add bindList declarations and tests to TypedJSONModel ([2064445](https://github.com/UI5/typescript/commit/2064445468fb6bf22628db032a14abcf6236cbe8))
- **dts-generator:** add bindProperty declarations and tests to TypedJSONModel ([66a87f5](https://github.com/UI5/typescript/commit/66a87f5ef68332c23147600857d138d1ea8f791a))
- **dts-generator:** add bindTree declarations and tests to TypedJSONModel ([ab756ba](https://github.com/UI5/typescript/commit/ab756ba7c33f5173107aa74badfa423e057a208d))
- **dts-generator:** add getMessagesByPath declarations and tests to TypedJSONModel ([b7ecc5d](https://github.com/UI5/typescript/commit/b7ecc5d9e11d39a1343be84ecc5028276bc16a90))

## [3.10.1](https://github.com/UI5/typescript/compare/@ui5/dts-generator@3.10.0...@ui5/dts-generator@3.10.1) (2026-01-26)

### Reverts

- **dts-generator:** revert add getOriginalProperty declarations and tests to TypedJSONModel ([#537](https://github.com/UI5/typescript/issues/537)) ([9b90b1b](https://github.com/UI5/typescript/commit/9b90b1bd83dc0669daac97c16a1750c1c333fe8f))

## [3.10.0](https://github.com/UI5/typescript/compare/@ui5/dts-generator@3.9.1...@ui5/dts-generator@3.10.0) (2026-01-20)

### Features

- **typed-json-model:** add getOriginalProperty declarations and tests to TypedJSONModel ([#534](https://github.com/UI5/typescript/issues/534)) ([ae4ba2e](https://github.com/UI5/typescript/commit/ae4ba2eec5359cee8d4153624c555a25876dd33e))

## [3.9.1](https://github.com/UI5/typescript/compare/@ui5/dts-generator@3.9.0...@ui5/dts-generator@3.9.1) (2025-10-15)

**Note:** Version bump only for package @ui5/dts-generator

## [3.9.0](https://github.com/UI5/typescript/compare/@ui5/dts-generator@3.8.1...@ui5/dts-generator@3.9.0) (2025-10-13)

### Features

- **dts-generator:** introduce new directive for modules with named exports ([#525](https://github.com/UI5/typescript/issues/525)) ([26e96b3](https://github.com/UI5/typescript/commit/26e96b3a1be30e9c55d9a28672d42dcf98f8b797))

## [3.8.1](https://github.com/UI5/typescript/compare/@ui5/dts-generator@3.8.0...@ui5/dts-generator@3.8.1) (2025-10-13)

### Bug Fixes

- **dts-generator:** fix more derived type names for module:\* classes ([#523](https://github.com/UI5/typescript/issues/523)) ([0233f8e](https://github.com/UI5/typescript/commit/0233f8e8a8b9550bc080f57a9db980bd655c2f9d))

## [3.8.0](https://github.com/UI5/typescript/compare/@ui5/dts-generator@3.7.4...@ui5/dts-generator@3.8.0) (2025-08-08)

### Features

- **dts-generator:** add TypedJSONModel ([#516](https://github.com/UI5/typescript/issues/516)) ([0573f46](https://github.com/UI5/typescript/commit/0573f46f04e1856d80535b89b0a29df89dbec484))

## [3.7.4](https://github.com/SAP/ui5-typescript/compare/@ui5/dts-generator@3.7.2...@ui5/dts-generator@3.7.4) (2025-06-24)

### Bug Fixes

- **dts-generator:** fix name of $Settings interface for module:\* classes ([#505](https://github.com/SAP/ui5-typescript/issues/505)) ([b6c0fe5](https://github.com/SAP/ui5-typescript/commit/b6c0fe52c1603042439df035b5ba8f5439b732f8))
- **dts-generator:** in function typedefs, parse types properly ([#508](https://github.com/SAP/ui5-typescript/issues/508)) ([06e6c57](https://github.com/SAP/ui5-typescript/commit/06e6c57417e507f0bae96233c947055cb70a302b))
- **dts-generator:** support rest parameters in functions in nested types ([#507](https://github.com/SAP/ui5-typescript/issues/507)) ([095bae6](https://github.com/SAP/ui5-typescript/commit/095bae6c68dd76a7172a5c2ac8a198204da805d7))

## [3.7.3](https://github.com/SAP/ui5-typescript/compare/@ui5/dts-generator@3.7.2...@ui5/dts-generator@3.7.3) (2025-06-24)

### Bug Fixes

- **dts-generator:** fix name of $Settings interface for module:\* classes ([#505](https://github.com/SAP/ui5-typescript/issues/505)) ([b6c0fe5](https://github.com/SAP/ui5-typescript/commit/b6c0fe52c1603042439df035b5ba8f5439b732f8))
- **dts-generator:** in function typedefs, parse types properly ([#508](https://github.com/SAP/ui5-typescript/issues/508)) ([06e6c57](https://github.com/SAP/ui5-typescript/commit/06e6c57417e507f0bae96233c947055cb70a302b))
- **dts-generator:** support rest parameters in functions in nested types ([#507](https://github.com/SAP/ui5-typescript/issues/507)) ([095bae6](https://github.com/SAP/ui5-typescript/commit/095bae6c68dd76a7172a5c2ac8a198204da805d7))

## [3.7.2](https://github.com/SAP/ui5-typescript/compare/@ui5/dts-generator@3.7.1...@ui5/dts-generator@3.7.2) (2025-05-15)

### Bug Fixes

- **dts-generator:** handle enum values properly which are quoted strings ([#504](https://github.com/SAP/ui5-typescript/issues/504)) ([4a24f25](https://github.com/SAP/ui5-typescript/commit/4a24f259af2ea13f4dd516b9c9b14941233464fc))

## [3.7.1](https://github.com/SAP/ui5-typescript/compare/@ui5/dts-generator@3.7.0...@ui5/dts-generator@3.7.1) (2025-04-24)

### Bug Fixes

- **dts-generator:** detect broken method names and throw error ([bb26fd6](https://github.com/SAP/ui5-typescript/commit/bb26fd62b34f270b18630813f3cd8e7e1ed958dd))

## [3.7.0](https://github.com/SAP/ui5-typescript/compare/@ui5/dts-generator@3.6.1...@ui5/dts-generator@3.7.0) (2025-03-14)

### Features

- **dts-generator:** support optional fields (class properties) ([#497](https://github.com/SAP/ui5-typescript/issues/497)) ([90e66c7](https://github.com/SAP/ui5-typescript/commit/90e66c74fa048ba00e157f32076638306556329d))

## [3.6.1](https://github.com/SAP/ui5-typescript/compare/@ui5/dts-generator@3.6.0...@ui5/dts-generator@3.6.1) (2025-03-12)

### Bug Fixes

- **dts-generator:** adapt eslintrc rules to what is in dt repo ([#495](https://github.com/SAP/ui5-typescript/issues/495)) ([e361741](https://github.com/SAP/ui5-typescript/commit/e361741341359e1a61d853213cba51966687c7e4))

## [3.6.0](https://github.com/SAP/ui5-typescript/compare/@ui5/dts-generator@3.5.0...@ui5/dts-generator@3.6.0) (2025-03-12)

### Bug Fixes

- **dts-generator:** fix download-apijson by querying differently ([#489](https://github.com/SAP/ui5-typescript/issues/489)) ([0e7e951](https://github.com/SAP/ui5-typescript/commit/0e7e9514e42747c6bf517af7c94e5ae3ebe7f582))

### Features

- **dts-generator:** allow "esmOnly" in directives and "readonly" props ([#491](https://github.com/SAP/ui5-typescript/issues/491)) ([b2c4d50](https://github.com/SAP/ui5-typescript/commit/b2c4d509e51bf2ecb9e820175c391d22955d35ab))

## [3.5.0](https://github.com/SAP/ui5-typescript/compare/@ui5/dts-generator@3.4.1...@ui5/dts-generator@3.5.0) (2025-02-08)

### Features

- **dts-generator:** improve support for function types ([#487](https://github.com/SAP/ui5-typescript/issues/487)) ([28b412e](https://github.com/SAP/ui5-typescript/commit/28b412e73cafe7888aa79b8855e1da9745876322))

### Reverts

- support constructor types and option parameters in function types ([#485](https://github.com/SAP/ui5-typescript/issues/485)) ([#486](https://github.com/SAP/ui5-typescript/issues/486)) ([27ce957](https://github.com/SAP/ui5-typescript/commit/27ce957db450e6c8fe9ab455dc588f083310aa4c))

## [3.4.1](https://github.com/SAP/ui5-typescript/compare/@ui5/dts-generator@3.4.0...@ui5/dts-generator@3.4.1) (2025-01-08)

### Bug Fixes

- take the changed enum representation into account for array types ([#483](https://github.com/SAP/ui5-typescript/issues/483)) ([1a1a660](https://github.com/SAP/ui5-typescript/commit/1a1a6609a69c6f6ad57c7d078e4e282a16e59d04))

## [3.4.0](https://github.com/SAP/ui5-typescript/compare/@ui5/dts-generator@3.3.1...@ui5/dts-generator@3.4.0) (2025-01-08)

### Features

- **dts-generator:** change how enums are referenced in the generated… ([#478](https://github.com/SAP/ui5-typescript/issues/478)) ([42fc290](https://github.com/SAP/ui5-typescript/commit/42fc290bb359a2962949a7d6da32407b69f01c32))

## [3.3.1](https://github.com/SAP/ui5-typescript/compare/@ui5/dts-generator@3.3.0...@ui5/dts-generator@3.3.1) (2024-09-11)

### Bug Fixes

- **dts-generator:** align deprecation/experimental tags with UI5 SDK ([#469](https://github.com/SAP/ui5-typescript/issues/469)) ([aa36d21](https://github.com/SAP/ui5-typescript/commit/aa36d21309695d8cd30a77b192f495df8db75101))

## [3.3.0](https://github.com/SAP/ui5-typescript/compare/@ui5/dts-generator@3.2.0...@ui5/dts-generator@3.3.0) (2024-07-04)

### Features

- **dts-generator:** allow changing names in .dtsgenrc overlays ([#464](https://github.com/SAP/ui5-typescript/issues/464)) ([5d5e690](https://github.com/SAP/ui5-typescript/commit/5d5e69082b174c2336ce36d9c90401eab49da60c))

## [3.2.0](https://github.com/SAP/ui5-typescript/compare/@ui5/dts-generator@3.1.0...@ui5/dts-generator@3.2.0) (2024-06-27)

### Features

- **dts-generator:** add user-agent to HTTP requests ([#462](https://github.com/SAP/ui5-typescript/issues/462)) ([b65eafa](https://github.com/SAP/ui5-typescript/commit/b65eafab80155b548c5abc7e9e175a04987a5669))

## [3.1.0](https://github.com/SAP/ui5-typescript/compare/@ui5/dts-generator@3.0.2...@ui5/dts-generator@3.1.0) (2024-05-07)

### Features

- add dependenciesTypePackagesForCheck option ([#451](https://github.com/SAP/ui5-typescript/issues/451)) ([2b2259b](https://github.com/SAP/ui5-typescript/commit/2b2259bde8eb8722b988b14f5884c4abae8e41c3))
- **dts-generator:** add download-apijson API and CLI ([49f0db2](https://github.com/SAP/ui5-typescript/commit/49f0db20d917a9820767814326f037c80e4ea64c))

## [3.0.2](https://github.com/SAP/ui5-typescript/compare/@ui5/dts-generator@3.0.1...@ui5/dts-generator@3.0.2) (2024-04-26)

### Bug Fixes

- make the dtslint dependency a real one, as it is used at runtime ([#450](https://github.com/SAP/ui5-typescript/issues/450)) ([9fbf892](https://github.com/SAP/ui5-typescript/commit/9fbf892212b56a964abf7539f5e9eed869b22197))

## [3.0.1](https://github.com/SAP/ui5-typescript/compare/@ui5/dts-generator@3.0.0...@ui5/dts-generator@3.0.1) (2024-04-25)

### Bug Fixes

- dtslint adaptations ([#447](https://github.com/SAP/ui5-typescript/issues/447)) ([944411c](https://github.com/SAP/ui5-typescript/commit/944411c2cdcb136c8e9f40560dbc954b5563c9ea))
- set up the dtslint temp folder only when needed ([#449](https://github.com/SAP/ui5-typescript/issues/449)) ([2a4f38e](https://github.com/SAP/ui5-typescript/commit/2a4f38e9fd6bab591e3ae6058283bbe3a4133b6b))

## [3.0.0](https://github.com/SAP/ui5-typescript/compare/@ui5/dts-generator@2.3.2...@ui5/dts-generator@3.0.0) (2024-04-25)

### Features

- HUGE update to the currently used generator ([1b2fbf5](https://github.com/SAP/ui5-typescript/commit/1b2fbf550678d12502abee3f5abf258dd0ab5fa9)). This change updates the dts-generator from the vastly outdated version 2.3.2 to the one developed internally over the past years, which is used to generate the new production-ready type definitions for UI5. The new dts-generator is based on the old version which was developed here, but has undergone huge changes and extensions. These changes include:
  - Conversion of the implementation to TypeScript
  - Creation of type definitions which declare ES modules instead of globals
    (globals are still supported as alternative generator output, though)
  - Entirely new API
  - Loads of adaptations to generate better type definitions (partly
    depending on changes in the UI5 codebase, so this new version might not
    run with `api.json` files generated by older versions of the UI5 tooling, like those provided with UI5 versions like 1.90)
  - MUCH more... in general better consider this to be a new
    project, although at the core of it quite some parts of the old
    implementation and overall structure are still there

### Bug Fixes

- avoid potential polynomial RegExp execution in type-parser ([#439](https://github.com/SAP/ui5-typescript/issues/439)) ([2e03607](https://github.com/SAP/ui5-typescript/commit/2e036073a0ab452f20297ab3646fe9493c83cca0))

### BREAKING CHANGES

- The API and behavior and generation results of the
  dts-generator have completely changed (See above). To migrate, basically re-write
  the usage of it.

## [2.3.2](https://github.com/SAP/ui5-typescript/compare/@ui5/dts-generator@2.3.1...@ui5/dts-generator@2.3.2) (2022-11-15)

**Note:** Version bump only for package @ui5/dts-generator

## [2.3.1](https://github.com/SAP/ui5-typescript/compare/@ui5/dts-generator@2.3.0...@ui5/dts-generator@2.3.1) (2022-01-18)

### Bug Fixes

- update project dependencies and fix tests ([#313](https://github.com/SAP/ui5-typescript/issues/313)) ([62626f4](https://github.com/SAP/ui5-typescript/commit/62626f4069d0fa701528d84ae431ccc2a4b69933))

## [2.3.0](https://github.com/SAP/ui5-typescript/compare/v2.2.1...v2.3.0) (2021-07-14)

### Features

- enable use for custom namespaces ([#272](https://github.com/SAP/ui5-typescript/issues/272)) ([874111d](https://github.com/SAP/ui5-typescript/commit/874111d68b3255f794a280bc28ac3ad231ceb6b6))

## [2.2.1](https://github.com/SAP/ui5-typescript/compare/v2.2.0...v2.2.1) (2021-04-22)

### Bug Fixes

- enable auto-complete for methods overriding ([#245](https://github.com/SAP/ui5-typescript/issues/245)) ([f5d9474](https://github.com/SAP/ui5-typescript/commit/f5d947489fcbc820cdb03a019f188c41413a5429))

## [2.2.0](https://github.com/SAP/ui5-typescript/compare/v2.1.0...v2.2.0) (2021-02-16)

### Features

- export replacement interfaces for module declaration ([#222](https://github.com/SAP/ui5-typescript/issues/222)) ([1a5dc02](https://github.com/SAP/ui5-typescript/commit/1a5dc02adfd0dc44f4c3fd53bcd371079cb20bfd))

## [2.1.0](https://github.com/SAP/ui5-typescript/compare/v2.0.6...v2.1.0) (2021-01-28)

### Features

- align set of allowedProperties with newer UI5 versions ([#218](https://github.com/SAP/ui5-typescript/issues/218)) ([e28646b](https://github.com/SAP/ui5-typescript/commit/e28646b8ac5734f886351074f41e7b100ac5f66f))
- Support UI5 interfaces extending classes or other interfaces ([#217](https://github.com/SAP/ui5-typescript/issues/217)) ([503fa56](https://github.com/SAP/ui5-typescript/commit/503fa56b37a8a350074fba1956e8786ae4976ae1))

## [2.0.6](https://github.com/SAP/ui5-typescript/compare/v2.0.5...v2.0.6) (2020-12-22)

### Bug Fixes

- namespaces may be **both** types and runtime structure ([#208](https://github.com/SAP/ui5-typescript/issues/208)) ([6d7480e](https://github.com/SAP/ui5-typescript/commit/6d7480e5db40450acba3867716cad545c1929394)), closes [#51](https://github.com/SAP/ui5-typescript/issues/51)

## [2.0.5](https://github.com/SAP/ui5-typescript/compare/v2.0.4...v2.0.5) (2020-11-25)

### Bug Fixes

- oClassInfo in extend method is incomplete ([#194](https://github.com/SAP/ui5-typescript/issues/194)) ([7064812](https://github.com/SAP/ui5-typescript/commit/70648125bcb46584cc11a715c53060649d9105a2))

## [2.0.4](https://github.com/SAP/ui5-typescript/compare/v2.0.3...v2.0.4) (2020-09-08)

### Bug Fixes

- missing prettier dependency. ([24e0afc](https://github.com/SAP/ui5-typescript/commit/24e0afca1aab9a52b372a966751caa3d28bcf213))

## [2.0.3](https://github.com/SAP/ui5-typescript/compare/v2.0.2...v2.0.3) (2020-09-07)

### Bug Fixes

- missing lib folder in published package ([a708ab4](https://github.com/SAP/ui5-typescript/commit/a708ab47cc30eb205e5d50e46e821fb31709c123))

## [2.0.2](https://github.com/SAP/ui5-typescript/compare/v2.0.1...v2.0.2) (2020-09-01)

### Bug Fixes

- incorrect "this" type inside `oClassInfo` parameter of `extend` method ([#171](https://github.com/SAP/ui5-typescript/issues/171)) ([1290e60](https://github.com/SAP/ui5-typescript/commit/1290e60a8b9d5b83d471bdbce1337d4d7339ac40))

## [2.0.1](https://github.com/SAP/ui5-typescript/compare/v2.0.0...v2.0.1) (2020-05-21)

### Bug Fixes

- **dts-generator:** directive to ignore api.json symbols by fqn. ([f328662](https://github.com/SAP/ui5-typescript/commit/f3286622c274b01dd6a3194ebd8d0f827792ddb1))

## [2.0.0](https://github.com/SAP/ui5-typescript/compare/v1.60.5...v2.0.0) (2020-05-13)

### Features

- better naming for mSetting interfaces ([8a3091d](https://github.com/SAP/ui5-typescript/commit/8a3091da7535240f96996f47a0aa80821d1f2c68))
- support skipping of UI5 symbols by FQN. ([758b0b0](https://github.com/SAP/ui5-typescript/commit/758b0b044b198b1f1ce6a85ef681f14343277fc5))

## [1.60.5](https://github.com/SAP/ui5-typescript/compare/v1.60.4...v1.60.5) (2019-11-25)

## [1.60.4](https://github.com/SAP/ui5-typescript/compare/v1.60.3...v1.60.4) (2019-11-19)

## [1.60.3](https://github.com/SAP/ui5-typescript/compare/v1.60.2...v1.60.3) (2019-09-10)

## [1.60.2](https://github.com/SAP/ui5-typescript/compare/v1.60.1...v1.60.2) (2019-07-22)

## [1.60.1](https://github.com/SAP/ui5-typescript/compare/v1.60.0...v1.60.1) (2019-07-17)

## [1.60.0](https://github.com/SAP/ui5-typescript/compare/v1.65.1...v1.60.0) (2019-07-15)

### Features

- Ignore restricted interfaces ([#29](https://github.com/SAP/ui5-typescript/issues/29)) ([6ba301d](https://github.com/SAP/ui5-typescript/commit/6ba301d7f1a218d2ab9ea1c3481dcdae0a3dd14a))

## [1.65.0](https://github.com/SAP/ui5-typescript/compare/v1.64.1...v1.65.0) (2019-05-09)
