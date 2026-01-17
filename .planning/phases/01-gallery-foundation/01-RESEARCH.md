# Phase 1: Gallery Foundation - Research

**Researched:** 2026-01-17
**Domain:** React component gallery with educational labeling and screenshot automation
**Confidence:** HIGH

## Summary

Phase 1 establishes the foundation for a browsable landing page gallery with educational terminology. The core work involves: (1) setting up the React + Vite + Tailwind shell application, (2) creating a component manifest schema that tracks examples with their metadata and section types, (3) implementing screenshot generation with Playwright, and (4) building the gallery view with thumbnail cards and full-page preview.

The key insight is that the manifest schema design is critical - it must support the educational labeling requirements (EDU-01, EDU-02, EDU-03) from the start. Each example and section needs terminology metadata baked in, not bolted on later. The gallery is read-only in Phase 1, but the manifest structure enables future phases.

**Primary recommendation:** Start with the example manifest schema and a few hand-crafted examples before automating screenshots. This validates the data model early.

## Standard Stack

The established libraries/tools for this phase:

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| React | 19.2.x | UI framework | Stable, React Compiler support |
| Vite | 7.3.x | Build tool & dev server | Fast HMR, native ES modules |
| TypeScript | 5.9.x | Type safety | Current stable, excellent tooling |
| Tailwind CSS | 4.x | Utility-first styling | CSS-first config, Oxide engine |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| Playwright | 1.50.x | Screenshot automation | Build-time screenshot generation |
| Sharp | latest | Image processing | Thumbnail generation from screenshots |
| React Router | 7.x | Client routing | Gallery to preview navigation |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Playwright | Puppeteer | Puppeteer is Chrome-only; Playwright has better stabilization APIs |
| Sharp | ImageMagick | Sharp is pure JS, no system deps, faster for this use case |
| React Router | TanStack Router | React Router is simpler for basic SPA routing |

**Installation:**
```bash
npm create vite@latest ui-examples -- --template react-ts
cd ui-examples
npm install react-router-dom
npm install -D @playwright/test sharp @types/sharp
npm install -D tailwindcss @tailwindcss/vite
npx playwright install chromium
```

## Architecture Patterns

### Recommended Project Structure
```
src/
├── components/
│   ├── gallery/           # Gallery-specific components
│   │   ├── GalleryGrid.tsx
│   │   ├── ExampleCard.tsx
│   │   └── SectionLabel.tsx
│   └── ui/                # Shared UI primitives
│       ├── Button.tsx
│       └── Card.tsx
├── examples/              # Landing page example components
│   ├── minimal-saas/
│   │   ├── index.tsx      # Full page composition
│   │   └── sections/      # Individual sections
│   │       ├── Hero.tsx
│   │       ├── Features.tsx
│   │       └── Pricing.tsx
│   └── bold-agency/
│       └── ...
├── data/
│   └── examples.json      # Example manifest (or .ts for types)
├── hooks/
│   └── useExamples.ts
├── pages/
│   ├── GalleryPage.tsx
│   └── PreviewPage.tsx
├── types/
│   └── example.ts         # TypeScript interfaces
├── App.tsx
└── main.tsx
public/
├── screenshots/           # Generated screenshots (gitignored in prod)
│   ├── minimal-saas.png
│   └── bold-agency.png
scripts/
└── generate-screenshots.ts  # Playwright screenshot script
```

### Pattern 1: Example Manifest Schema

**What:** A JSON/TypeScript schema defining all landing page examples with their metadata, sections, and terminology.

**When to use:** Always - this is the single source of truth for the gallery.

