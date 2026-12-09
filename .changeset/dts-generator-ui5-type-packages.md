---
"@ui5/dts-generator": patch
---

Compile check: also discover `@openui5/types` and `@sapui5/types` (and the `@types/*` packages they depend on) as type dependencies, and resolve scoped package names given in `dependenciesTypePackagesForCheck`. Before, passing `@openui5/types` failed with "Cannot find type definition file".
