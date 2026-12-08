# Robobub Actions

This repository contains the actions for @robobub.

## Local development

Use Node.js 24 and the pnpm version pinned in `package.json`. Install dependencies with `pnpm install --frozen-lockfile`.

Update dependency versions in the `dev` and `prod` catalogs in `pnpm-workspace.yaml`. Then run `pnpm install` to update the lockfile. pnpm blocks install scripts and requires dependency releases to be at least four days old.

Run `pnpm dev` to start the Worker locally. For local cron testing, copy `.dev.vars.example` to `.dev.vars` and set a test `GITHUB_TOKEN`.

Run `pnpm fmt` to format files. Run `pnpm fmt:check`, `pnpm lint`, `pnpm typecheck`, and `pnpm test` before pushing.

## Cloudflare Workers Builds

Connect `robobub/actions` to the `robobub-actions` Worker. Use the repository root and `main` as the production branch. Enable Preview Builds.

| Setting         | Value                          |
| --------------- | ------------------------------ |
| Build command   | Leave blank                    |
| Deploy command  | `pnpm exec cf deploy`          |
| Preview command | `pnpm exec cf previews deploy` |

Both commands build the Worker. GitHub Actions runs checks but does not deploy. Set `GITHUB_TOKEN` as a production Worker secret, not a build variable. Previews do not run the cron or need this secret.
