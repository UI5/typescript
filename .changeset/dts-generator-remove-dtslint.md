---
"@ui5/dts-generator": major
---

Remove the dtslint check, which was only needed for publishing the types at DefinitelyTyped as `@types/openui5`.

BREAKING CHANGE: the `checkDtslint` API, the `CheckDtslintConfig` type and the `--checkDtslint` option of `runCheck` have been removed. The dependencies `@definitelytyped/dtslint`, `@definitelytyped/eslint-plugin` and `resolve` are no longer installed.
