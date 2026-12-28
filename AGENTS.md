# Instructions for map contributors

Read [CONTRIBUTING.md](CONTRIBUTING.md) before editing. Follow it through
deployment unless the requester asks for a draft, review or local work only.
See [README.md](README.md) and [map maintenance](docs/maintenance.md) for the
QGIS import and site layout.

* Inspect status, recent commits, active PRs and Actions first. Use a fresh
  branch from `origin/main`. Preserve others' changes and recent published data.
* Everything here is public, including PRs and branch history. Check data
  before the first push. Keep private files, identifiers of residents,
  contact details, secrets and private system information out of Git and logs.
* Keep durable customizations in `assets/` and `scripts/` and include the
  corresponding generated changes in `site/`. Never replace a newer export
  with a stale local copy. Review the field policy for every new layer.
* Use Node 24. Run `npm run check` and `npm test`. Inspect the staged diff
  and test changed behavior. Never push to `main`, force push or bypass rules.
* Open a PR. For routine work the author can squash merge once the latest
  checks pass, the branch is current and discussions are resolved. No standing
  reviewer is required. Check the merge commit's Pages deployment and live map.
  Report the PR, verification, and any remaining issues.
* Only the Neighborhood Map Publisher app can publish reviewed routine data
  directly. Never use its credentials for development or test publications.
