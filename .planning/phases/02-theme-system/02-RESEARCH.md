# Phase 2: Theme System - Research

**Researched:** 2026-01-17
**Domain:** Runtime theme switching with Tailwind CSS v4 semantic tokens
**Confidence:** HIGH

## Summary

Phase 2 implements a complete theming system that allows users to instantly switch color palettes and typography on any landing page example. The core approach leverages Tailwind CSS v4's CSS-first configuration with the `@theme` directive, which maps CSS custom properties directly to Tailwind utility classes. This enables runtime theme switching without page reloads by simply toggling CSS classes on the document root.

The key architectural insight is that themes work through two layers: (1) CSS custom properties defined in `:root` and overridden by theme classes (`.theme-ocean`, `.theme-sunset`), and (2) the `@theme` directive that bridges these variables to Tailwind utilities (`bg-primary`, `text-foreground`). This approach is the same pattern used by shadcn/ui, which validates it as production-ready.

The migration from hardcoded colors (like `indigo-600`, `gray-900`) to semantic tokens (`primary`, `foreground`, `muted`) requires updating all existing example components. This is a one-time effort that will make all future components theme-aware by default.

**Primary recommendation:** Define the complete semantic token vocabulary first, then migrate existing components systematically. Use Zustand for theme state management with localStorage persistence.

## Standard Stack

The established libraries/tools for this phase:

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Tailwind CSS | 4.x | CSS-first theming with @theme | Native CSS custom property support, generates utilities from theme vars |
| CSS Custom Properties | Native | Runtime variable switching | Zero JS, instant updates, no rebuild needed |
| Zustand | 5.0.x | Theme state management | Tiny bundle, no provider wrapping, handles localStorage |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| OKLCH Color Space | Native CSS | Modern color definition | Better color mixing, wider gamut on modern displays |
| Playwright | 1.50.x | Multi-theme screenshots | Capture each theme variant |
| Sharp | latest | Thumbnail generation | Process screenshots for gallery |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Zustand | React Context | Context causes full tree re-renders; Zustand is more performant |
| CSS Variables | CSS-in-JS | CSS-in-JS requires runtime, larger bundle; native CSS is faster |
| OKLCH | Hex/RGB | OKLCH has better perceptual uniformity for palette generation |
| Class-based themes | data-attribute themes | Both work; class-based is simpler and matches shadcn/ui pattern |

**Installation:**
```bash
# Zustand for state management (may already be installed)
npm install zustand

# No additional packages needed - Tailwind v4 already installed
```

## Architecture Patterns

### Recommended File Structure
```
src/
├── styles/
│   └── themes/
│       ├── index.css          # Main theme definitions, imported by index.css
│       ├── tokens.css         # Semantic token definitions
│       ├── palettes/          # Color palette definitions
│       │   ├── ocean.css
│       │   ├── sunset.css
│       │   └── forest.css
│       └── typography/        # Font pairing definitions
│           ├── modern.css
│           └── classic.css
├── hooks/
│   └── useTheme.ts           # Theme switching hook (wraps Zustand store)
├── stores/
│   └── themeStore.ts         # Zustand store for theme state
├── components/
│   └── theme/
│       ├── ThemeProvider.tsx  # Optional: Applies theme classes to root
│       └── ThemeSwitcher.tsx  # UI for theme selection
└── index.css                  # Main CSS entry, imports themes
```

### Pattern 1: CSS Theme Layer Architecture

**What:** Three-layer CSS architecture separating tokens, palettes, and typography.

**When to use:** Always - this is the foundation of the theme system.

