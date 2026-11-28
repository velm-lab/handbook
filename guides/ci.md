# CI and executable controls

The compiler implements its own read-only `policy`, `verify` matrix and always-run `gate`. The matrix has standard and assurance entries with fail-fast disabled. Both entries and policy must succeed; missing/skipped/cancelled/failed requirements fail the gate. This handbook does not install those controls for unrelated repositories.

Standard covers strict JVM/architecture checks, real quality/checksum violations, exact archives, installed CLI/JVM journeys on JDK17/21 and scalar/ledger/nested/core-ERC20 native suites. Assurance covers deterministic seeded differential campaigns, reduction and external replay, runtime tampering/concurrent/interrupted setup and owned-process cleanup on JDK17/21. Source/quality controls also exercise policy Git fixtures and optimization-safe Python rejection.

| Product rule | Actual control | Human review still required |
| --- | --- | --- |
| ENG-01 scope | Maintainer/issue/PR/commit policy checks | Value, acceptance and real owner intent |
| ENG-02 Kotlin style | Spotless/ktlint | Readability and DSL intent |
| ENG-03 complexity | detekt plus Python limits | Cohesive design |
| ENG-04 structure | Actual bytecode dependency tests and source rules | Semantic responsibilities |
| ENG-05 dependencies | Frozen profiles/locks/checksums | Necessity/authenticity and rights |
| ENG-06 behavior | Real EVM/native/model/consumer checks | Coverage, assumptions and unsupported behavior |
| ENG-07 docs | Links, versions and executed journeys | Accurate and complete explanations |
| ENG-08 distribution | Exact external runtime manifest and archive checks | Scope/rights and usable release |
| ENG-09 integration | Required policy/matrix/gate results | Actual server protection and candidate identity |
| ENG-10 critical changes | Base-selected checker and prior exact scope record | Deliberate owner approval and workflow administration |

For established history, trusted-base controls choose the critical catalog and inspect previously merged scope records. First-root bootstrap is a narrowly owner-reviewed exception; it is not an external trust anchor or permission to repeat the exception later. License/third-party-notice root files are in the product's critical catalog.

Source CI declarations and CODEOWNERS do not install server push/merge protection. Check plan eligibility, actual rules and bypass settings after repository creation. Previously, the private/free configuration rejected branch protection; no billing or visibility change is authorized here. Hosted Linux verification for the current local candidate has not run. Old deleted CI URLs cannot qualify changed source.

## Documentation repositories

The compiler controls above apply to the product only. The handbook and organization profile use their own lighter documentation workflow; see [repository applicability and verified enforcement](repository-rules.md). Documentation CI never substitutes for compiler qualification.
