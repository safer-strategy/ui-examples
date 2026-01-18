import { examples } from '../../data/examples';
import { ExampleCard } from './ExampleCard';

/**
 * Responsive grid of example cards.
 * 1 column on mobile, 2 on tablet, 3 on desktop.
 */
export function GalleryGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {examples.map((example) => (
        <ExampleCard key={example.id} example={example} />
      ))}
    </div>
  );
}