**Example:**
```css
/* src/index.css */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap');
@import "tailwindcss";

/* ============================================
   Layer 1: Semantic Token Definitions
   These map to Tailwind utilities via @theme
   ============================================ */

@layer base {
  :root {
    /* Layout */
    --radius: 0.5rem;

    /* Core Colors - Default (Light) Theme */
    --background: oklch(0.99 0 0);
    --foreground: oklch(0.15 0 0);

    /* Surface Colors */
    --card: oklch(1 0 0);
    --card-foreground: oklch(0.15 0 0);
    --muted: oklch(0.96 0 0);
    --muted-foreground: oklch(0.45 0 0);

    /* Brand Colors */
    --primary: oklch(0.55 0.2 260);
    --primary-foreground: oklch(0.98 0 0);
    --secondary: oklch(0.96 0.01 260);
    --secondary-foreground: oklch(0.2 0.02 260);
    --accent: oklch(0.7 0.15 180);
    --accent-foreground: oklch(0.15 0.02 180);

    /* Semantic Colors */
    --destructive: oklch(0.55 0.22 25);
    --destructive-foreground: oklch(0.98 0 0);
    --success: oklch(0.6 0.18 145);
    --success-foreground: oklch(0.98 0 0);
    --warning: oklch(0.75 0.15 85);
    --warning-foreground: oklch(0.2 0.05 85);

    /* UI Elements */
    --border: oklch(0.9 0 0);
    --input: oklch(0.9 0 0);
    --ring: oklch(0.55 0.2 260);

    /* Typography */
    --font-heading: 'Inter', system-ui, sans-serif;
    --font-body: 'Inter', system-ui, sans-serif;
  }

  /* Dark Mode Base */
  .dark {
    --background: oklch(0.12 0 0);
    --foreground: oklch(0.95 0 0);
    --card: oklch(0.18 0 0);
    --card-foreground: oklch(0.95 0 0);
    --muted: oklch(0.22 0 0);
    --muted-foreground: oklch(0.65 0 0);
    --primary: oklch(0.7 0.18 260);
    --primary-foreground: oklch(0.12 0 0);
    --border: oklch(0.25 0 0);
    --input: oklch(0.25 0 0);
    --ring: oklch(0.7 0.18 260);
  }
}

/* ============================================
   Layer 2: Color Palette Themes
   Override --primary, --accent, etc.
   ============================================ */

/* Ocean Theme - Cool blues and teals */
.theme-ocean {
  --primary: oklch(0.55 0.18 230);
  --primary-foreground: oklch(0.98 0 0);
  --accent: oklch(0.65 0.15 195);
  --accent-foreground: oklch(0.15 0 0);
  --ring: oklch(0.55 0.18 230);
}

.dark.theme-ocean {
  --primary: oklch(0.7 0.16 230);
  --primary-foreground: oklch(0.12 0 0);
  --accent: oklch(0.75 0.12 195);
  --accent-foreground: oklch(0.12 0 0);
}

/* Sunset Theme - Warm oranges and reds */
.theme-sunset {
  --primary: oklch(0.6 0.22 35);
  --primary-foreground: oklch(0.98 0 0);
  --accent: oklch(0.65 0.2 15);
  --accent-foreground: oklch(0.98 0 0);
  --ring: oklch(0.6 0.22 35);
}

.dark.theme-sunset {
  --primary: oklch(0.72 0.2 35);
  --primary-foreground: oklch(0.12 0 0);
  --accent: oklch(0.75 0.18 15);
  --accent-foreground: oklch(0.12 0 0);
}

/* Forest Theme - Greens and earth tones */
.theme-forest {
  --primary: oklch(0.5 0.15 145);
  --primary-foreground: oklch(0.98 0 0);
  --accent: oklch(0.55 0.12 85);
  --accent-foreground: oklch(0.98 0 0);
  --ring: oklch(0.5 0.15 145);
}

.dark.theme-forest {
  --primary: oklch(0.65 0.14 145);
  --primary-foreground: oklch(0.12 0 0);
  --accent: oklch(0.7 0.1 85);
  --accent-foreground: oklch(0.12 0 0);
}

/* ============================================
   Layer 3: Typography Themes
   Override --font-heading, --font-body
   ============================================ */

/* Modern - Sans-serif throughout */
.typography-modern {
  --font-heading: 'Inter', system-ui, sans-serif;
  --font-body: 'Inter', system-ui, sans-serif;
}

/* Classic - Serif headings, sans body */
.typography-classic {
  --font-heading: 'Playfair Display', Georgia, serif;
  --font-body: 'Inter', system-ui, sans-serif;
}

/* ============================================
   Bridge to Tailwind Utilities
   ============================================ */

@theme inline {
  /* Colors */
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-success: var(--success);
  --color-success-foreground: var(--success-foreground);
  --color-warning: var(--warning);
  --color-warning-foreground: var(--warning-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);

  /* Typography */
  --font-heading: var(--font-heading);
  --font-body: var(--font-body);

  /* Radius */
  --radius-DEFAULT: var(--radius);
}
```

