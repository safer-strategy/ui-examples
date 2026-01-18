import { useParams, Link } from 'react-router-dom';
import { Suspense, lazy, useMemo } from 'react';
import { examples } from '../data/examples';
import { SectionLabel } from '../components/gallery/SectionLabel';
import { ThemeSwitcher } from '../components/theme/ThemeSwitcher';

/**
 * Full-page preview of a landing page example.
 * Shows sticky header with section labels and lazy-loads the example component.
 */
export function PreviewPage() {
  const { exampleId } = useParams<{ exampleId: string }>();
  const example = examples.find(e => e.id === exampleId);

  // Lazy load example component dynamically
  const ExampleComponent = useMemo(() => {
    if (!example) return null;
    return lazy(() => import(`../examples/${example.id}/index.tsx`));
  }, [example]);

  if (!example || !ExampleComponent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground">Example not found</h1>
          <p className="mt-2 text-muted-foreground">
            The example "{exampleId}" does not exist.
          </p>
          <Link
            to="/"
            className="text-primary hover:underline mt-4 block"
          >
            &larr; Back to Gallery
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
            to="/"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            &larr; Back to Gallery
          </Link>
          <div className="flex items-center gap-2 flex-wrap justify-end">
            <span className="font-medium text-foreground">{example.name}</span>
            <span className="text-muted-foreground/50">|</span>
            {example.sections.map((section) => (
              <SectionLabel key={section.id} type={section.type} />
            ))}
          </div>
        </div>
      </header>

      {/* Example content */}
      <main>
        <Suspense fallback={
          <div className="p-8 text-center text-muted-foreground">Loading example...</div>
        }>
          <ExampleComponent />
        </Suspense>
      </main>

      {/* Theme switcher panel */}
      <div className="fixed bottom-4 right-4 z-50">
        <ThemeSwitcher />
      </div>
    </div>
  );
}
