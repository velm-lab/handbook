# Documentation controls

## Local verification

Use Node.js 22.22.3 and run `npm ci --ignore-scripts`, then `npm test`.
The committed lockfile fixes tool resolution and integrity. The transitive KaTeX dependency is pinned by override to patched 0.18.2 ([upstream advisory](https://github.com/advisories/GHSA-238p-pmpm-9mq7)); review this override when upgrading the linter. Markdownlint-cli2 defaults apply except line length (tables/prose wrap naturally), HTML restricted to `p`/`img`, and first-line heading (the organization banner and PR sections are deliberate). Inline lint-disable comments are not honored.

The parser-based link checker checks Markdown/reference links, HTML links/images, tracked file paths and Markdown heading fragments. Own-repository raw GitHub main image URLs map to the checkout, so deleting the banner fails without a network request. External HTTP availability is not a merge check; publication reviews verify public destinations separately. Custom HTML anchors and every possible GitHub renderer extension are not qualified.

## Integration policy

Start with a real issue, use a focused branch and a PR with Scope, Acceptance, Exclusions, Validation and Compatibility. PR titles use `docs:`, `fix:`, `chore:` or `ci:` (optional scope), maximum 72 characters. The CI policy checks maintainer identity, title, nonempty sections and that `Closes #N` resolves to an actual issue in this repository. The maintainer still reviews meaning, rights and correctness.

The `documentation` check runs on every PR and main push without path filters. It includes checker rejection tests, Markdown lint and local links/assets. Workflow permissions are read-only; no release/deployment runs. The handbook is an explanation, not a downloaded CI dependency.

## Server protection

The rollout requires a PR, the successful GitHub Actions `documentation` check and an up-to-date branch on main. Administrators are included, force pushes and deletions are blocked, and conversation resolution is required. A solo maintainer cannot approve their own PR: independent approving reviews are not required. Read back actual server settings and validate rejection before claiming enforcement.

The owner can administer the protection settings. These controls do not make administrators or workflow/configuration edits impossible to misuse. Workflow, checker, lockfile and rights-policy edits require deliberate maintainer review; this documentation setup does not implement the compiler's prior exact-byte scope mechanism.

## References

- [Markdownlint-cli2](https://github.com/DavidAnson/markdownlint-cli2)
- [Markdown-it parser](https://github.com/markdown-it/markdown-it)
- [GitHub heading slugger](https://github.com/Flet/github-slugger)
- [Parse5 HTML parser](https://github.com/inikulin/parse5)
- [GitHub branch protection API](https://docs.github.com/en/rest/branches/branch-protection)
