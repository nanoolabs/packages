# @nanoo-kit/css [⌐■_■]

Design tokens CSS for Nanoo Labs. OKLCH custom properties. Dark-first, zero runtime. Tokens only, no reset, no components.

## What this is

This package provides only CSS variables (design tokens): colors, spacing, radius, fonts, and fluid typography scale. No reset, no HTML element rules, no components, no utility classes.

## Usage

```bash
pnpm add @nanoo-kit/css
```

```css
@import '@nanoo-kit/css';
```

Example usage in your own CSS:

```css
@theme inline {
  --color-primary: var(--color-brand);
  --spacing: var(--spacing-md);
  --radius-md: var(--radius-md);
}
```

## Tokens

### Gray Scale (OKLCH)

```css
--gray-0: oklch(0.99 0 0);
--gray-6: oklch(0.64 0 0);
--gray-12: oklch(0.1 0 0);
```

### Semantic

```css
--color-text: var(--gray-2);
--color-bg: var(--gray-12);
--color-border: var(--gray-9);
--color-brand: var(--gray-0);
--color-brand-on: var(--gray-12);
```

### Spacing

```css
--spacing-xs: 0.25rem;
--spacing-sm: 0.5rem;
--spacing-md: 1rem;
--spacing-lg: 1.5rem;
--spacing-xl: 2rem;
--spacing-2xl: 3rem;
```

### Radius

```css
--radius-sm: 0.25rem;
--radius-md: 0.5rem;
--radius-lg: 0.75rem;
--radius-pill: 9999px;
```

### Fluid Typography

```css
--text-display-xl: clamp(2.5rem, 5vw + 1rem, 4.5rem);
--text-display-lg: clamp(2rem, 4vw + 0.5rem, 3.5rem);
--text-body: clamp(1rem, 0.5vw + 0.875rem, 1.125rem);
```

## Theme

Dark default. Light via `[data-theme="light"]`.

```html
<html data-theme="light"></html>
```

## Structure

```
src/
├── tokens.css
├── variables.css
├── themes/
│   ├── dark.css
│   └── light.css
└── fluid-type.css
```

## Development

| Command                  | Description       |
| ------------------------ | ----------------- |
| `pnpm build`             | Production bundle |
| `pnpm dev`               | Watch             |
| `pnpm build` before push |

## License

ISC © [Nanoo Labs](https://nanoolabs.dev)
