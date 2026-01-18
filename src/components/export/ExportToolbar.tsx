import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import type { SectionType } from '../../types/example';
import {
  getSectionSource,
  formatCode,
  generateThemeCSS,
  generateEducationalHeader,
  downloadAsFile,
} from '../../utils/codeExport';

interface ExportSection {
  exampleId: string;
  sectionId: string;
  component: string;
  type: SectionType;
  description: string;
}

interface ExportToolbarProps {
  sections: ExportSection[];
  pageName: string; // For download filename
}

/**
 * Toolbar with Copy All and Download buttons for full page code export.
 * Aggregates all section source code with educational headers and theme CSS.
 */
export function ExportToolbar({ sections, pageName }: ExportToolbarProps) {
  const [copyingAll, setCopyingAll] = useState(false);
  const [downloading, setDownloading] = useState(false);

  /**
   * Copy all sections' code to clipboard with educational headers.
   */
  const handleCopyAll = async () => {
    if (!navigator?.clipboard) {
      console.warn('Clipboard API not available');
      return;
    }

    try {
      // Build combined code from all sections
      const parts: string[] = [];

      for (const section of sections) {
        const source = getSectionSource(section.exampleId, section.component);
        if (source) {
          const header = generateEducationalHeader(section.type, section.description);
          parts.push(header + source);
        }
      }

      const combined = parts.join('\n\n// ' + '='.repeat(70) + '\n\n');
      const formatted = await formatCode(combined);

      await navigator.clipboard.writeText(formatted);
      setCopyingAll(true);
      setTimeout(() => setCopyingAll(false), 2000);
    } catch (error) {
      console.error('Failed to copy all code:', error);
    }
  };

  /**
   * Download full page code as a .tsx file.
   * Includes theme CSS, all sections with educational headers.
   */
  const handleDownload = async () => {
    setDownloading(true);

    try {
      // Build file content
      const parts: string[] = [];

      // Header comment
      parts.push(`/**
 * ${pageName}
 *
 * Complete landing page export from UI Examples Gallery.
 * Each section includes educational documentation.
 *
 * Requirements:
 * - React 18+
 * - Tailwind CSS v4 with theme tokens configured
 *
 * Copy the theme CSS below into your global styles.
 */

/* ${'='.repeat(60)}
   THEME CSS - Add to your index.css or globals.css
   ${'='.repeat(60)} */

/*
${generateThemeCSS()}
*/

`);

      // Each section with educational header
      for (const section of sections) {
        const source = getSectionSource(section.exampleId, section.component);
        if (source) {
          const header = generateEducationalHeader(section.type, section.description);
          parts.push(header + source);
        }
      }

      const combined = parts.join('\n\n// ' + '='.repeat(70) + '\n\n');
      const formatted = await formatCode(combined);

      // Generate kebab-case filename
      const filename =
        pageName
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '') + '.tsx';

      downloadAsFile(formatted, filename);
    } catch (error) {
      console.error('Failed to download code:', error);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      {/* Copy All button */}
      <button
        onClick={handleCopyAll}
        className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-muted/50 hover:bg-muted transition-colors text-sm"
        aria-label="Copy all section code"
      >
        <AnimatePresence mode="wait" initial={false}>
          {copyingAll ? (
            <motion.svg
              key="checkmark"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="h-4 w-4 text-success"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </motion.svg>
          ) : (
            <motion.svg
              key="copy"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="h-4 w-4 text-muted-foreground"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </motion.svg>
          )}
        </AnimatePresence>
        <span className="text-foreground">Copy All</span>
      </button>

      {/* Download button */}
      <button
        onClick={handleDownload}
        disabled={downloading}
        className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-primary/10 hover:bg-primary/20 transition-colors text-sm disabled:opacity-50"
        aria-label="Download as .tsx file"
      >
        <svg
          className="h-4 w-4 text-primary"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        <span className="text-primary">{downloading ? 'Downloading...' : 'Download .tsx'}</span>
      </button>
    </div>
  );
}
