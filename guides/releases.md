# Releases and communication

Ship useful batches rather than announcing every commit. Keep an Unreleased changelog during development. The product's `config/release-policy.json` owns preview/stable conditions, selective announcement mode and urgent security/incorrect-results/installation-blocked paths. The approximately two-week readiness review is a human review cadence, not a scheduled publication promise.

Before release, choose the exact source/version and require actual PR/main results, extracted candidate installation, behavior regression, current docs/changelog/compatibility, artifact integrity/notices and explicit owner approval. Verify the downloadable bytes after publication. Published tags/assets are immutable; corrections get a new version.

Repository creation, public source visibility, a downloadable GitHub release, Maven Central/Gradle Plugin Portal publication, a website update and live-chain deployment are distinct actions. No automatic publication/deployment job exists. Do not invent a package/install coordinate, download URL, supported platform or contract address before it is real and verified.

Release notes explain the user outcome, exact version/installation path, changes and limitations, migration, and bounded evidence. An announcement follows a meaningful shipped batch; it does not replace an execution test. First local core ERC20 behavior is a development milestone, not an audited token launch or permission to deploy.