### Pattern 2: Zustand Theme Store

**What:** Centralized state management for theme with localStorage persistence.

**When to use:** For managing palette and typography theme state.

**Example:**
```typescript
// src/stores/themeStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ColorTheme = 'default' | 'ocean' | 'sunset' | 'forest';
export type TypographyTheme = 'modern' | 'classic';
export type Mode = 'light' | 'dark';

interface ThemeState {
  colorTheme: ColorTheme;
  typographyTheme: TypographyTheme;
  mode: Mode;
  setColorTheme: (theme: ColorTheme) => void;
  setTypographyTheme: (theme: TypographyTheme) => void;
  setMode: (mode: Mode) => void;
  toggleMode: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      colorTheme: 'default',
      typographyTheme: 'modern',
      mode: 'light',
      setColorTheme: (colorTheme) => set({ colorTheme }),
      setTypographyTheme: (typographyTheme) => set({ typographyTheme }),
      setMode: (mode) => set({ mode }),
      toggleMode: () => set((state) => ({
        mode: state.mode === 'light' ? 'dark' : 'light'
      })),
    }),
    {
      name: 'ui-examples-theme',
    }
  )
);
```

### Pattern 3: Theme Application Hook

**What:** Hook that syncs Zustand state to document root classes.

**When to use:** In the root component or theme provider.

**Example:**
```typescript
// src/hooks/useThemeApplication.ts
import { useEffect } from 'react';
import { useThemeStore, type ColorTheme } from '../stores/themeStore';

const COLOR_THEME_CLASSES: Record<ColorTheme, string | null> = {
  default: null,
  ocean: 'theme-ocean',
  sunset: 'theme-sunset',
  forest: 'theme-forest',
};

export function useThemeApplication() {
  const { colorTheme, typographyTheme, mode } = useThemeStore();

  useEffect(() => {
    const root = document.documentElement;

    // Apply mode (light/dark)
    root.classList.remove('light', 'dark');
    root.classList.add(mode);

    // Apply color theme
    Object.values(COLOR_THEME_CLASSES).forEach((cls) => {
      if (cls) root.classList.remove(cls);
    });
    const colorClass = COLOR_THEME_CLASSES[colorTheme];
    if (colorClass) root.classList.add(colorClass);

    // Apply typography theme
    root.classList.remove('typography-modern', 'typography-classic');
    root.classList.add(`typography-${typographyTheme}`);
  }, [colorTheme, typographyTheme, mode]);
}
```

### Pattern 4: Semantic Token Migration

**What:** Mapping from hardcoded Tailwind classes to semantic tokens.

**When to use:** When migrating existing components to the theme system.

**Migration Map:**
| Hardcoded Class | Semantic Token | Notes |
|-----------------|----------------|-------|
| `bg-white` | `bg-background` | Main page background |
| `bg-gray-50` | `bg-muted` | Subtle backgrounds |
| `bg-indigo-600` | `bg-primary` | Primary actions/highlights |
| `text-gray-900` | `text-foreground` | Primary text |
| `text-gray-600` | `text-muted-foreground` | Secondary text |
| `text-indigo-600` | `text-primary` | Accent text |
| `text-white` | `text-primary-foreground` | Text on primary bg |
| `border-gray-200` | `border-border` | Standard borders |
| `ring-indigo-600` | `ring-ring` | Focus rings |
| `hover:bg-indigo-500` | `hover:bg-primary/90` | Hover states with opacity |

