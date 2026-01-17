# Technology Stack

**Project:** UI Component Gallery / Landing Page Design Playground
**Researched:** 2026-01-17
**Overall Confidence:** HIGH

## Executive Summary

This stack is optimized for a local-first educational UI gallery with visual composition, theme switching, and code export. The choices prioritize:
1. **Developer experience** - Fast iteration, hot reload, TypeScript everywhere
2. **Visual composition** - Puck provides production-ready drag-drop without vendor lock-in
3. **Theme flexibility** - Tailwind v4's CSS-first theming with shadcn/ui for accessible components
4. **Code export** - Babel AST manipulation with Prettier formatting for clean output
5. **Screenshot automation** - Playwright for reliable, cross-browser visual capture

---

## Core Stack

### Framework & Build

| Technology | Version | Purpose | Confidence |
|------------|---------|---------|------------|
| **React** | 19.2.x | UI framework | HIGH |
| **Vite** | 7.3.x | Build tool & dev server | HIGH |
| **TypeScript** | 5.9.x | Type safety | HIGH |

**Why React 19.2:**
- Stable Server Components (if needed for future SSR)
- `<Activity>` component for pre-rendering hidden UI (useful for preview modes)
- React Compiler 1.0 integration for automatic memoization
- Source: [React 19.2 Release](https://react.dev/blog/2025/10/01/react-19-2)

**Why Vite 7.3 (not Vite 8 beta):**
- Vite 8's Rolldown engine is impressive (46s -> 6s builds for Linear) but still in beta
- Vite 7.3 is battle-tested with first-party React plugin
- Upgrade path to Vite 8 is straightforward when stable
- HMR under 100ms, native ES modules in dev
- Source: [Vite Releases](https://vite.dev/releases)

**Why TypeScript 5.9:**
- Current stable, well-supported by all tooling
- TypeScript 7 (native Go compiler) is coming but not ready for production
- Source: [TypeScript npm](https://www.npmjs.com/package/typescript)

### Installation

```bash
npm create vite@latest ui-examples -- --template react-ts
cd ui-examples
npm install
```

---

## Styling & UI Components

| Technology | Version | Purpose | Confidence |
|------------|---------|---------|------------|
| **Tailwind CSS** | 4.x | Utility-first styling | HIGH |
| **shadcn/ui** | latest | Accessible component primitives | HIGH |
| **Radix UI** | latest | Headless accessibility primitives | HIGH |

**Why Tailwind v4:**
- Released January 2025, now production-stable
- CSS-first configuration via `@theme` directive - no more tailwind.config.js for themes
- Native OKLCH color palette - more vibrant colors on modern displays
- 5x faster full builds, 100x faster incremental builds (Oxide engine in Rust)
- Dynamic values without brackets: `h-100` instead of `h-[100px]`
- Source: [Tailwind CSS v4.0](https://tailwindcss.com/blog/tailwindcss-v4)

**Why shadcn/ui:**
- Not a component library - copy-paste ownership model
- Built on Radix UI primitives (accessibility baked in)
- Theme system uses CSS variables - perfect for runtime switching
- Tailwind v4 compatible with `@theme inline` directive
- Source: [shadcn/ui Theming](https://ui.shadcn.com/docs/theming)

### Installation

```bash
# Tailwind v4 (via Vite plugin)
npm install tailwindcss @tailwindcss/vite

# shadcn/ui CLI
npx shadcn@latest init
```

### Tailwind v4 Configuration

```css
/* app.css - CSS-first configuration */
@import "tailwindcss";

@theme {
  --color-primary: oklch(0.7 0.15 250);
  --color-secondary: oklch(0.8 0.1 180);
  --font-display: "Inter", sans-serif;
}
```

---

## State Management

| Technology | Version | Purpose | Confidence |
|------------|---------|---------|------------|
| **Zustand** | 5.0.x | Client state (UI, composition) | HIGH |
| **TanStack Query** | 5.x | Server state (if needed) | MEDIUM |

**Why Zustand 5.0:**
- Zero boilerplate, tiny bundle (< 1KB)
- Handles zombie child problem, React concurrency correctly
- Perfect for editor state: selected component, canvas state, theme settings
- No provider wrapping needed
- Requires React 18+ and TypeScript 5+ (we have both)
- Source: [Zustand npm](https://www.npmjs.com/package/zustand)

**Why not Redux/Context API:**
- Redux: Overkill for this use case, significant boilerplate
- Context API: Re-renders entire tree on change, performance issues with editor state

### Installation

```bash
npm install zustand
```

### Example Store

```typescript
import { create } from 'zustand'

interface EditorState {
  selectedComponent: string | null
  theme: 'light' | 'dark'
  palette: Record<string, string>
  setTheme: (theme: 'light' | 'dark') => void
}

export const useEditorStore = create<EditorState>((set) => ({
  selectedComponent: null,
  theme: 'light',
  palette: {},
  setTheme: (theme) => set({ theme }),
}))
```

---

## Visual Builder / Drag-Drop

| Technology | Version | Purpose | Confidence |
|------------|---------|---------|------------|
| **Puck** | 0.21.x | Visual page composition | HIGH |

**Why Puck:**
- Open-source, MIT licensed, no vendor lock-in
- React-first with TypeScript support
- Supports CSS Grid and Flexbox layouts (not just rigid blocks)
- JSON output format - perfect for storing compositions and generating code
- Permissions API for different user roles (viewer vs editor)
- Plugin architecture for extensibility
- Active development (AI features, rich text in v0.21)
- Used at scale (335 Uber projects, 15,896 stories)
- Source: [Puck Editor GitHub](https://github.com/puckeditor/puck)

**Alternatives Considered:**

| Alternative | Why Not |
|-------------|---------|
| Builder.io | Commercial, vendor lock-in |
| Craft.js | Lower-level, more DIY required |
| Plasmic | SaaS-focused, overkill for local tool |
| GrapesJS | Framework-agnostic but steep learning curve |

### Installation

```bash
npm install @puckeditor/puck
```

### Basic Integration

```tsx
import { Puck, Config, Data } from "@puckeditor/puck";

const config: Config = {
  components: {
    Hero: {
      fields: { title: { type: "text" } },
      render: ({ title }) => <div className="hero">{title}</div>,
    },
  },
};

function Editor() {
  return (
    <Puck
      config={config}
      data={initialData}
      onPublish={(data: Data) => {
        // Save composition as JSON
        saveToStorage(data);
      }}
    />
  );
}
```

---

## Screenshot Generation

| Technology | Version | Purpose | Confidence |
|------------|---------|---------|------------|
| **Playwright** | latest | Automated screenshots | HIGH |

**Why Playwright (not Puppeteer):**
- Multi-browser support (Chromium, Firefox, WebKit)
- Better API for screenshot stabilization (`toHaveScreenshot()` waits for stability)
- Element-level screenshots: `page.locator('.component').screenshot()`
- Full-page screenshots with proper handling of dynamic content
- MCP server available for AI integration (v1.0.12, December 2025)
- Better maintained, Microsoft backing
- Source: [Playwright Screenshots](https://playwright.dev/docs/screenshots)

**Screenshot Strategy:**
1. Render each landing page example in isolated viewport
2. Use `page.screenshot({ fullPage: true })` for full captures
3. Generate thumbnails with Sharp for gallery view
4. Store in `/public/screenshots/` for fast serving

### Installation

```bash
npm install -D @playwright/test
npx playwright install chromium  # or all browsers
```

### Screenshot Script

```typescript
import { chromium } from 'playwright';

async function captureScreenshots() {
  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 1280, height: 720 }
  });

  await page.goto('http://localhost:5173/examples/hero-1');
  await page.waitForLoadState('networkidle');

  await page.screenshot({
    path: 'screenshots/hero-1.png',
    fullPage: true
  });

  await browser.close();
}
```

---

## Code Export / AST Generation

| Technology | Version | Purpose | Confidence |
|------------|---------|---------|------------|
| **@babel/parser** | 7.28.x | Parse JSX to AST | HIGH |
| **@babel/generator** | 7.28.x | AST to code | HIGH |
| **@babel/types** | 7.28.x | AST node builders | HIGH |
| **Prettier** | 3.8.x | Code formatting | HIGH |

**Why Babel for Code Generation:**
- Industry standard for JavaScript/TypeScript AST manipulation
- `@babel/generator` produces clean, readable code from AST
- Source map support for debugging
- Can generate JSX, TypeScript, and plain JavaScript
- Source: [@babel/generator docs](https://babeljs.io/docs/babel-generator)

**Why Prettier Standalone:**
- Runs in browser (no Node.js required)
- Consistent formatting regardless of generation approach
- Supports JSX, TypeScript, CSS, HTML
- Source: [Prettier Browser](https://prettier.io/docs/browser)

**Code Export Strategy:**
1. Store compositions as JSON (Puck output)
2. Transform JSON to AST using `@babel/types` node builders
3. Generate code with `@babel/generator`
4. Format with Prettier standalone
5. Display in CodeMirror/Monaco with syntax highlighting

### Installation

```bash
npm install @babel/parser @babel/generator @babel/types
npm install prettier  # or use standalone from CDN
```

### Code Generation Example

```typescript
import * as t from '@babel/types';
import generate from '@babel/generator';
import * as prettier from 'prettier/standalone';
import * as prettierPluginBabel from 'prettier/plugins/babel';
import * as prettierPluginEstree from 'prettier/plugins/estree';

function generateComponentCode(composition: PuckData): string {
  // Build AST
  const jsxElement = t.jsxElement(
    t.jsxOpeningElement(t.jsxIdentifier('div'), [
      t.jsxAttribute(t.jsxIdentifier('className'), t.stringLiteral('container'))
    ]),
    t.jsxClosingElement(t.jsxIdentifier('div')),
    composition.children.map(child => generateChild(child))
  );

  // Generate code
  const { code } = generate(t.program([
    t.exportDefaultDeclaration(
      t.functionDeclaration(
        t.identifier('LandingPage'),
        [],
        t.blockStatement([t.returnStatement(jsxElement)])
      )
    )
  ]));

  // Format with Prettier
  return prettier.format(code, {
    parser: 'babel',
    plugins: [prettierPluginBabel, prettierPluginEstree],
  });
}
```

---

## Theme System Architecture

| Technology | Purpose | Confidence |
|------------|---------|------------|
| **CSS Custom Properties** | Runtime theme switching | HIGH |
| **Tailwind @theme** | Design token definition | HIGH |
| **localStorage** | Theme persistence | HIGH |

**Theme Switching Strategy:**
1. Define semantic color classes (not spectrum-based like `red-500`)
2. Use CSS custom properties for runtime switching
3. Toggle parent class (`.theme-ocean`, `.theme-sunset`) to switch palettes
4. Persist selection to localStorage
5. Leverage OKLCH color space for dynamic palette generation

**Why this approach:**
- No rebuild required for theme changes
- Tailwind v4's `@theme` directive makes this first-class
- shadcn/ui already uses this pattern (`:root` and `.dark` variables)
- Source: [Tailwind Theme Variables](https://tailwindcss.com/docs/theme)

### Theme Configuration

```css
/* themes.css */
@import "tailwindcss";

@theme {
  /* Default palette */
  --color-primary: oklch(0.7 0.15 250);
  --color-background: oklch(0.98 0.01 250);
  --color-foreground: oklch(0.2 0.02 250);
}

.theme-ocean {
  --color-primary: oklch(0.6 0.2 220);
  --color-background: oklch(0.15 0.05 220);
  --color-foreground: oklch(0.95 0.02 220);
}

.theme-sunset {
  --color-primary: oklch(0.65 0.25 30);
  --color-background: oklch(0.98 0.02 30);
  --color-foreground: oklch(0.25 0.05 30);
}
```

---

## Testing

| Technology | Version | Purpose | Confidence |
|------------|---------|---------|------------|
| **Vitest** | latest | Unit/integration tests | HIGH |
| **React Testing Library** | latest | Component tests | HIGH |
| **Playwright** | latest | E2E & visual regression | HIGH |

**Why Vitest:**
- Vite-native, instant HMR in test mode
- Jest-compatible API (easy migration)
- ES modules out of the box
- Faster than Jest for Vite projects
- Source: General 2025 best practices consensus

### Installation

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom
```

---

## Development Environment

| Tool | Purpose | Confidence |
|------|---------|------------|
| **ESLint** | Linting | HIGH |
| **Prettier** | Formatting | HIGH |
| **Docker** | Containerization | HIGH |

### Docker Setup

```dockerfile
FROM node:22-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .

EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host"]
```

```yaml
# docker-compose.yml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "5173:5173"
    volumes:
      - .:/app
      - /app/node_modules
```

---

## Full Package.json Dependencies

```json
{
  "dependencies": {
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "@puckeditor/puck": "^0.21.0",
    "zustand": "^5.0.0",
    "@babel/generator": "^7.28.0",
    "@babel/parser": "^7.28.0",
    "@babel/types": "^7.28.0",
    "prettier": "^3.8.0"
  },
  "devDependencies": {
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@vitejs/plugin-react": "^4.0.0",
    "@tailwindcss/vite": "^4.0.0",
    "tailwindcss": "^4.0.0",
    "typescript": "^5.9.0",
    "vite": "^7.3.0",
    "vitest": "^2.0.0",
    "@testing-library/react": "^16.0.0",
    "@playwright/test": "^1.50.0",
    "eslint": "^9.0.0"
  }
}
```

---

## What NOT to Use

| Technology | Reason |
|------------|--------|
| **Next.js** | Overkill for local-only tool; Vite is faster for this use case |
| **Redux** | Too much boilerplate; Zustand handles this perfectly |
| **Puppeteer** | Playwright has better API, multi-browser support, and stabilization |
| **Storybook** | 8s cold start vs our integrated approach; adds complexity |
| **Vite 8 beta** | Not production-ready yet (use 7.3.x) |
| **TypeScript 6/7** | Not stable; stick with 5.9.x |
| **Emotion/Styled-Components** | Tailwind v4 with CSS custom properties is simpler and faster |
| **create-react-app** | Deprecated; Vite is the modern standard |

---

## Sources

### HIGH Confidence (Official Documentation)
- [React 19.2 Release](https://react.dev/blog/2025/10/01/react-19-2)
- [Vite Releases](https://vite.dev/releases)
- [Tailwind CSS v4.0](https://tailwindcss.com/blog/tailwindcss-v4)
- [shadcn/ui Theming](https://ui.shadcn.com/docs/theming)
- [Playwright Screenshots](https://playwright.dev/docs/screenshots)
- [@babel/generator](https://babeljs.io/docs/babel-generator)
- [Prettier Browser](https://prettier.io/docs/browser)
- [Zustand npm](https://www.npmjs.com/package/zustand)

### MEDIUM Confidence (Community/Analysis)
- [Puck Editor GitHub](https://github.com/puckeditor/puck)
- [Puck + Tailwind v4 Tutorial](https://puckeditor.com/blog/how-to-build-a-react-page-builder-puck-and-tailwind-4)
- [Top 5 Page Builders for React 2025](https://dev.to/fede_bonel_tozzi/top-5-page-builders-for-react-190g)
- [React State Management 2025](https://dev.to/cristiansifuentes/react-state-management-in-2025-context-api-vs-zustand-385m)