**Example:**
```typescript
// src/types/example.ts
export interface SectionDefinition {
  id: string;
  /** UI terminology for this section type */
  type: SectionType;
  /** Component path for rendering */
  component: string;
  /** Human-readable description for education */
  description?: string;
}

export type SectionType =
  | 'hero'
  | 'navigation'
  | 'features'
  | 'benefits'
  | 'pricing'
  | 'testimonials'
  | 'social-proof'
  | 'cta'
  | 'faq'
  | 'footer';

export interface ExampleDefinition {
  id: string;
  name: string;
  description: string;
  /** Industry/category tags */
  tags: string[];
  /** Path to screenshot (auto-generated) */
  screenshot: string;
  /** Ordered list of sections in this example */
  sections: SectionDefinition[];
  /** Path to full page component */
  component: string;
}

// src/data/examples.ts
export const examples: ExampleDefinition[] = [
  {
    id: 'minimal-saas',
    name: 'Minimal SaaS',
    description: 'Clean, conversion-focused landing page for software products',
    tags: ['saas', 'minimalist', 'tech'],
    screenshot: '/screenshots/minimal-saas.png',
    component: './examples/minimal-saas',
    sections: [
      {
        id: 'nav',
        type: 'navigation',
        component: './examples/minimal-saas/sections/Nav',
        description: 'Fixed header with logo and primary navigation'
      },
      {
        id: 'hero',
        type: 'hero',
        component: './examples/minimal-saas/sections/Hero',
        description: 'Above-the-fold section with headline, subheading, and primary CTA'
      },
      {
        id: 'features',
        type: 'features',
        component: './examples/minimal-saas/sections/Features',
        description: 'Feature grid highlighting product capabilities'
      },
      {
        id: 'pricing',
        type: 'pricing',
        component: './examples/minimal-saas/sections/Pricing',
        description: 'Pricing tiers with feature comparison'
      },
      {
        id: 'footer-cta',
        type: 'cta',
        component: './examples/minimal-saas/sections/FooterCTA',
        description: 'Final call-to-action before footer'
      }
    ]
  }
];
```

### Pattern 2: Screenshot Generation Script

**What:** A Playwright script that renders each example and captures screenshots.

**When to use:** At build time or on-demand when examples change.

**Example:**
```typescript
// scripts/generate-screenshots.ts
import { chromium } from 'playwright';
import sharp from 'sharp';
import { examples } from '../src/data/examples';

const VIEWPORT = { width: 1280, height: 720 };
const THUMBNAIL_WIDTH = 400;
const DEV_SERVER_URL = 'http://localhost:5173';

async function generateScreenshots() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: VIEWPORT });

  for (const example of examples) {
    const url = `${DEV_SERVER_URL}/preview/${example.id}`;

    console.log(`Capturing: ${example.name}`);

    await page.goto(url);
    await page.waitForLoadState('networkidle');

    // Wait for fonts to load
    await page.evaluate(() => document.fonts.ready);

    // Wait a bit for any animations to settle
    await page.waitForTimeout(500);

    // Full-page screenshot
    const fullPath = `public/screenshots/${example.id}-full.png`;
    await page.screenshot({
      path: fullPath,
      fullPage: true
    });

    // Generate thumbnail
    const thumbPath = `public/screenshots/${example.id}.png`;
    await sharp(fullPath)
      .resize(THUMBNAIL_WIDTH)
      .toFile(thumbPath);

    console.log(`  -> ${thumbPath}`);
  }

  await browser.close();
  console.log('Done!');
}

generateScreenshots();
```

### Pattern 3: Gallery Grid with Labels

**What:** A responsive grid that displays example cards with section type badges.

**When to use:** Main gallery view.

