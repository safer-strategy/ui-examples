import { useParams, Link } from 'react-router-dom';
import { Suspense, lazy, useMemo, useState, useEffect } from 'react';
import { examples } from '../data/examples';
import { SectionLabel } from '../components/gallery/SectionLabel';
import { ThemeSwitcher } from '../components/theme/ThemeSwitcher';
import { CopyButton } from '../components/export/CopyButton';
import { ExportToolbar } from '../components/export/ExportToolbar';
import {
  getSectionSource,
  formatCode,
  generateEducationalHeader,
} from '../utils/codeExport';

/**
 * Full-page preview of a landing page example.
 * Shows sticky header with section labels, export toolbar, and
 * lazy-loads each section with a copy button overlay.
 */
export function PreviewPage() {
  const { exampleId } = useParams<{ exampleId: string }>();
  const example = examples.find((e) => e.id === exampleId);

  // Lazy load each section component individually for copy button placement
  const LazySections = useMemo(() => {
    if (!example) return [];
    return example.sections.map((section) => ({
      section,
      Component: lazy(() =>
        import(`../examples/${example.id}/sections/${section.component}.tsx`).then(
          (module) => ({ default: module[section.component] })
        )
      ),
    }));
  }, [example]);

  // Pre-format code for each section (async, memoized per example)
  const [formattedSources, setFormattedSources] = useState<
    Record<string, string>
  >({});

  useEffect(() => {
    if (!example) return;

    const formatSources = async () => {
      const sources: Record<string, string> = {};
      for (const section of example.sections) {
        const raw = getSectionSource(example.id, section.component);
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
  }, [example]);

  if (!example) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground">
            Example not found
          </h1>
          <p className="mt-2 text-muted-foreground">
            The example "{exampleId}" does not exist.
          </p>
          <Link to="/" className="text-primary hover:underline mt-4 block">
            &larr; Back to Gallery
          </Link>
        </div>
      </div>
    );
  }

  // Map sections to ExportToolbar format
  const exportSections = example.sections.map((section) => ({
    exampleId: example.id,
    sectionId: section.id,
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
            to="/"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors shrink-0"
          >
            &larr; Back to Gallery
          </Link>

          {/* Export toolbar */}
          <ExportToolbar sections={exportSections} pageName={example.name} />

          <div className="flex items-center gap-2 flex-wrap justify-end">
            <span className="font-medium text-foreground">{example.name}</span>
            <span className="text-muted-foreground/50">|</span>
            {example.sections.map((section) => (
              <SectionLabel key={section.id} type={section.type} />
            ))}
          </div>
        </div>
      </header>

      {/* Section content with copy buttons */}
      <main>
        {LazySections.map(({ section, Component }) => (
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
