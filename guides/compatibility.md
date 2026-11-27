# Toolchain and compatibility

Exact tool/product versions, archive digests, runtime hashes and consumer JDKs are authoritative in the compiler's `config/tool-pins.json`, `config/profile.json`, lockfiles and verification metadata. Do not duplicate a freely drifting list of versions in the handbook. Normal CI must not regenerate locks/pins to make a failure disappear.

The current product builds with JDK17 and tests extracted consumers on JDK17/21. Source/runtime compatibility and compiler implementation compatibility are different: Kotlin is a restricted contract language, not arbitrary JVM code on EVM. Only actual tested platforms, filesystem paths and tool combinations should be claimed.

The local candidate has macOS arm64 evidence; fresh hosted Linux qualification remains pending. Windows launcher presence alone is not Windows support. The first-user review exercises Unicode/space installation and project paths and Python-free CLI use. A qualified case does not prove all locale/tmpdir/filesystem combinations.

A toolchain upgrade needs a scoped change, authentic upstream identity and license review, correct new integrity metadata prepared outside ordinary CI, rejection fixtures, actual installed-user and native regressions, version/migration documentation and exact reviewed artifacts. State unrun combinations explicitly. Do not compare performance across different forks, optimizer settings, safety semantics or preceding state without disclosing it.
