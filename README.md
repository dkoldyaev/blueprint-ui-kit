# @dkoldyaev/blueprint-ui-kit

[![npm](https://img.shields.io/npm/v/@dkoldyaev/blueprint-ui-kit)](https://www.npmjs.com/package/@dkoldyaev/blueprint-ui-kit) · **Storybook:** https://blueprint-ui-kit.dkoldyaev.com

**Blueprint Design System** — an independent, strictly tokenized React 19 UI-Kit built on a **32px grid** (`--ui-grid-cell: 32px`), CSS Modules, Radix UI primitives, and `lucide-react` icons.

## Architecture

- **Zero hardcoded styling**: Every CSS and TypeScript file is validated via `pnpm run lint:tokens` to ensure strict usage of `--ui-*` CSS Custom Properties.
- **32px Blueprint Grid**: Components snap to 32px vertical and horizontal grid units via `useBlueprintGrid` and `useGridScroll`.
- **Internal Hierarchy**: Organized into `atoms`, `molecules`, `organisms`, `layouts`, `utils`, `hooks`, and `tokens` (enforced by `eslint-plugin-boundaries`), while presented under a unified **Components** catalog in Storybook.

## Install

```bash
npm install @dkoldyaev/blueprint-ui-kit
```

```tsx
import '@dkoldyaev/blueprint-ui-kit/styles.css';
import { Button } from '@dkoldyaev/blueprint-ui-kit';
```

Peer dependencies: `react` and `react-dom` 19.

## Scripts

```bash
pnpm run storybook        # Start Storybook 10 dev server on port 6006
pnpm run storybook:build  # Build static Storybook documentation
pnpm run build            # Build library bundle and TypeScript declarations
pnpm run lint             # Run ESLint boundaries + CSS token validation
pnpm run typecheck        # Run TypeScript compiler checks
pnpm test                 # Run Vitest unit & accessibility test suite
```

## License

MIT
