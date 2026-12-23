# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Don't "normalize" the indexer's `--datadir=` to the Hub's `-datadir=`.** The indexer parses arguments with Qt, which reads `-datadir=X` as `-d atadir=X` and silently indexes outside the volume.
- **Never write an onion address into `flowee.conf`, and don't offer `onlynet=onion`.** The Hub accepts only v2 onions; a v3 one in `externalip` aborts startup.
- **Dependent packages import this repo from `#next`** — `rpcHostId` and `rpcPort` from `startos/utils.ts`, and `createDependentCredential` from `startos/actions/credentials/dependentCredential.ts`. Don't rename or move those exports, and keep the `create-dependent-credential` action id and input shape stable.
