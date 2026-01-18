import type { RandomizerSection } from '../../stores/randomizerStore';
import { SectionLabel } from '../gallery/SectionLabel';
import { examples } from '../../data/examples';

interface SectionPreviewProps {
  section: RandomizerSection;
  isLocked: boolean;
  onToggleLock: () => void;
}

/**
 * Card displaying a section with its type, source example, and lock toggle.
 * Shows section type badge, example name, and educational description.
 */
export function SectionPreview({
  section,
  isLocked,
  onToggleLock,
}: SectionPreviewProps) {
  // Look up the source example name
  const example = examples.find((e) => e.id === section.exampleId);
  const exampleName = example?.name ?? section.exampleId;

  return (
    <div className="relative bg-card border border-border rounded-lg p-4 shadow-sm">
      {/* Lock Toggle Button */}
      <button
        onClick={onToggleLock}
        aria-pressed={isLocked}
        aria-label={isLocked ? `Unlock ${section.type}` : `Lock ${section.type}`}
        className={`absolute top-3 right-3 p-1.5 rounded transition-colors ${
          isLocked
            ? 'text-primary bg-primary/10 hover:bg-primary/20'
            : 'text-muted-foreground hover:text-foreground hover:bg-muted'
        }`}
      >
        {isLocked ? <LockIcon /> : <UnlockIcon />}
      </button>

      {/* Section Type Badge */}
      <div className="mb-2">
        <SectionLabel type={section.type} />
      </div>

      {/* Source Example */}
      <p className="text-sm font-medium text-foreground mb-1 pr-8">
        {exampleName}
      </p>

      {/* Description */}
      <p className="text-sm text-muted-foreground line-clamp-2">
        {section.description}
      </p>
    </div>
  );
}

/**
 * Locked padlock icon
 */
function LockIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

/**
 * Unlocked padlock icon
 */
function UnlockIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 9.9-1" />
    </svg>
  );
}
