import { useParams, Link } from 'react-router-dom';
import { Suspense, lazy, useMemo } from 'react';
import { examples } from '../data/examples';
import { SectionLabel } from '../components/gallery/SectionLabel';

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
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Example not found</h1>
          <p className="mt-2 text-gray-600">
            The example "{exampleId}" does not exist.
          </p>
          <Link
            to="/"
            className="text-blue-600 hover:underline mt-4 block"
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
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link
            to="/"
            className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
          >
            &larr; Back to Gallery
          </Link>
          <div className="flex items-center gap-2 flex-wrap justify-end">
            <span className="font-medium text-gray-900">{example.name}</span>
            <span className="text-gray-300">|</span>
            {example.sections.map((section) => (
              <SectionLabel key={section.id} type={section.type} />
            ))}
          </div>
        </div>
      </header>

      {/* Example content */}
      <main>
        <Suspense fallback={
          <div className="p-8 text-center text-gray-500">Loading example...</div>
        }>
          <ExampleComponent />
        </Suspense>
      </main>
    </div>
  );
}
