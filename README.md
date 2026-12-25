# Openstead landing site

This standalone Render-ready marketing site is based on the open-source Supabase website codebase and adapted for Openstead Inc. The current homepage uses Openstead branding and links to the Openstead V3 dashboard.

## Run locally

```sh
corepack enable
corepack prepare pnpm@12.21.0 --activate
pnpm install --frozen-lockfile --filter www...
pnpm --filter www dev
```

## Build and run

```sh
pnpm --filter www build
pnpm --filter www start
```

The marketing app is in `apps/www`; its build includes the documentation app in `apps/docs`, and its start command runs both. Keep secrets out of `.env` files in this repository. Open Graph and canonical metadata use `https://openstead.tech`; set `NEXT_PUBLIC_SITE_URL` when building a preview on another host.

## Upstream license

The source code was adapted from [supabase/supabase](https://github.com/supabase/supabase), licensed under Apache-2.0. See `LICENSE`. Openstead branding and modifications are maintained in this repository.

## Landing and documentation deployment

Build with `pnpm build:marketing` and start with `pnpm start:marketing`. The docs app runs privately on port 3101 and the landing server proxies `/docs` to it. The public server uses `PORT`. This does not require a dashboard deployment. Install the complete workspace before building (`pnpm install --frozen-lockfile`).

The existing Render commands (`pnpm --filter www build` / `pnpm --filter www start`) also build and run both apps. The docs workspace is a dependency of www so filtered installs include it. Documentation search uses the local content index; no dashboard backend or Supabase hosted project is required. Public reference inputs are pinned in `apps/docs/content-snapshot` for reproducible builds without GitHub credentials.

`render.yaml` describes the existing Frankfurt landing service with its current 2c-4g plan and automatic deploys disabled. Its start command runs the combined supervisor. When adopting the Blueprint, review the plan to ensure only this existing landing service changes; existing environment values must be preserved.
