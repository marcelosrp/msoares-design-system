# @msoares/ds

Design System React — primitive components built with **Radix UI**, **Tailwind CSS v4** and **TypeScript**.

## Installation

```bash
npm install @msoares/ds
```

## Setup — Tailwind CSS

This library **does NOT ship pre-compiled CSS**. Your project must have Tailwind CSS v4 configured and scan the library's source files.

### 1. Configure Tailwind content

In your project's CSS file, make sure Tailwind scans the library source:

```css
/* app/globals.css */
@import "tailwindcss";
@source "../node_modules/@msoares/ds/src/**/*.{ts,tsx}";
```

> If using `tailwind.config` (v3 compat), add to `content`:
>
> ```js
> content: [
>   "./src/**/*.{ts,tsx}",
>   "./node_modules/@msoares/ds/src/**/*.{ts,tsx}",
> ]
> ```

### 2. Import components

```tsx
import { Button, Input, Badge, Tag, Heading, Text, Icon } from "@msoares/ds";
```

No CSS import needed from the library.

## Components

| Component   | Description                                |
| ----------- | ------------------------------------------ |
| `Button`    | Primary action — variants, icons, loading  |
| `Input`     | Text input with icons, prefix/suffix       |
| `FormField` | Label + Input + helper/error composition   |
| `Heading`   | Semantic headings h1–h6                    |
| `Text`      | Body text with size variants               |
| `Label`     | Accessible form label (Radix)              |
| `Badge`     | Status indicators with color variants      |
| `Tag`       | Removable/clickable tags                   |
| `Icon`      | Size/color wrapper — icon-lib agnostic     |

## Development

```bash
npm install
npm run dev          # Storybook
npm run test         # Vitest
npm run build        # Vite library build
```

## License

MIT
