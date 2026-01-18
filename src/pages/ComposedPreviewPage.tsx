import { Link, useSearchParams } from 'react-router-dom';
import { Suspense, lazy, useMemo, useState, useEffect } from 'react';
import { SectionLabel } from '../components/gallery/SectionLabel';
import { ThemeSwitcher } from '../components/theme/ThemeSwitcher';
import { CopyButton } from '../components/export/CopyButton';
import { ExportToolbar } from '../components/export/ExportToolbar';
import { examples } from '../data/examples';
import type { SectionType } from '../types/example';
import {
  getSectionSource,
  formatCode,
  generateEducationalHeader,
} from '../utils/codeExport';

/**
 * State encoded in the URL for composed preview.
 */
interface ComposedState {
  sections: Array<{ exampleId: string; sectionId: string }>;
}

/**
 * Decode state from URL-safe base64 string.
 * Returns null if decoding fails.
 */
function decodeState(encoded: string): ComposedState | null {
  try {
    const json = decodeURIComponent(escape(atob(encoded)));
    return JSON.parse(json);
  } catch {
    return null;
  }
}

/**
 * Resolved section information for rendering.
 */
interface ResolvedSection {
  id: string;
  exampleId: string;
  sectionId: string;
  type: SectionType;
  component: string;
  description: string;
}

/**
 * Full-page preview of a composed/randomized combination.
 * Dynamically loads and renders section components from different examples
 * based on URL-encoded combination state. Includes export functionality.
 */
export function ComposedPreviewPage() {
  const [searchParams] = useSearchParams();

  // Decode state from URL
  const encodedState = searchParams.get('c');
  const state = encodedState ? decodeState(encodedState) : null;

  // Resolve section references to actual section data (including description)
  // Note: Use encodedState as dependency, not state, since state is a new object each render
  const resolvedSections = useMemo((): ResolvedSection[] => {
    if (!state || !state.sections) return [];

    return state.sections
      .map((ref) => {
        const example = examples.find((e) => e.id === ref.exampleId);
        if (!example) return null;
        const section = example.sections.find((s) => s.id === ref.sectionId);
        if (!section) return null;

        return {
          id: `${ref.exampleId}-${ref.sectionId}`,
          exampleId: ref.exampleId,
          sectionId: ref.sectionId,
          type: section.type,
          component: section.component,
          description: section.description,
        };
      })
      .filter((s): s is ResolvedSection => s !== null);
  }, [encodedState]);

  // Create lazy components for each section
  // useMemo prevents re-creating lazy components on every render
  const LazyComponents = useMemo(() => {
    return resolvedSections.map((section) => ({
      section,
      Component: lazy(() =>
        import(
          `../examples/${section.exampleId}/sections/${section.component}.tsx`
        ).then((module) => ({ default: module[section.component] }))
      ),
    }));
  }, [resolvedSections]);

  // Pre-format code for each section (async, memoized per resolvedSections)
  const [formattedSources, setFormattedSources] = useState<
    Record<string, string>
  >({});

  useEffect(() => {
    if (resolvedSections.length === 0) return;

    const formatSources = async () => {
      const sources: Record<string, string> = {};
      for (const section of resolvedSections) {
        const raw = getSectionSource(section.exampleId, section.component);
        if (raw) {
          const header = generateEducationalHeader(
            section.type,
            section.description
          );
          sources[section.id] = await formatCode(header + raw);
        }
      }
      setFormattedSources(sources);
    };

    formatSources();
  }, [resolvedSections]);

  // No valid state - show error
  if (!state || resolvedSections.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground">
            No composition found
          </h1>
          <p className="mt-2 text-muted-foreground">
            The composition state is missing or invalid.
          </p>
          <Link
            to="/?tab=randomize"
            className="text-primary hover:underline mt-4 block"
          >
            &larr; Back to Randomizer
          </Link>
        </div>
      </div>
    );
  }

  // Map sections to ExportToolbar format
  const exportSections = resolvedSections.map((section) => ({
    exampleId: section.exampleId,
    sectionId: section.sectionId,
    component: section.component,
    type: section.type,
    description: section.description,
  }));

  return (
    <div className="min-h-screen">
      {/* Sticky header with section labels and export toolbar */}
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur border-b border-border px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <Link
            to="/?tab=randomize"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors shrink-0"
          >
            &larr; Back to Randomizer
          </Link>

          {/* Export toolbar */}
          <ExportToolbar sections={exportSections} pageName="Composed Layout" />

          <div className="flex items-center gap-2 flex-wrap justify-end">
            <span className="font-medium text-foreground">Composed Layout</span>
            <span className="text-muted-foreground/50">|</span>
            {resolvedSections.map((section) => (
              <SectionLabel key={section.id} type={section.type} />
            ))}
          </div>
        </div>
      </header>

      {/* Composed sections content with copy buttons */}
      <main>
        {LazyComponents.map(({ section, Component }) => (
          <div key={section.id} className="relative group">
            {/* Copy button - positioned top-right of each section */}
            {formattedSources[section.id] && (
              <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                <CopyButton
                  code={formattedSources[section.id]}
                  label={`Copy ${section.type} code`}
                />
              </div>
            )}

            <Suspense
              fallback={
                <div className="p-8 text-center text-muted-foreground">
                  Loading {section.type} section...
                </div>
              }
            >
              <Component />
            </Suspense>
          </div>
        ))}
      </main>

      {/* Theme switcher panel */}
      <div className="fixed bottom-4 right-4 z-50">
        <ThemeSwitcher />
      </div>
    </div>
  );
}
