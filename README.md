# @kas/ui

Shared design system for the Kelowna Actors Studio Box Office platform. Consumed by both [kas-tickets](https://github.com/nflavel/kas-tickets) and kas-education.

## What's in here

- **Tailwind theme tokens** — colors (warm cream + teal accent + ink grounding + pastel module accents), font families (Satoshi sans + Fraunces serif), radii, shadows
- **Base CSS** — font imports, body styles, reusable component classes (`.card`, `.btn-primary`, `.sidebar-item`, etc.)
- **(coming)** Shared React components

## Install

In each consuming repo:

```bash
pnpm add github:nflavel/kas-ui
```

## Usage

### Tailwind

```js
// tailwind.config.js
import { theme } from '@kas/ui/tokens';

export default {
  content: [...],
  theme: { extend: theme.extend },
  plugins: [],
};
```

### Base CSS

```css
/* client/src/index.css */
@import "@kas/ui/css";

@tailwind base;
@tailwind components;
@tailwind utilities;
```

That's it. Both apps now share the same design tokens, font stack, and component class library.

## Design philosophy

- **Cream canvas + ink grounding + teal accent** for the warm-but-grown-up theatre feel
- **Satoshi** (geometric sans) for body and UI
- **Fraunces** (variable serif) for display headlines — gives the platform a crafted, theatrical feel
- **Pastel module accents** per AgentOS pattern — each feature module gets its own identifying color
- **Pill buttons + rounded cards + soft shadows + generous whitespace**

## Versioning

Pinned via git ref in consuming repos (`#main` for latest, or `#v0.1.0` for stable). Bump version in `package.json` for breaking changes; both repos re-install to update.
