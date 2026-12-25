# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

**Start every task at the recipe index** — `../start-technologies/projects/start-sdk/docs/src/recipes.md`
(or <https://docs.start9.com/packaging/recipes.html>). It maps an intent ("prompt the user to create
admin credentials", "expose a web UI") to the constructs, the reference pages, and a named production
package to copy. Find the recipe before you read this package's neighbours: a package you reach by
grepping may be non-conformant, and the recipe outranks it.

Freshly scaffolded? Work the
[New Package Checklist](../start-technologies/projects/start-sdk/docs/src/new-package-checklist.md)
(or <https://docs.start9.com/packaging/new-package-checklist.html>) from top to bottom. It is a
guide page, not a file in this repo — read it, don't copy it in.

Keep `README.md` (technical reference for an AI support or administering agent) and
`instructions.md` (end-user docs) in sync with your changes. This file restates neither:
whoever changes the package has both, so it carries only what they don't — repo mechanics,
a change that looks right and is not, where the next thing gets added, a naming trap, a
build or test invocation particular to this repo.

**Fix a defect you spot rather than reporting it** — you have the package open and the
context to be sure. File **a GitHub issue on this repo** only when the call isn't yours to
make: you can't pin the cause down, two defensible fixes exist, or it's too large to ride on
the work in hand. An open issue is a report, not a queue — implement one when you're asked
to or when it's labelled `Approved`, then close it with `Closes #<n>`.

Don't record work in the repo instead: no `TODO.md`, no `NOTES.md`, no `PLAN.md`. What you
verified, tried, and decided belongs in the commit message and the PR body.

## This repo

- **Don't "normalize" the indexer's `--datadir=` to the Hub's `-datadir=`.** The indexer parses arguments with Qt, which reads `-datadir=X` as `-d atadir=X` and silently indexes outside the volume.
- **Never write an onion address into `flowee.conf`, and don't offer `onlynet=onion`.** The Hub accepts only v2 onions; a v3 one in `externalip` aborts startup.
- **Never write `rpcuser`/`rpcpassword`.** Credentials are `rpcauth` entries; an unset password is what makes the Hub write the `.cookie` the package's own `hub-cli` calls use.
- **Dependent packages import this repo from `#next`** — `rpcHostId` and `rpcPort` from `startos/utils.ts`, and `createDependentCredential` from `startos/actions/credentials/dependentCredential.ts`. Don't rename or move those exports, and keep the `create-dependent-credential` action id and input shape stable.
- **`hub-cli` needs the network flag.** It is what tells the CLI which subdirectory holds the auth cookie, so leaving it off makes every call fail authorization on anything but mainnet.
- **Node ports are pinned to the mainnet pair on every network.** Only one network runs per container, so nothing has to be repointed after a switch and the bindings never churn.
- **`sigtermTimeout: 300_000` on the node is deliberate** — a chainstate flush can take minutes, and cutting it short corrupts the database.
- **The indexer's health check parses its log because that is its only output.** It logs the height it resumed from on connecting to the Hub, then each block it replays; there is no RPC to ask.
- **Keep `logs.conf` next to `flowee.conf`.** The Hub looks for `logs.conf` in the network directory, the datadir and beside `flowee.conf`; finding none, it reads `flowee.conf` itself as its log config, which has no `channel` lines, so it logs nowhere — not even the reason for a fatal abort. `seedFiles` writes `/data/logs.conf` on install, update and restore. `hub-cli` never reads it, so the health checks' JSON stays clean.

## Repository conventions

This repo is the original the Start9-Community copy is imported from. Keep it a
near-replica of that copy: every difference must be one of those listed below.

- **Syncing with Start9-Community:** `git merge` their `master` into ours, never
  rebase or force-push. Take their side for packaging, layout, docs and CI;
  keep only the deliberate differences below.
- **Branches:** `master` is released — every push to it runs Tag and Release,
  including the auto-bump's deploy-key push. The ruleset on `master`
  rejects a `GITHUB_TOKEN` push; only admins and deploy keys bypass it.
  `next` is kept on purpose: Start9's Sync Next workflow mirrors `master` into
  it, so do not delete it.
- **Versions:** `<upstream>:<revision>` in the single `startos/versions/current.ts`.
  Never change the upstream part by hand; a new upstream starts at `:0` (the
  auto-bump does this). The revision is bumped only when the maintainer
  decides — never for alignment, template, docs, CI or archive changes. `ALLOW_DOWNGRADE` stays `false` unless a
  release is known to be reversible.
- **`assets/` vs `archive/`:** `assets/` is packed into the s9pk as a whole, so
  it holds only `.gitkeep` unless the service reads a file at runtime.
  `archive/` holds reference material (`ABOUT.md`, logos, picture variants) and
  is not packed. Never delete anything in `archive/`.
- **What StartOS shows:** name from `title` in `startos/manifest/index.ts`,
  description and About text from `short`/`long` in `startos/manifest/i18n.ts`,
  Instructions tab from `instructions.md` (required), logo from `icon.png`.
- **Commit and PR hygiene:** no session links, `Co-Authored-By` trailers or
  "Generated with" footers in commit messages, PR descriptions or comments.
  The Session Link Guard workflow fails any PR or push that carries one.
  Commits are authored by the maintainer, and all repository text (code
  comments, docs, commit messages, PR text) is written in the maintainer's
  voice, without naming the tools used to produce it.
- **Toolchain:** always follow the latest Start9 tooling — the newest
  `@start9labs/start-sdk` on npm (pinned exactly, with the `overrides` entry),
  the newest `start-cli` release, and the latest `Start9Labs/hello-world-startos`
  template. Its boilerplate files (workflows, `Makefile`, `tsconfig.json`,
  `.gitignore`, `.dockerignore`, `CLAUDE.md`, `startos/index.ts`,
  `startos/sdk.ts`, `startos/i18n/index.ts`, `startos/versions/index.ts`) stay
  byte-identical to it unless a difference is listed below. When the template,
  SDK or CLI moves, update every package. Where the template and the
  Start9-Community copy disagree, the template wins.
- **Deliberate differences from Start9-Community:** `ALLOW_DOWNGRADE` in `current.ts`; `check-upstream.yml` + `scripts/auto-bump.sh` (daily Codeberg tag check through the tags API, `/tags?limit=1` — the releases API is stale; resolves the tag to its commit and commits the bump to `master` through `scripts/with-deploy-key.sh`, whose push starts Tag and Release); `dependabot.yml`; `session-link-guard.yml`; `archive/`; the matching README note; the `logs.conf` seed, the stall check and the Chipnet stop in the "Blockchain Sync" check, `-reindex` until the RPC answers, the `minrelaytxfee` handling and limit, public addresses as arguments, and IPv6 peers without quotes in `flowee.conf`, each until Start9-Community carries it. The RPC contract dependents rely on (`rpcHostId`/`rpcPort` exports, one RPC port on every chain, the `create-dependent-credential` action) is Start9's and must stay as it is: Fulcrum BCH, BCH Explorer and the mining pools are built against it.