**Example Migration:**
```tsx
// Before (hardcoded)
<button className="bg-indigo-600 text-white hover:bg-indigo-500">
  Click me
</button>

// After (semantic)
<button className="bg-primary text-primary-foreground hover:bg-primary/90">
  Click me
</button>
```

### Pattern 5: Screenshot Theme Variants

**What:** Modified screenshot script to capture each theme combination.

**When to use:** Build-time screenshot generation.

**Example:**
```typescript
// scripts/generate-screenshots.ts (modified)
import { chromium, type Page } from 'playwright';

const COLOR_THEMES = ['default', 'ocean', 'sunset', 'forest'] as const;
const MODES = ['light', 'dark'] as const;

async function applyTheme(
  page: Page,
  colorTheme: string,
  mode: string
) {
  await page.evaluate(({ colorTheme, mode }) => {
    const root = document.documentElement;

    // Clear existing theme classes
    root.classList.remove('light', 'dark');
    root.classList.remove('theme-ocean', 'theme-sunset', 'theme-forest');

    // Apply new theme
    root.classList.add(mode);
    if (colorTheme !== 'default') {
      root.classList.add(`theme-${colorTheme}`);
    }
  }, { colorTheme, mode });

  // Wait for CSS transitions
  await page.waitForTimeout(100);
}

async function captureAllThemeVariants(page: Page, exampleId: string) {
  for (const colorTheme of COLOR_THEMES) {
    for (const mode of MODES) {
      await applyTheme(page, colorTheme, mode);

      const filename = colorTheme === 'default' && mode === 'light'
        ? `${exampleId}.png`
        : `${exampleId}-${colorTheme}-${mode}.png`;

      await page.screenshot({
        path: `public/screenshots/${filename}`,
        fullPage: true,
      });
    }
  }
}
```

### Anti-Patterns to Avoid

- **Mixing hardcoded and semantic colors:** Either use semantic tokens everywhere or not at all. Mixing creates inconsistent theme results.

- **Defining theme variables outside @layer base:** Theme variables should be in `@layer base` to ensure proper cascade order.

- **Using @theme without inline for variable references:** When `@theme` variables reference other CSS variables, use `@theme inline` to avoid resolution issues.

- **Storing resolved colors in state:** Store theme names ("ocean", "sunset"), not color values. Let CSS handle the actual colors.

- **Forgetting dark mode variants for custom themes:** Every color theme needs both light and dark variants (`.theme-ocean` and `.dark.theme-ocean`).

- **Applying themes per-component:** Apply theme classes to `document.documentElement` only, not to individual components.

## Don't Hand-Roll

Problems that look simple but have existing solutions:

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| State persistence | Custom localStorage logic | Zustand persist middleware | Handles JSON serialization, rehydration, SSR |
| Color space conversion | Manual hex-to-oklch math | OKLCH values directly in CSS | Browser handles conversion; OKLCH is native |
| Theme class management | Manual classList manipulation | Single useEffect hook | Centralized, predictable, debuggable |
| CSS variable fallbacks | Inline fallback chains | CSS cascade with @layer | Simpler CSS, no fallback noise |
| Font loading | Manual @font-face everywhere | Google Fonts @import | Optimized delivery, font-display: swap |

**Key insight:** The theme system's power comes from CSS cascade and specificity, not JavaScript. Keep the JS minimal (state + class application) and let CSS do the heavy lifting.

## Common Pitfalls

### Pitfall 1: Tailwind Purges Unused Theme Classes

**What goes wrong:** Theme utilities like `bg-primary` are purged because no component uses them at build time when using dynamic theme switching.

**Why it happens:** Tailwind scans your templates at build time. If `bg-primary` isn't in any template, it gets removed.

