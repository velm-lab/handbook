# Repository applicability and enforcement

## Shared operating rules

Start substantive changes with a real issue and an isolated branch. Use a scoped PR describing Scope, Acceptance, Exclusions, Validation and Compatibility. Commit only owned changes; maintain rights, version identity and useful evidence. A single maintainer reviews meaning and risk; they cannot independently approve their own PR.

Common principles do not mean identical tests. Each repository owns its executable configuration. This handbook is not downloaded by CI, and changing this page does not change checks or protection settings.

## Applicability matrix

| Repository | Required checks | Executable source | Enforcement status |
| --- | --- | --- | --- |
| `velm` | Compiler policy, JVM/architecture/consumer/native standard and assurance suites, final gate | Frozen compiler configuration, workflow and tests | Local candidate qualified; remote absent, new hosted CI and server protection pending separate publication approval |
| `handbook` | PR metadata/maintainer/issue; Markdown format; tracked local document, heading and image links; negative checker fixtures | Own `config/documentation.json`, `tools/docs/`, lockfile and workflow | Active repository protection and required CI; failed-link merge rejection verified |
| `.github` | Same documentation checks, including the raw organization banner mapped to its tracked asset | Own `config/documentation.json`, `tools/docs/`, lockfile and workflow | Active repository protection and required CI; failed-link merge rejection verified |

The documentation repositories use Node22.22.3 only for maintainer checks; this does not add Node or documentation tooling to the compiler product runtime. No Kotlin compilation is run for prose or profile assets.

## Documentation exceptions and limits

- Long lines are allowed for prose and tables. HTML is limited to `p` and `img`; the banner and PR headings do not need a first-line H1. Other markdownlint-cli2 defaults remain enabled, with inline suppression disabled.
- External HTTP uptime is not a merge requirement. Check real public destinations during publication review. Local paths, Markdown heading fragments, HTML images and own-repository raw main image URLs are checked against tracked content.
- PRs are required with a successful `documentation` check, an up-to-date branch and resolved conversations. Admins are included; force pushes/deletion are blocked. No paid organization-wide ruleset, deployments, invited reviewer or impossible solo self-approval is required.
- Workflow/checker/config/lockfile/rights changes require maintainer review. The owner can administer repository settings; these controls do not make malicious administrator changes impossible. The compiler's prior exact-byte scope mechanism is not installed in documentation repositories.

## Change and verification procedure

Update a rule's executable files and explanation in the same scoped change; check differences instead of copying every setting into this guide. Repository CI must succeed, then the maintainer reads back server settings. Verify a broken-link qualification PR actually fails and cannot merge; close it unmerged. Record the exact qualification PR and resulting main run before changing status here to enforced. A planned setting is not evidence of installed protection.

[Documentation check details](../docs/CONTROLS.md) · [CI policy](ci.md) · [Development workflow](development.md)

## Verified documentation rollout

Both documentation repositories enforce their own main protection on the free public-repository plan. The required `documentation` result is bound to the GitHub Actions app; branches must be current, PR conversations resolved, and a PR is required. Administrator enforcement is enabled, PR bypass lists are empty, force pushes/deletion are disabled, and independent approval count is zero for solo maintenance.

| Repository | Installed controls | Deliberate rejection qualification |
| --- | --- | --- |
| `handbook` | [Installation PR](https://github.com/velm-lab/handbook/pull/2), hosted PR and main checks passed | [Qualification PR](https://github.com/velm-lab/handbook/pull/3), missing document and HTML image failed; maintainer merge returned HTTP405; closed unmerged |
| `.github` | [Installation PR](https://github.com/velm-lab/.github/pull/2), hosted PR and main checks passed | [Qualification PR](https://github.com/velm-lab/.github/pull/3), missing document and HTML image failed; maintainer merge returned HTTP405; closed unmerged |

Main remained unchanged after both rejected merge attempts. These are bounded executed checks, not a claim that an administrator cannot change settings. Product publication and its new hosted checks remain separately pending. Recheck server settings after administrative changes; this page is a dated rollout record, not a live configuration query.
