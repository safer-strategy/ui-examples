# Phase 4: Code Export - Research

**Researched:** 2026-01-17
**Domain:** Code extraction, formatting, clipboard API, file downloads
**Confidence:** HIGH

## Summary

This phase implements code export functionality allowing users to copy individual section code or download full page compositions. The existing codebase already uses semantic Tailwind tokens (via CSS custom properties), which simplifies the export strategy - the exported code will use the same class names and be theme-aware out of the box.

The core approach is straightforward: use Vite's `import.meta.glob` with `?raw` query to load section source files as strings at build time, format them with Prettier standalone (browser-compatible), and provide copy/download functionality via the Clipboard API and Blob downloads. No AST manipulation is needed since we're exporting the actual source files rather than generating code from data structures.

**Primary recommendation:** Use raw string imports via Vite glob + Prettier standalone for formatting + native Clipboard API for copy + Blob/createObjectURL for downloads. This is simpler and more reliable than AST-based code generation.

## Standard Stack

The established libraries/tools for this domain:

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Prettier Standalone | 3.8.x | Code formatting in browser | Official browser bundle, no Node.js required, formats JSX/TypeScript |
| Vite import.meta.glob | built-in | Load source files as strings | Native Vite feature with `?raw` query, zero dependencies |
| Clipboard API | native | Copy to clipboard | Modern standard, async, no library needed |
| Blob + createObjectURL | native | File downloads | Built-in browser APIs, universally supported |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| motion/react | 12.x | Copy button checkmark animation | Already in project, use for icon transition |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Prettier Standalone | Raw source (no formatting) | Formatting ensures consistent indentation, worth the ~100KB bundle |
| Blob download | file-saver library | Library adds dependency for trivial operation |
| Raw imports | react-element-to-jsx-string | Would generate JSX from React elements, but we want actual source code |

**Installation:**
```bash
npm install prettier
# That's it - Prettier standalone is bundled with the main package
```

## Architecture Patterns

### Recommended Project Structure
```
src/
├── hooks/
│   ├── useCopyToClipboard.ts    # Copy with feedback state
│   └── useDownloadCode.ts        # Blob download utility (optional)
├── utils/
│   └── codeExport.ts             # Prettier formatting, source loading
├── components/
│   └── export/
│       ├── CopyButton.tsx        # Animated copy button
│       └── ExportToolbar.tsx     # Copy All / Download buttons
└── examples/
    └── [example]/
        └── sections/*.tsx        # Source files (loaded as raw strings)
```

### Pattern 1: Raw String Import with Vite Glob
**What:** Load TSX source files as strings at build time using Vite's native glob feature
**When to use:** When you need the actual source code, not rendered output
**Example:**
```typescript
// Source: https://vite.dev/guide/features (Glob Import with Raw)
// Load all section source files as raw strings
const sectionSources = import.meta.glob<string>(
  './examples/*/sections/*.tsx',
  { query: '?raw', import: 'default', eager: true }
);

// Access a specific section's source
function getSectionSource(exampleId: string, componentName: string): string {
  const path = `./examples/${exampleId}/sections/${componentName}.tsx`;
  return sectionSources[path] || '';
}
```

### Pattern 2: Prettier Standalone Formatting
**What:** Format code in the browser using Prettier's standalone bundle
**When to use:** Before displaying or copying code to ensure consistent formatting
**Example:**
```typescript
// Source: https://prettier.io/docs/browser
import * as prettier from 'prettier/standalone';
import * as prettierPluginBabel from 'prettier/plugins/babel';
import * as prettierPluginEstree from 'prettier/plugins/estree';

async function formatCode(code: string): Promise<string> {
  return prettier.format(code, {
    parser: 'babel-ts',
    plugins: [prettierPluginBabel, prettierPluginEstree],
    printWidth: 80,
    tabWidth: 2,
    singleQuote: true,
    trailingComma: 'es5',
  });
}
```

### Pattern 3: useCopyToClipboard Hook
**What:** Custom hook for clipboard operations with success/failure state
**When to use:** Any copy-to-clipboard functionality
**Example:**
```typescript
// Source: https://usehooks-ts.com/react-hook/use-copy-to-clipboard
import { useCallback, useState } from 'react';

type CopiedValue = string | null;
type CopyFn = (text: string) => Promise<boolean>;

export function useCopyToClipboard(): [CopiedValue, CopyFn] {
  const [copiedText, setCopiedText] = useState<CopiedValue>(null);

  const copy: CopyFn = useCallback(async (text) => {
    if (!navigator?.clipboard) {
      console.warn('Clipboard not supported');
      return false;
    }

    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(text);
      return true;
    } catch (error) {
      console.warn('Copy failed', error);
      setCopiedText(null);
      return false;
    }
  }, []);

  return [copiedText, copy];
}
```

