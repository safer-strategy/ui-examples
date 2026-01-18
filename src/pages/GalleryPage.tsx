import { GalleryGrid } from '../components/gallery/GalleryGrid';

/**
 * Main gallery page showing all landing page examples.
 * Serves as the home page of the UI Examples Gallery.
 */
export function GalleryPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Landing Page Gallery
          </h1>
          <p className="mt-2 text-gray-600 max-w-2xl">
            Browse complete landing page examples with educational section labels.
            Click any card to view the full page and learn about UI component terminology.
          </p>
        </header>
        <GalleryGrid />
      </div>
    </div>
  );
}
