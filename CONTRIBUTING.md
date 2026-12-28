# Contributing to the neighborhood map

The map maintainer handles layers, presentation and routine releases. The
incoming technical maintainer helps with shared services and recovery.
Use your own GitHub account. Contributors with write access can merge their
own routine changes after checks pass. No specific person has to approve.

## Choose the right way to update the map

| What changed | How to release it |
| --- | --- |
| Features, order or visibility of existing approved layers | Use the Neighborhood Map Publisher in the SHHA Toolbox. Export the complete set to keep, preview and confirm. Omission can remove a layer. |
| New layer, new public attribute, style or legend | Review public fields first. Use a complete trusted OpenLayers export and the [import steps](README.md#update-and-publish) on a branch. |
| Controls, search or importer | Edit the source in `assets/` or `scripts/`, update the published copy in `site/` and check cache versions in `site/index.html`. |
| Publisher upload, validation or publishing behavior | Work in the separate Toolbox repository under its own guide. Keep private implementation details out of this public project. |

**Review before pushing.** Every branch, PR, attachment and commit is public.
Keep the QGIS master files and raw exports outside Git. Check every new field
and sample free text locally. Confirm the data owner authorizes release before
updating `public-fields.json`. Hidden popup fields are still downloadable.
Keep Development Units Parcels and County Zoning compatible with address search
and parcel lookup. Coordinate changes to filenames, layer structure or the
field policy with the Publisher maintainer. Test compatible changes first so
each repository can be deployed independently.

## From a clean branch to production

1. Check `git status`, the remote repository, active PRs and recent Actions.
   Preserve unfinished edits in other worktrees. On a clean checkout run
   `git fetch origin`, then `git switch -c map/short-description origin/main`
   with a descriptive, unused name.
2. Use Node.js 24 and run `npm run check` and `npm test`. For a site change
   preview with `python3 -m http.server 3140 --bind 127.0.0.1 --directory site`.
   Check desktop and phone layouts, address search, popups, layers, legends,
   backgrounds and the feature counts affected by the change.
3. Stage only your files. Inspect `git diff --cached` locally, commit and run
   `git push -u origin HEAD`. Open a pull request to `main`. Describe the
   change, public data review, tests and how to undo it.
4. Wait for **Check and publish map / check** on the latest revision. Resolve
   every conversation. If the Publisher or another contributor updated
   `main`, merge the latest `origin/main` into the branch. Reconcile any
   overlapping layer changes with the current map owner, repeat tests and
   push again. Never blindly accept an older generated tree.
5. For routine changes, select **Squash and merge** yourself once all checks
   pass. Delete just your merged topic branch. For changes affecting access,
   privacy, publication policy or shared infrastructure, consult the relevant
   SHHA maintainer before proceeding. No routine approval request is needed.
6. Follow the **merge commit** in [Actions](https://github.com/Sandia-Heights-Homeowners-Association/SHHA-map/actions/workflows/pages.yml).
   Wait for the deploy job, open the [public map](https://sandia-heights-homeowners-association.github.io/SHHA-map/)
   and confirm the changed behavior. Report the PR, commit, checks and live result.

## If something goes wrong

Fix a failed check on the same branch. A merged PR can still fail to deploy.
Check the failed job before retrying. For a data mistake, preview and publish
a previous version through the Publisher. For a code mistake create a fresh
branch from current main and revert the squash commit through a tested PR.
Preserve intervening changes. Never reset or force push main. If private data
appears in Git, stop publication and notify SHHA IT privately immediately.
A revert leaves history public.

## Rules to preserve

GitHub requires a current PR, passing GitHub Actions `check` and resolved
discussions for `main`, with zero required approvals. Only the SHHA
Neighborhood Map Publisher GitHub App can bypass this rule. It writes
validated updates directly and the normal Pages checks still run. A separate
rule blocks deletion and force pushes for everyone, including the app.
Keep the required check name in sync with the workflow if it changes.