**Example:**
```tsx
// src/components/gallery/GalleryGrid.tsx
import { Link } from 'react-router-dom';
import { examples } from '../../data/examples';
import { SectionLabel } from './SectionLabel';

export function GalleryGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {examples.map((example) => (
        <Link
          key={example.id}
          to={`/preview/${example.id}`}
          className="group block"
        >
          <article className="rounded-lg overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="aspect-video relative">
              <img
                src={example.screenshot}
                alt={example.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-lg">{example.name}</h3>
              <p className="text-sm text-gray-600 mt-1">{example.description}</p>
              <div className="flex flex-wrap gap-1 mt-3">
                {example.sections.map((section) => (
                  <SectionLabel
                    key={section.id}
                    type={section.type}
                  />
                ))}
              </div>
            </div>
          </article>
        </Link>
      ))}
    </div>
  );
}

// src/components/gallery/SectionLabel.tsx
import { SectionType } from '../../types/example';

const SECTION_LABELS: Record<SectionType, { label: string; color: string }> = {
  'hero': { label: 'Hero', color: 'bg-blue-100 text-blue-800' },
  'navigation': { label: 'Navigation', color: 'bg-gray-100 text-gray-800' },
  'features': { label: 'Features', color: 'bg-green-100 text-green-800' },
  'benefits': { label: 'Benefits', color: 'bg-emerald-100 text-emerald-800' },
  'pricing': { label: 'Pricing', color: 'bg-purple-100 text-purple-800' },
  'testimonials': { label: 'Testimonials', color: 'bg-yellow-100 text-yellow-800' },
  'social-proof': { label: 'Social Proof', color: 'bg-orange-100 text-orange-800' },
  'cta': { label: 'CTA', color: 'bg-red-100 text-red-800' },
  'faq': { label: 'FAQ', color: 'bg-indigo-100 text-indigo-800' },
  'footer': { label: 'Footer', color: 'bg-slate-100 text-slate-800' },
};

export function SectionLabel({ type }: { type: SectionType }) {
  const { label, color } = SECTION_LABELS[type];
  return (
    <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${color}`}>
      {label}
    </span>
  );
}
```

### Anti-Patterns to Avoid

- **Hardcoded terminology in components:** Labels like "Hero" should come from the manifest, not be scattered in JSX. Centralize in `SECTION_LABELS` mapping.
- **Screenshots in git:** Large binary files bloat the repo. Generate at build time, or use .gitignore and generate on CI.
- **Eager loading all examples:** With many examples, lazy-load components and images. Use `React.lazy()` for example components.
- **No error boundaries:** If one example fails to render, it shouldn't crash the gallery. Wrap previews in error boundaries.

## Don't Hand-Roll

Problems that look simple but have existing solutions:

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Image resizing | Custom canvas code | Sharp | Optimized, handles edge cases, many output formats |
| Screenshot capture | Fetch-then-canvas | Playwright | Handles fonts, lazy loading, animations properly |
| Grid layout | Custom flexbox hacks | Tailwind grid utilities | Responsive, consistent, well-tested |
| Route transitions | Manual state management | React Router | URL state, back button, deep linking |
| Screenshot stability | setTimeout delays | `page.waitForLoadState` + `document.fonts.ready` | Deterministic, handles async loading |

**Key insight:** Screenshot generation looks like "just call screenshot()," but reliable results require handling fonts, animations, lazy-loaded content, and viewport consistency. Use Playwright's stabilization APIs.

## Common Pitfalls

### Pitfall 1: Screenshot Inconsistency Across Runs

**What goes wrong:** Screenshots look different each time - fonts vary, layout shifts, animations freeze mid-frame.

**Why it happens:** Headless browsers render asynchronously. Fonts may not load, animations may be mid-transition, lazy content may not appear.

**How to avoid:**
1. Wait for `networkidle` load state
2. Explicitly wait for fonts: `await page.evaluate(() => document.fonts.ready)`
3. Add CSS to disable animations during capture: `* { animation: none !important; transition: none !important; }`
4. Use consistent `deviceScaleFactor` (e.g., 2 for retina)
5. Set explicit viewport dimensions

**Warning signs:** Screenshots differ between local and CI, or between runs on the same machine.

### Pitfall 2: Example Manifest Schema Doesn't Support Future Phases

**What goes wrong:** Phase 1 manifest only has `name` and `screenshot`. Phase 2 needs `theme` support. Phase 3 needs `randomizable` flags. Constant schema migrations.

**Why it happens:** Designing for current phase only, not thinking ahead.

**How to avoid:**
1. Review all requirements across phases before finalizing schema
2. Include placeholder fields for known future needs (theme, framework, exportable)
3. Version the schema from day one
4. Use TypeScript interfaces to catch breaking changes

**Warning signs:** "We'll add that field later" in planning discussions.

### Pitfall 3: Educational Labels Are Afterthought

**What goes wrong:** Gallery works but doesn't teach terminology. Labels are generic ("Section 1") or inconsistent ("Hero" vs "Banner" vs "Header Image").

**Why it happens:** Focusing on technical implementation, forgetting the educational goal (EDU-01, EDU-02, EDU-03).

**How to avoid:**
1. Define the terminology glossary FIRST (see UI Terminology section below)
2. Make `type` a required field with strict TypeScript enum
3. Include `description` fields that explain what each section does
4. Review label consistency before merge

**Warning signs:** No glossary exists, or `type` field is freeform string.

### Pitfall 4: Gallery Performance Degrades with Many Examples

**What goes wrong:** Gallery loads slowly with 50+ examples. Images load all at once, component tree is huge.

**Why it happens:** Loading everything eagerly, no virtualization or lazy loading.

**How to avoid:**
1. Use `loading="lazy"` on images
2. Consider virtual scrolling for 100+ items
3. Generate thumbnail sizes, not just full screenshots
4. Paginate or use infinite scroll if list is very long

**Warning signs:** Network tab shows all screenshots loading on initial page load.

## UI Terminology Glossary

Industry-standard terms for landing page sections (satisfies EDU-03):

| Term | Definition | Common Variants |
|------|------------|-----------------|
| **Hero** | The large, prominent section at the top of a landing page. Contains headline, subheading, and primary CTA. The first thing visitors see. | Hero Banner, Above-the-Fold, Hero Section |
| **Navigation** | Header area with logo and menu links. Often fixed/sticky on scroll. | Navbar, Header, Top Nav |
| **CTA (Call-to-Action)** | A button or link prompting users to take a specific action. Uses action verbs like "Get Started," "Sign Up," "Try Free." | Action Button, Conversion Button |
| **Features** | Section showcasing product capabilities, often in a grid layout with icons. Focuses on what the product does. | Feature Grid, Capabilities |
| **Benefits** | Section explaining how the product helps users. Focuses on outcomes and value, not features. | Value Proposition, Why Us |
| **Pricing** | Section displaying pricing tiers, plans, and feature comparisons. | Pricing Table, Plans |
| **Testimonials** | Customer quotes and reviews providing social proof. Often includes name, photo, and company. | Reviews, Customer Stories |
| **Social Proof** | Trust signals beyond testimonials: client logos, stats, ratings, press mentions. | Trust Badges, Logos Bar, Stats |
| **FAQ** | Frequently asked questions addressing common objections and concerns. | Questions, Help, Support |
| **Footer** | Bottom section with legal links, contact info, and secondary navigation. | Bottom Nav, Site Footer |

**Source hierarchy for terminology:**
1. Nielsen Norman Group glossary (authoritative)
2. Design system documentation (Material, Apple HIG)
3. Industry consensus from major galleries (Mobbin, Godly, Dribbble)

## Code Examples

### Vite Configuration with Tailwind v4

```typescript
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
})
```

### Main CSS with Tailwind v4

```css
/* src/index.css */
@import "tailwindcss";