**How to avoid:**
1. Use `@theme` directive - Tailwind keeps all utilities for defined theme variables
2. Ensure `@theme inline` properly bridges CSS variables to Tailwind's namespace
3. The `--color-*` namespace in `@theme` auto-generates all color utilities

**Warning signs:** Theme switching works in dev but breaks in production build.

### Pitfall 2: CSS Variable Scope Resolution

**What goes wrong:** Theme variables resolve to wrong values when components are nested or use shadow DOM.

**Why it happens:** CSS custom properties inherit down the DOM tree. If a child defines `--primary`, it overrides for all descendants.

**How to avoid:**
1. Only define theme variables on `:root` and theme classes
2. Never redefine theme variables at component level
3. Use `@theme inline` to inline variables at build time

**Warning signs:** Theme looks correct except in specific nested areas.

### Pitfall 3: Flash of Unstyled/Wrong Theme (FOUT/FOWT)

**What goes wrong:** Page loads with default theme, then flashes to user's saved theme.

**Why it happens:** JavaScript needs to run to read localStorage and apply theme classes. CSS renders before JS executes.

**How to avoid:**
1. Add a blocking `<script>` in `<head>` that applies theme class before render:
```html
<script>
  const theme = localStorage.getItem('ui-examples-theme');
  if (theme) {
    const { state } = JSON.parse(theme);
    if (state.mode === 'dark') document.documentElement.classList.add('dark');
    if (state.colorTheme !== 'default') {
      document.documentElement.classList.add(`theme-${state.colorTheme}`);
    }
  }
</script>
```
2. Or set `color-scheme: light dark` and use system preference as default

**Warning signs:** Brief flash of wrong colors on page load.

### Pitfall 4: Inconsistent Hover/Focus States

**What goes wrong:** Hover states use hardcoded colors that don't change with theme.

**Why it happens:** Only changing base colors, forgetting interactive states.

**How to avoid:**
1. Use opacity modifiers: `hover:bg-primary/90` instead of `hover:bg-indigo-500`
2. Or define dedicated hover tokens: `--primary-hover: oklch(0.5 0.2 260);`
3. Audit all interactive states during migration

**Warning signs:** Buttons look right, but hover/focus colors are off.

### Pitfall 5: Screenshot Theme Mismatch

**What goes wrong:** Screenshots don't reflect current theme state correctly.

**Why it happens:** Theme is applied via JavaScript, but screenshot captured before JS executes or theme transitions complete.

**How to avoid:**
1. Apply theme via `page.evaluate()` before screenshot
2. Wait for CSS transitions to complete (`waitForTimeout(100)`)
3. Wait for fonts to load (`document.fonts.ready`)
4. Disable animations during capture

**Warning signs:** Screenshots show default theme regardless of theme parameter.

## Code Examples

### Complete Theme Switcher Component

