# Nanoo Labs Packages [⌐■_■]

pnpm monorepo for `@nanoo-kit/*` packages:

- `@nanoo-kit/css` : CSS foundation (lightningcss)
- `@nanoo-kit/kaomoji` : Minimalist kaomoji
- `@nanoo-kit/og` : Open Graph image preset (peer `astro-og-canvas`)

## Commands

```bash
pnpm install          # install all deps
pnpm build            # build all packages
pnpm test             # run tests
pnpm lint             # biome check
pnpm lint:fix         # biome check --write
pnpm format           # biome format --write
pnpm format:check     # biome format check
pnpm typecheck        # tsc -b
pnpm publint          # check package exports
pnpm changeset        # create changeset
pnpm version          # version bump + install + format
pnpm release          # build + test + publish (CI)
```

MIT License
