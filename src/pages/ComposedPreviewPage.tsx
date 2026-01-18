import { Link, useSearchParams } from 'react-router-dom';
import { Suspense, lazy, useMemo } from 'react';
import { SectionLabel } from '../components/gallery/SectionLabel';
import { ThemeSwitcher } from '../components/theme/ThemeSwitcher';
import { examples } from '../data/examples';
import type { SectionType } from '../types/example';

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
}

/**
 * Full-page preview of a composed/randomized combination.
 * Dynamically loads and renders section components from different examples
 * based on URL-encoded combination state.
 */
export function ComposedPreviewPage() {
  const [searchParams] = useSearchParams();

  // Decode state from URL
  const encodedState = searchParams.get('c');
  const state = encodedState ? decodeState(encodedState) : null;

  // Resolve section references to actual section data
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
        };
      })
      .filter((s): s is ResolvedSection => s !== null);
  }, [state]);

  // Create lazy components for each section
  // useMemo prevents re-creating lazy components on every render
  const LazyComponents = useMemo(() => {
    return resolvedSections.map((section) => ({
      section,
      Component: lazy(
        () =>
          import(
            `../examples/${section.exampleId}/sections/${section.component}.tsx`
          )
      ),
    }));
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

  return (
    <div className="min-h-screen">
      {/* Sticky header with section labels */}
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur border-b border-border px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link
            to="/?tab=randomize"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            &larr; Back to Randomizer
          </Link>
          <div className="flex items-center gap-2 flex-wrap justify-end">
            <span className="font-medium text-foreground">Composed Layout</span>
            <span className="text-muted-foreground/50">|</span>
            {resolvedSections.map((section) => (
              <SectionLabel key={section.id} type={section.type} />
            ))}
          </div>
        </div>
      </header>

      {/* Composed sections content */}
      <main>
        {LazyComponents.map(({ section, Component }) => (
          <Suspense
            key={section.id}
            fallback={
              <div className="p-8 text-center text-muted-foreground">
                Loading {section.type} section...
              </div>
            }
          >
            <Component />
          </Suspense>
        ))}
      </main>

      {/* Theme switcher panel */}
      <div className="fixed bottom-4 right-4 z-50">
        <ThemeSwitcher />
      </div>
    </div>
  );
}
