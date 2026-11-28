# Velm Handbook

How Velm is maintained: small reviewed changes, explicit compiler boundaries, executable checks and deliberate releases.

This is the operating guide for the Velm organization. The companion compiler remains a separately reviewed source candidate and is not published yet. This handbook does not authorize its upload or claim that future server controls are already installed.

## Read the guide

1. [Ownership and repositories](guides/ownership.md)
2. [Issue, branch and PR workflow](guides/development.md)
3. [Compiler structure and conventions](guides/engineering.md)
4. [CI and executable controls](guides/ci.md)
5. [Toolchain and compatibility](guides/compatibility.md)
6. [Release, changelog and announcements](guides/releases.md)
7. [Rights, contributions and security reports](guides/rights-and-security.md)
8. [Repository launch checklist](guides/launch.md)
9. [Repository applicability and enforcement](guides/repository-rules.md)
10. [Decision record template](templates/decision.md)

## Where rules actually run

The compiler's `config/`, `tools/ci/`, quality scripts and bytecode tests implement its checks. This handbook explains their purpose and review responsibilities. A handbook edit does not change compiler policy, approve a scope record, block every organization repository or grant release permission. The compiler does not download this handbook for builds or CI.

Product-specific versions, required jobs, critical paths and exact scope records remain authoritative in the compiler repository. If this guide conflicts with those files, stop integration and reconcile the actual controls with the owner; do not silently choose the weaker statement. A future shared-policy mechanism would require its own review and implementation.

## Contribution and rights

Maintained by `velm-labs`, with external contributions closed. Original handbook materials are proprietary; see [LICENSE](LICENSE) and [CONTRIBUTING.md](CONTRIBUTING.md). Original product restrictions do not replace dependency licenses. Source visibility, use permission, package publication and deployment are separate decisions.

## Repository checks

See [documentation controls](docs/CONTROLS.md) for local commands, required checks, integration policy and server-protection limits.
