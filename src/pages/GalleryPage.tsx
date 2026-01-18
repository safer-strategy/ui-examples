import { useSearchParams } from 'react-router-dom';
import { GalleryGrid } from '../components/gallery/GalleryGrid';
import { RandomizerView } from '../components/randomizer/RandomizerView';

/**
 * Main gallery page showing all landing page examples.
 * Serves as the home page of the UI Examples Gallery.
 * Includes tab navigation between Browse and Randomize views.
 */
export function GalleryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') ?? 'browse';

  const handleTabChange = (tab: 'browse' | 'randomize') => {
    // Preserve other params when switching tabs
    const newParams = new URLSearchParams(searchParams);
    newParams.set('tab', tab);
    setSearchParams(newParams, { replace: true });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">
            Landing Page Gallery
          </h1>
          <p className="mt-2 text-muted-foreground max-w-2xl">
            Browse complete landing page examples with educational section labels.
            Click any card to view the full page and learn about UI component terminology.
          </p>
        </header>

        {/* Tab Navigation */}
        <div
          role="tablist"
          aria-label="Gallery views"
          className="flex gap-1 border-b border-border mb-8"
        >
          <button
            role="tab"
            aria-selected={activeTab === 'browse'}
            aria-controls="browse-panel"
            onClick={() => handleTabChange('browse')}
            className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 -mb-px ${
              activeTab === 'browse'
                ? 'text-foreground border-primary'
                : 'text-muted-foreground border-transparent hover:text-foreground hover:border-muted-foreground'
            }`}
          >
            Browse
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'randomize'}
            aria-controls="randomize-panel"
            onClick={() => handleTabChange('randomize')}
            className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 -mb-px ${
              activeTab === 'randomize'
                ? 'text-foreground border-primary'
                : 'text-muted-foreground border-transparent hover:text-foreground hover:border-muted-foreground'
            }`}
          >
            Randomize
          </button>
        </div>

        {/* Tab Panels */}
        <div
          id="browse-panel"
          role="tabpanel"
          aria-labelledby="browse-tab"
          hidden={activeTab !== 'browse'}
        >
          {activeTab === 'browse' && <GalleryGrid />}
        </div>

        <div
          id="randomize-panel"
          role="tabpanel"
          aria-labelledby="randomize-tab"
          hidden={activeTab !== 'randomize'}
        >
          {activeTab === 'randomize' && <RandomizerView />}
        </div>
      </div>
    </div>
  );
}