### Pattern 4: Blob File Download
**What:** Download text content as a file using Blob and createObjectURL
**When to use:** "Download as file" functionality
**Example:**
```typescript
// Source: https://developer.mozilla.org/en-US/docs/Web/API/URL/createObjectURL_static
function downloadAsFile(content: string, filename: string): void {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';

  document.body.appendChild(link);
  link.click();

  // Cleanup after short delay for Firefox compatibility
  setTimeout(() => {
    URL.revokeObjectURL(url);
    link.remove();
  }, 100);
}
```

### Pattern 5: Animated Copy Button with Motion
**What:** Button that transitions from copy icon to checkmark on success
**When to use:** Copy button visual feedback
**Example:**
```typescript
// Source: https://www.shadcn.io/button/copy (pattern), motion/react (animation)
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000); // 2 second feedback per CONTEXT.md
  };

  return (
    <button onClick={handleCopy} aria-label="Copy code">
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.svg
            key="check"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="h-4 w-4 text-success"
            // checkmark icon
          />
        ) : (
          <motion.svg
            key="copy"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="h-4 w-4"
            // copy icon
          />
        )}
      </AnimatePresence>
    </button>
  );
}
```

### Anti-Patterns to Avoid
- **AST-based code generation for existing components:** Over-engineered when source files already exist. Use raw imports.
- **Server-side formatting:** Adds latency and complexity. Prettier standalone works client-side.
- **execCommand for clipboard:** Deprecated. Use Clipboard API (navigator.clipboard).
- **file-saver library for downloads:** Unnecessary dependency for simple Blob downloads.
- **Converting rendered React elements to JSX strings:** Libraries like `react-element-to-jsx-string` generate code from runtime React elements, but we want the actual source code the developer wrote.

## Don't Hand-Roll

Problems that look simple but have existing solutions:

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Code formatting | Custom indentation logic | Prettier standalone | Handles edge cases, JSX, consistent output |
| Clipboard access | document.execCommand | navigator.clipboard | Modern, async, proper error handling |
| Source file loading | fetch() at runtime | import.meta.glob with ?raw | Build-time resolution, type-safe, cached |
| Icon transitions | CSS transitions | motion AnimatePresence | Handles mount/unmount, smooth timing |

**Key insight:** The export feature is simpler than it might appear because we're exporting existing source files, not generating code. The hard work (writing the components) is already done.

## Common Pitfalls

### Pitfall 1: Forgetting Prettier Plugins
**What goes wrong:** `prettier.format()` throws "No parser" error
**Why it happens:** Prettier standalone requires explicit plugin imports - parsers are not bundled by default
**How to avoid:** Always import and pass both `babel` and `estree` plugins for JSX/TypeScript
**Warning signs:** Runtime error mentioning parser or plugin

### Pitfall 2: Clipboard API Security Context
**What goes wrong:** `navigator.clipboard.writeText()` fails or is undefined
**Why it happens:** Clipboard API requires secure context (HTTPS or localhost) and user gesture
**How to avoid:** Check for `navigator?.clipboard` before use; ensure copy is triggered by user click
**Warning signs:** Works in dev (localhost), fails in production (if not HTTPS)

### Pitfall 3: Glob Pattern Must Be Literal
**What goes wrong:** Dynamic glob patterns don't work
**Why it happens:** Vite's `import.meta.glob` requires static analysis at build time
**How to avoid:** Use literal string patterns; look up from pre-loaded object at runtime
**Warning signs:** Empty results, build warnings about dynamic imports

### Pitfall 4: Memory Leak with createObjectURL
**What goes wrong:** Browser memory grows with repeated downloads
**Why it happens:** Object URLs are not automatically garbage collected
**How to avoid:** Always call `URL.revokeObjectURL()` after download completes
**Warning signs:** Memory increases in dev tools after many downloads

### Pitfall 5: Missing Theme CSS in Downloads
**What goes wrong:** Downloaded file looks broken when pasted into new project
**Why it happens:** Tailwind semantic tokens (bg-primary, text-foreground) need CSS variable definitions
**How to avoid:** Include theme CSS block at top of downloaded file, or document that tokens are required
**Warning signs:** User feedback that exported code doesn't work

## Code Examples

Verified patterns from official sources and project context:

### Full Section Export with Educational Comments
```typescript
// Pattern: Prepend educational context to exported code

function generateExportCode(
  sectionSource: string,
  sectionType: SectionType,
  sectionDescription: string
): string {
  const header = `/**
 * ${sectionType.toUpperCase()} Section
 *
 * ${sectionDescription}
 *
 * This component uses semantic Tailwind tokens (bg-primary, text-foreground, etc.)
 * that require CSS custom property definitions. See the theme CSS below.
 *
 * @see https://tailwindcss.com/docs/theme for Tailwind v4 theming
 */

`;
  return header + sectionSource;
}
```