```tsx
// src/components/theme/ThemeSwitcher.tsx
import { useThemeStore, type ColorTheme, type TypographyTheme } from '../../stores/themeStore';

const COLOR_THEMES: { value: ColorTheme; label: string; preview: string }[] = [
  { value: 'default', label: 'Default', preview: 'bg-indigo-500' },
  { value: 'ocean', label: 'Ocean', preview: 'bg-blue-500' },
  { value: 'sunset', label: 'Sunset', preview: 'bg-orange-500' },
  { value: 'forest', label: 'Forest', preview: 'bg-green-600' },
];

const TYPOGRAPHY_THEMES: { value: TypographyTheme; label: string }[] = [
  { value: 'modern', label: 'Modern (Sans)' },
  { value: 'classic', label: 'Classic (Serif)' },
];

export function ThemeSwitcher() {
  const {
    colorTheme,
    typographyTheme,
    mode,
    setColorTheme,
    setTypographyTheme,
    toggleMode
  } = useThemeStore();

  return (
    <div className="flex flex-col gap-4 p-4 bg-card rounded-lg border border-border">
      {/* Mode Toggle */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-foreground">Mode</span>
        <button
          onClick={toggleMode}
          className="px-3 py-1 text-sm bg-secondary text-secondary-foreground rounded hover:bg-secondary/80"
        >
          {mode === 'light' ? 'Light' : 'Dark'}
        </button>
      </div>

      {/* Color Theme */}
      <div className="space-y-2">
        <span className="text-sm font-medium text-foreground">Color Theme</span>
        <div className="flex gap-2">
          {COLOR_THEMES.map((theme) => (
            <button
              key={theme.value}
              onClick={() => setColorTheme(theme.value)}
              className={`
                w-8 h-8 rounded-full ${theme.preview}
                ${colorTheme === theme.value ? 'ring-2 ring-ring ring-offset-2' : ''}
              `}
              title={theme.label}
            />
          ))}
        </div>
      </div>

      {/* Typography Theme */}
      <div className="space-y-2">
        <span className="text-sm font-medium text-foreground">Typography</span>
        <div className="flex gap-2">
          {TYPOGRAPHY_THEMES.map((theme) => (
            <button
              key={theme.value}
              onClick={() => setTypographyTheme(theme.value)}
              className={`
                px-3 py-1 text-sm rounded border
                ${typographyTheme === theme.value
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-background text-foreground border-border hover:bg-muted'}
              `}
            >
              {theme.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
```

### Migrated Hero Component Example

```tsx
// src/examples/minimal-saas/sections/Hero.tsx (after migration)
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Gradient background accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

      <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          {/* Badge */}
          <div className="mb-8 flex justify-center">
            <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary ring-1 ring-inset ring-primary/20">
              Now in public beta
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            Ship faster with
            <span className="text-primary"> Streamline</span>
          </h1>

          {/* Subheading */}
          <p className="mt-6 font-body text-lg leading-8 text-muted-foreground">
            The modern project management platform that helps teams move from idea to shipped product in record time.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <a
              href="#"
              className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring transition-colors"
            >
              Start free trial
            </a>
            <a
              href="#"
              className="text-sm font-semibold leading-6 text-foreground hover:text-primary transition-colors"
            >
              Live demo <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/20 opacity-50 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-accent/20 opacity-50 blur-3xl" />
      </div>
    </section>
  );
}
```

## Semantic Token Vocabulary

Complete set of semantic tokens for the theme system:

### Color Tokens
| Token | Purpose | Usage |
|-------|---------|-------|
| `background` | Page background | `bg-background` |
| `foreground` | Primary text | `text-foreground` |
| `card` | Card/panel backgrounds | `bg-card` |
| `card-foreground` | Text on cards | `text-card-foreground` |
| `muted` | Subtle backgrounds | `bg-muted` |
| `muted-foreground` | Secondary text | `text-muted-foreground` |
| `primary` | Primary brand color | `bg-primary`, `text-primary` |
| `primary-foreground` | Text on primary | `text-primary-foreground` |
| `secondary` | Secondary actions | `bg-secondary` |
| `secondary-foreground` | Text on secondary | `text-secondary-foreground` |
| `accent` | Accent highlights | `bg-accent`, `text-accent` |
| `accent-foreground` | Text on accent | `text-accent-foreground` |
| `destructive` | Danger/error states | `bg-destructive` |
| `destructive-foreground` | Text on destructive | `text-destructive-foreground` |
| `border` | Default borders | `border-border` |
| `input` | Input field borders | `border-input` |
| `ring` | Focus rings | `ring-ring` |

### Typography Tokens
| Token | Purpose | Usage |
|-------|---------|-------|
| `font-heading` | Headings/titles | `font-heading` |
| `font-body` | Body text | `font-body` |

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| tailwind.config.js colors | CSS @theme directive | Tailwind v4 (Jan 2025) | No config file, native CSS variables |
| JavaScript theme switching | CSS class-based switching | Always best practice | No JS required for color changes |
| HSL color space | OKLCH color space | Tailwind v4 (Jan 2025) | Better perceptual uniformity |
| Context API for theme | Zustand persist | 2024-2025 shift | Better performance, no provider |
| Spectrum colors (blue-500) | Semantic tokens (primary) | Design system best practice | Theme-agnostic components |

**Deprecated/outdated:**
- `tailwind.config.js` for theme colors: Use CSS `@theme` directive
- HSL color format for themes: OKLCH is more perceptually uniform
- Hardcoded Tailwind color classes: Use semantic tokens for themeable UIs
- CSS-in-JS for theming: CSS custom properties are faster, smaller bundle

## Open Questions

Things that couldn't be fully resolved:

1. **Number of starter color themes**
   - What we know: Need at least 3-4 to demonstrate variety
   - What's unclear: Whether to include more specialized themes (corporate, playful, minimal)
   - Recommendation: Start with 4 (default, ocean, sunset, forest), add more based on feedback

2. **Typography theme scope**
   - What we know: Font family switching works via CSS variables
   - What's unclear: Whether to also vary font sizes, line heights, letter spacing per theme
   - Recommendation: Start with font-family only. Add size/spacing tokens if needed.

3. **Screenshot naming convention for themes**
   - What we know: Need unique filenames per theme variant
   - What's unclear: Whether to generate all combinations (4 colors x 2 modes = 8 per example)
   - Recommendation: Generate default light only for gallery thumbnails. Full matrix for testing/docs.

4. **System preference detection**
   - What we know: CSS `prefers-color-scheme` can detect OS dark mode
   - What's unclear: Whether to auto-detect or always use stored preference
   - Recommendation: Use stored preference with fallback to system preference on first visit

## Sources

### Primary (HIGH confidence)
- [Tailwind CSS Theme Variables](https://tailwindcss.com/docs/theme) - Official @theme directive documentation
- [Tailwind CSS v4.0 Release](https://tailwindcss.com/blog/tailwindcss-v4) - CSS-first configuration details
- [Tailwind CSS Adding Custom Styles](https://tailwindcss.com/docs/adding-custom-styles) - @layer and @theme usage
- [Tailwind CSS Font Family](https://tailwindcss.com/docs/font-family) - Custom font configuration
- [shadcn/ui Theming](https://ui.shadcn.com/docs/theming) - Semantic token naming conventions

### Secondary (MEDIUM confidence)
- [Multi-Theme System with Tailwind v4 & React](https://dev.to/praveen-sripati/how-i-built-a-multi-theme-system-using-new-tailwind-css-v4-react-27j3) - Implementation patterns
- [Tailwind v4 Custom Theme Styling](https://www.beflagrant.com/blog/tailwindcss-v4-custom-theme-styling-2025-08-21) - @theme directive patterns
- [Theming Best Practices v4 Discussion](https://github.com/tailwindlabs/tailwindcss/discussions/18471) - Community patterns
- [Playwright Visual Testing](https://playwright.dev/docs/test-snapshots) - Screenshot comparison techniques

### Tertiary (LOW confidence)
- [Building Design System with shadcn/ui](https://shadisbaih.medium.com/building-a-scalable-design-system-with-shadcn-ui-tailwind-css-and-design-tokens-031474b03690) - Design token architecture
- [Custom Fonts in Tailwind v4](https://harrisonbroadbent.com/blog/tailwind-custom-fonts/) - Font loading patterns

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - Using established Tailwind v4 patterns from official docs
- Architecture: HIGH - Based on shadcn/ui patterns and Tailwind v4 documentation
- CSS Token Structure: HIGH - Directly from shadcn/ui and Tailwind v4 docs
- Component Migration: MEDIUM - Patterns are standard, but migration scope is project-specific
- Screenshot Integration: MEDIUM - Playwright is proven, but theme integration is custom

**Research date:** 2026-01-17
**Valid until:** 60 days (Tailwind v4 is stable, patterns well-established)
