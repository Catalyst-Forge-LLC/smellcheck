# Smell Check distribution maintenance

The product repository owns the skill, examples, description, and packaging. LaunchCampaign owns promotion choices, directory observations, and adoption evidence. The current focus is adoption; these packages are free.

## One source, several routes

- Skills CLI: `npx skills add Catalyst-Forge-LLC/smellcheck --skill smellcheck`. This installs the repository skill, including its rules. Node.js 22.20+ is required by Skills CLI 1.9.0; manual ZIP installation remains available without Node.
- Existing manual ZIP: the site build assembles the skill and rules for download.
- Native directory package: `pnpm plugins:pack` writes `dist/plugins/smellcheck-<package-version>.zip` and `manifest.json`. The ZIP contains the same skill, license, logo, a portable Agent Plugins manifest, and Claude-compatible metadata. It contains no MCP server or runtime dependency.

The packager refuses stale bundled rules rather than silently packaging an older copy of `rules/`. Run `node scripts/sync-skill-static.mjs` after changing canonical rules, review the generated changes, then pack again. Generated ZIPs are ignored; update the source rather than an unpacked copy. The manifest records every file hash and the archive hash. A directory update needs a new product/package version; use the repository's existing release process rather than independently versioning a second skill.

## Automated preparation

`.github/workflows/distribution.yml` runs on relevant pushes and pull requests and can be dispatched manually. It checks package integrity, compares an isolated Skills CLI install with the source, and retains a directory-package artifact for 14 days. It uses no ranking telemetry, has read-only repository permissions, and does not publish to npm, deploy the site, or submit to directories. It becomes active only after the workflow is pushed to GitHub; local checks do not prove a hosted workflow run.

LaunchCampaign's existing Monday routine checks listings and source drift and rebuilds this ZIP when the source changes. There is no separate weekly routine to administer.

## Native directory submission

The generated artifact is prepared for submission, not evidence of approval or availability in a directory. Use the existing Smell Check identity and free positioning.

| Destination | Prepared | Remaining external steps |
| --- | --- | --- |
| ChatGPT/Codex | Portable manifest, skill resources, logo, description, starter prompt, versioned ZIP | Verified publisher identity, upload/scan/review, then publication; portal category/metadata may need adjustment |
| Anthropic directory | Claude-compatible manifest and the same skill resources | Submission through the developer portal from an eligible account, repository reference and review; confirm supported host behavior |

No directory credentials are stored here. Local validation is separate from vendor review. Product source changes and website improvements are not public until the operator pushes/deploys them under the existing release process.

## Evidence checked on November 20, 2026

The public GitHub source installed with Skills CLI 1.9.0 in isolated Codex and Claude Code project folders. All 12 files in the then-public skill folder matched the local pre-edit source. This was installation validation, not a fresh independent model-behavior evaluation or outside-user adoption. Telemetry was disabled. The current local package adds the license and improves discovery text; that change needs publication before remote installs receive it.

The exact skills.sh listing returned an explicit unavailable page despite HTTP 200, and public name search did not return this repository. Source availability, successful installation, search indexing, and successful use are separate states. Never repeat installs to manufacture ranking or describe maintainer tests as outside adoption.

Current source documentation: [Skills CLI](https://github.com/vercel-labs/skills), [skills.sh listing FAQ](https://www.skills.sh/docs/faq), [OpenAI submission](https://developers.openai.com/plugins/deploy/submission), [Anthropic submission](https://code.claude.com/docs/en/plugins/publish).
