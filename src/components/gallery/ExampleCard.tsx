import { Link } from 'react-router-dom';
import type { ExampleDefinition } from '../../types/example';
import { SectionLabel } from './SectionLabel';

interface ExampleCardProps {
  example: ExampleDefinition;
}

/**
 * Thumbnail card for an example in the gallery grid.
 * Shows screenshot, name, description, and section type badges.
 */
export function ExampleCard({ example }: ExampleCardProps) {
  return (
    <Link to={`/preview/${example.id}`} className="group block">
      <article className="rounded-lg overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow bg-white">
        <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 relative">
          {/* Screenshot - gracefully hidden if missing */}
          <img
            src={example.screenshot}
            alt={example.name}
            className="w-full h-full object-cover object-top"
            loading="lazy"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-lg text-gray-900 group-hover:text-blue-600 transition-colors">
            {example.name}
          </h3>
          <p className="text-sm text-gray-600 mt-1">{example.description}</p>
          <div className="flex flex-wrap gap-1 mt-3">
            {example.sections.map((section) => (
              <SectionLabel key={section.id} type={section.type} />
            ))}
          </div>
        </div>
      </article>
    </Link>
  );
}
