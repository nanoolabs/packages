# @nanoo-kit/css roadmap

Scope: design tokens only (variables + themes + fluid type). No reset, no
components, no utility classes; safe to import alongside Tailwind v4, UnoCSS,
or any other CSS engine. See `src/tokens.css` header.

## Shipped (0.1.x)

- [x] Token set: gray scale (OKLCH neutral), spacing, shadows, hairline border
- [x] Fluid type scale (Utopia-style clamp, 390/768/1440px breakpoints)
- [x] Dark theme default + light theme (`@media (prefers-color-scheme)` + `[data-theme]`)
- [x] Tokens-only build (`dist/tokens.min.css`) via lightningcss

## Next

- [ ] Document token inventory in README (check off as tokens are added/renamed)
- [ ] Size-adjusted `@media` targets via lightningcss `--targets` if browser support shifts

## Out of scope (removed in 0.1.x, won't return)

- Reset / normalize
- Component classes (buttons, cards, forms)
- Utility classes (grid, gap, spacing helpers)
- Heading classes

## Future (only if scope expands deliberately)

- [ ] Visual regression / a11y test setup (Playwright) for theme output