### Full Page Export with Theme CSS
```typescript
// Pattern: Self-contained download with theme definitions

const THEME_CSS_TEMPLATE = `/* ============================================
   Theme Tokens - Required for Tailwind semantic classes
   ============================================ */

:root {
  /* Core Colors */
  --background: oklch(0.99 0 0);
  --foreground: oklch(0.15 0 0);
  --primary: oklch(0.55 0.2 260);
  --primary-foreground: oklch(0.98 0 0);
  /* ... other tokens from index.css */
}

/* Tailwind @theme bridge */
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  /* ... other mappings */
}
`;

function generateFullPageExport(
  sections: Array<{ source: string; name: string }>,
  activeTheme: { colorTheme: ColorTheme; mode: Mode }
): string {
  // Compose imports
  const sectionImports = sections.map(
    (s, i) => `// Section ${i + 1}: ${s.name}`
  );

  // Compose JSX
  const sectionJsx = sections.map(s => s.source).join('\n\n');

  return `/**
 * Composed Landing Page
 *
 * Generated from UI Examples gallery
 * Active theme: ${activeTheme.colorTheme} (${activeTheme.mode} mode)
 */

${THEME_CSS_TEMPLATE}

${sectionJsx}
`;
}
```

### Copy Button Component Pattern
```typescript
// Complete copy button with animation and accessibility

import { motion, AnimatePresence } from 'motion/react';
import { useState, useCallback } from 'react';

interface CopyButtonProps {
  code: string;
  className?: string;
}

export function CopyButton({ code, className = '' }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    if (!navigator?.clipboard) {
      console.warn('Clipboard not supported');
      return;
    }

    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  }, [code]);

  return (
    <button
      onClick={handleCopy}
      className={`p-2 rounded-md bg-muted hover:bg-muted/80 transition-colors ${className}`}
      aria-label={copied ? 'Copied!' : 'Copy code'}
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.svg
            key="check"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="h-4 w-4 text-success"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </motion.svg>
        ) : (
          <motion.svg
            key="copy"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="h-4 w-4 text-muted-foreground"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
            />
          </motion.svg>
        )}
      </AnimatePresence>
    </button>
  );
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| document.execCommand('copy') | navigator.clipboard.writeText() | ~2020 | Async, secure context required, better error handling |
| webpack require.context | Vite import.meta.glob | Vite 2.0 (2021) | Cleaner syntax, native ESM, better typing |
| Prettier Node.js only | Prettier standalone | Prettier 2.0 (2020) | Browser-compatible formatting |
| file-saver library | Native Blob + createObjectURL | Always available | No dependencies needed |

**Deprecated/outdated:**
- `document.execCommand('copy')`: Deprecated but still works; use Clipboard API for new code
- Webpack `require.context()`: Replaced by Vite's import.meta.glob

## Open Questions

Things that couldn't be fully resolved:

1. **Theme CSS extraction scope**
   - What we know: Downloaded files need theme CSS to work
   - What's unclear: How much of index.css to include (all themes? just active? minimal?)
   - Recommendation: Include minimal CSS (active theme only) with comment pointing to full theme system

2. **File naming convention**
   - What we know: Context says "Claude's discretion, sensible convention"
   - What's unclear: Exact format for composed pages
   - Recommendation: Use pattern like `composed-hero-features-pricing.tsx` or `landing-page-[timestamp].tsx`

3. **ThemeSwitcher inclusion in exports**
   - What we know: Context says "likely content sections only" (not ThemeSwitcher)
   - What's unclear: Whether any admin UI should ever be included
   - Recommendation: Exclude ThemeSwitcher from exports; users want the content, not the demo UI

## Sources

### Primary (HIGH confidence)
- [Prettier Browser Documentation](https://prettier.io/docs/browser) - Standalone bundle usage, plugin requirements
- [Vite Features - Glob Import](https://vite.dev/guide/features) - import.meta.glob with ?raw query
- [MDN Clipboard API](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText) - writeText method
- [MDN URL.createObjectURL](https://developer.mozilla.org/en-US/docs/Web/API/URL/createObjectURL_static) - Blob downloads

### Secondary (MEDIUM confidence)
- [usehooks-ts useCopyToClipboard](https://usehooks-ts.com/react-hook/use-copy-to-clipboard) - Hook pattern
- [shadcn.io Copy Button](https://www.shadcn.io/button/copy) - Animation pattern with motion
- [LogRocket Clipboard API Guide](https://blog.logrocket.com/implementing-copy-clipboard-react-clipboard-api/) - React integration

### Tertiary (LOW confidence)
- WebSearch results for animation patterns - validated against motion/react docs

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - All native APIs or well-documented libraries
- Architecture: HIGH - Patterns derived from official docs and project context
- Pitfalls: HIGH - Based on documented API limitations and common issues

**Research date:** 2026-01-17
**Valid until:** ~60 days (stable APIs, no major changes expected)
