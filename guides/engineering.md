# Compiler structure and conventions

Velm compiles resolved Kotlin IR to checked IR/ABI planning, Yul and the pinned solc backend for Shanghai EVM. Reference Solidity/native execution is verification, never substituted compiler output.

| Module | Responsibility |
| --- | --- |
| `language` | Trusted contract API types, markers and intrinsics |
| `compiler` | Kotlin analysis, IR, validation, ABI and Yul target in separate packages |
| `toolchain` | Backend setup/integrity/execution and owned-process lifecycle |
| `pipeline` | Shared CLI/JVM compilation orchestration and artifacts |
| `cli` | Commands, initialization, help and local project tests |

Production roles are api, ir, validation, kotlin, target, abi, toolchain, pipeline and cli. Actual compiled-bytecode rules verify one role per class and forbidden dependency directions, including real negative fixtures. Source analysis cannot consume ABI/target results; toolchain cannot import compiler internals; CLI uses the shared pipeline. Read the product's `docs/ENGINEERING.md` and ArchitectureTest before changing boundaries.

Kotlin conventions are enforced with locked Spotless/ktlint and selected detekt complexity/naming defaults. No suppression baseline or formatter bypass is allowed. Upstream files/licenses remain verbatim. File/package/module names must match declared ownership and source sets.

Maintainer Python lives in testing/tools and is excluded from runtime distribution. Shared EVM transport, ledger oracle and installed-CLI support are separate from suite entry points. Ruff enforces complexity10/statement50 and checks cannot disappear under Python optimization. Examples, external fixtures, quality tooling and product runtime have distinct roles; do not hide tests merely to change language statistics.
