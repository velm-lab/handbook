# Development workflow

## Before coding

Use an actual repository issue with Scope, Acceptance, Exclusions, Validation and Compatibility. Inspect current instructions, Git status and existing changes. Work in an isolated branch/worktree for substantial changes and commit only owned files. Preserve other sessions' changes.

For the currently absent compiler remote, local preparation can be recorded in the private management workspace. It is not a completed product issue/PR/hosted review. Upload still needs owner approval and the real first-repository bootstrap sequence.

## Implementation and integration

1. Define the smallest observable change and rejection cases.
2. Identify critical files using the product's actual `config/development.json` catalog.
3. For critical changes, land the separately reviewed exact-byte scope record on the trusted base before verifying/integrating implementation. Bind issue, full base/snapshot and exact changed bytes; do not let a candidate approve itself.
4. Implement with relevant positive/negative tests and current docs. Inspect behavior and user-facing output.
5. Submit a maintainer PR with one real issue reference and all five required sections. Conventional Commit types/scopes/header limits come from the product config, not an independently edited copy here.
6. Require policy and the complete implementation matrix/gate to succeed. Review exact candidate identity and record evidence/limits. Integrate without silently replacing reviewed bytes and inspect the normal main run.

A solo maintainer still needs deliberate review and a recorded decision. They cannot provide an independent GitHub approval on their own PR. Do not invent another reviewer, require an impossible self-approval, or mistake issue text presence for substantive approval.

## Evidence and handoff

Record source commit/tree, exact tested archive/manifest, actual commands/results, real failures and fixes, unrun cases and the next safe action. A source snapshot and its hash should be external review sidecars rather than self-referential archive contents. Do not put keys, caches, private paths or unrelated project files into a product snapshot.