@theme {
  --color-primary: oklch(0.6 0.15 250);
  --color-secondary: oklch(0.7 0.1 180);
  --font-sans: "Inter", system-ui, sans-serif;
}
```

### Basic App Structure

```tsx
// src/App.tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { GalleryPage } from './pages/GalleryPage';
import { PreviewPage } from './pages/PreviewPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GalleryPage />} />
        <Route path="/preview/:exampleId" element={<PreviewPage />} />
      </Routes>
    </BrowserRouter>
  );
}
```

### Preview Page with Section Labels

```tsx
// src/pages/PreviewPage.tsx
import { useParams, Link } from 'react-router-dom';
import { examples } from '../data/examples';
import { SectionLabel } from '../components/gallery/SectionLabel';
import { Suspense, lazy } from 'react';

export function PreviewPage() {
  const { exampleId } = useParams<{ exampleId: string }>();
  const example = examples.find(e => e.id === exampleId);

  if (!example) {
    return <div>Example not found</div>;
  }

  // Lazy load the example component
  const ExampleComponent = lazy(() => import(`../examples/${example.id}/index.tsx`));

  return (
    <div className="min-h-screen">
      {/* Header with back link and metadata */}
      <header className="sticky top-0 z-50 bg-white border-b px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="text-sm text-gray-600 hover:text-gray-900">
            &larr; Back to Gallery
          </Link>
          <div className="flex items-center gap-2">
            <span className="font-medium">{example.name}</span>
            <span className="text-gray-400">|</span>
            {example.sections.map((section) => (
              <SectionLabel key={section.id} type={section.type} />
            ))}
          </div>
        </div>
      </header>

      {/* Example content */}
      <main>
        <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
          <ExampleComponent />
        </Suspense>
      </main>
    </div>
  );
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| tailwind.config.js | CSS @theme directive | Tailwind v4 (Jan 2025) | No config file needed for theming |
| Puppeteer | Playwright | 2023-2024 shift | Better multi-browser, stabilization APIs |
| Class components | Functional + hooks | React 16.8+ | Simpler code, better composition |
| CRA (create-react-app) | Vite | CRA deprecated 2023 | 10x faster dev server, better DX |

**Deprecated/outdated:**
- `create-react-app`: Deprecated, use Vite
- `tailwind.config.js` for themes: Use CSS @theme in Tailwind v4
- `page.waitForTimeout()` as primary wait: Use `waitForLoadState` and `waitForSelector`

## Open Questions

Things that couldn't be fully resolved:

1. **How many starter examples?**
   - What we know: Need at least 3-5 to demonstrate variety
   - What's unclear: How much effort to invest in example quality vs quantity in Phase 1
   - Recommendation: Start with 3 well-crafted examples covering different styles (minimal, bold, professional)

2. **Screenshot storage strategy**
   - What we know: Should not commit large binaries to git
   - What's unclear: Whether to generate on CI, use cloud storage, or accept local-only for MVP
   - Recommendation: For Phase 1 MVP, generate locally and gitignore. Revisit for production deployment.

3. **Example component lazy loading granularity**
   - What we know: Full examples should lazy load
   - What's unclear: Whether individual sections should also lazy load
   - Recommendation: Lazy load at example level only for Phase 1. Add section-level if needed for performance.

## Sources

### Primary (HIGH confidence)
- [Vite Static Asset Handling](https://vite.dev/guide/assets) - Official Vite documentation on public/ and asset imports
- [Tailwind CSS v4.0](https://tailwindcss.com/blog/tailwindcss-v4) - CSS-first configuration with @theme
- [Playwright Screenshots](https://playwright.dev/docs/api/class-page#page-screenshot) - Official screenshot API documentation

### Secondary (MEDIUM confidence)
- [React Folder Structure in 5 Steps](https://www.robinwieruch.de/react-folder-structure/) - Community best practices for React project organization
- [How to render screenshots with Playwright](https://screenshotone.com/blog/how-to-render-screenshots-with-playwright/) - Practical screenshot techniques
- [Landing Page Structure](https://www.involve.me/blog/landing-page-structure) - Landing page anatomy and section terminology
- [shadcn/ui registry.json](https://ui.shadcn.com/docs/registry/registry-json) - Component registry schema pattern
- [32 UI Elements Designers Need To Know](https://careerfoundry.com/en/blog/ui-design/ui-element-glossary/) - UI terminology glossary

### Tertiary (LOW confidence - community patterns)
- [Hero Section Examples](https://blog.logrocket.com/ux-design/hero-section-examples-best-practices/) - Best practices for hero sections
- [Anatomy of a Landing Page](https://unbounce.com/landing-page-articles/the-anatomy-of-a-landing-page/) - Landing page section breakdown
- [Playwright waitForLoadState](https://www.browserstack.com/guide/playwright-waitforloadstate) - Load state handling guidance

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - Using established, well-documented tools (React, Vite, Tailwind, Playwright)
- Architecture: HIGH - Patterns derived from official docs and prior project research
- UI Terminology: MEDIUM - Synthesized from multiple design glossaries, may need refinement
- Screenshot reliability: MEDIUM - Techniques well-documented but environment-dependent

**Research date:** 2026-01-17
**Valid until:** 60 days (stable technologies, well-established patterns)
