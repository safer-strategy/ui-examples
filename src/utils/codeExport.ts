/**
 * Code Export Utilities
 *
 * Provides source loading via Vite glob, Prettier formatting,
 * theme CSS generation, and download utilities for code export.
 */

import * as prettier from 'prettier/standalone';
import prettierPluginBabel from 'prettier/plugins/babel';
import prettierPluginEstree from 'prettier/plugins/estree';
import type { SectionType } from '../types/example';

// Load all section source files as raw strings at build time
const sectionSources = import.meta.glob<string>(
  '../examples/*/sections/*.tsx',
  { query: '?raw', import: 'default', eager: true }
);

/**
 * Get the raw source code for a section component.
 * @param exampleId - The example folder name (e.g., "minimal-saas")
 * @param componentName - The component file name without extension (e.g., "Hero")
 * @returns The raw source code string, or empty string if not found
 */
export function getSectionSource(exampleId: string, componentName: string): string {
  const path = `../examples/${exampleId}/sections/${componentName}.tsx`;
  return sectionSources[path] || '';
}

/**
 * Format code using Prettier standalone.
 * Uses babel-ts parser for TypeScript/JSX support.
 * @param code - The source code to format
 * @returns Formatted code, or original code if formatting fails
 */
export async function formatCode(code: string): Promise<string> {
  try {
    return await prettier.format(code, {
      parser: 'babel-ts',
      plugins: [prettierPluginBabel, prettierPluginEstree],
      printWidth: 80,
      tabWidth: 2,
      singleQuote: true,
      trailingComma: 'es5',
    });
  } catch (error) {
    console.warn('Prettier formatting failed, returning original code:', error);
    return code;
  }
}

/**
 * Generate minimal theme CSS for exported components.
 * Contains essential semantic tokens for light/dark mode support.
 * @returns CSS string with theme variables and Tailwind bridge
 */
export function generateThemeCSS(): string {
  return `/* ============================================
   Theme Tokens - Required for Tailwind semantic classes

   These CSS custom properties power semantic Tailwind utilities
   like bg-primary, text-foreground, etc.

   Copy this to your global CSS file (e.g., index.css or globals.css)
   ============================================ */

:root {
  /* Layout */
  --radius: 0.5rem;

  /* Core Colors */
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
}

/* Dark Mode */
.dark {
  --background: oklch(0.12 0 0);
  --foreground: oklch(0.95 0 0);
  --card: oklch(0.18 0 0);
  --card-foreground: oklch(0.95 0 0);
  --muted: oklch(0.22 0 0);
  --muted-foreground: oklch(0.65 0 0);
  --primary: oklch(0.7 0.18 260);
  --primary-foreground: oklch(0.12 0 0);
  --secondary: oklch(0.22 0.01 260);
  --secondary-foreground: oklch(0.95 0.01 260);
  --accent: oklch(0.75 0.12 180);
  --accent-foreground: oklch(0.12 0 0);
  --destructive: oklch(0.65 0.2 25);
  --destructive-foreground: oklch(0.98 0 0);
  --success: oklch(0.65 0.16 145);
  --success-foreground: oklch(0.12 0 0);
  --warning: oklch(0.8 0.12 85);
  --warning-foreground: oklch(0.15 0.05 85);
  --border: oklch(0.25 0 0);
  --input: oklch(0.25 0 0);
  --ring: oklch(0.7 0.18 260);
}

/* Tailwind v4 @theme bridge - maps CSS variables to Tailwind utilities */
@theme inline {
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
  --radius-DEFAULT: var(--radius);
}
`;
}

/**
 * Generate an educational JSDoc comment header for a section.
 * @param sectionType - The type of section (hero, features, etc.)
 * @param description - The educational description of the section
 * @returns JSDoc comment block string
 */
export function generateEducationalHeader(
  sectionType: SectionType,
  description: string
): string {
  return `/**
 * ${sectionType.toUpperCase()} Section
 *
 * ${description}
 *
 * This component uses semantic Tailwind tokens (bg-primary, text-foreground, etc.)
 * that require CSS custom property definitions. Include the theme CSS in your project.
 *
 * @see https://tailwindcss.com/docs/theme for Tailwind v4 theming
 */

`;
}

/**
 * Download content as a file using Blob and createObjectURL.
 * @param content - The text content to download
 * @param filename - The filename for the download (e.g., "Hero.tsx")
 */
export function downloadAsFile(content: string, filename: string): void {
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
