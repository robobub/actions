# Robobub Actions

This repository contains the actions for @robobub.

## Local development

Use Node.js 24 and the pnpm version pinned in `package.json`. Install dependencies with `pnpm install --frozen-lockfile`.

Update dependency versions in the `dev` and `prod` catalogs in `pnpm-workspace.yaml`. Then run `pnpm install` to update the lockfile. pnpm blocks install scripts and requires dependency releases to be at least four days old.

Run `pnpm fmt` to format files. Run `pnpm fmt:check`, `pnpm lint`, `pnpm typecheck`, and `pnpm test` before pushing.
