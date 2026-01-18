import { useRandomizerStore } from '../../stores/randomizerStore';

/**
 * Toolbar with shuffle and undo buttons for the randomizer.
 * Shuffle button generates a new random combination.
 * Undo button restores the previous combination.
 */
export function RandomizerToolbar() {
  const { sections, lockedIds, previousSections, shuffle, undo } =
    useRandomizerStore();

  // Disable shuffle if all sections are locked
  const allLocked = sections.length > 0 && lockedIds.length === sections.length;
  const canUndo = previousSections !== null;

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={shuffle}
        disabled={allLocked}
        aria-label="Shuffle sections"
        className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
          allLocked
            ? 'bg-muted text-muted-foreground cursor-not-allowed'
            : 'bg-primary text-primary-foreground hover:bg-primary/90'
        }`}
      >
        <ShuffleIcon />
        Shuffle
      </button>

      <button
        onClick={undo}
        disabled={!canUndo}
        aria-label="Undo last shuffle"
        className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
          canUndo
            ? 'bg-muted text-foreground hover:bg-muted/80'
            : 'bg-muted/50 text-muted-foreground cursor-not-allowed'
        }`}
      >
        <UndoIcon />
        Undo
      </button>
    </div>
  );
}

/**
 * Simple shuffle/rotate icon using SVG
 */
function ShuffleIcon() {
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
      <polyline points="16 3 21 3 21 8" />
      <line x1="4" y1="20" x2="21" y2="3" />
      <polyline points="21 16 21 21 16 21" />
      <line x1="15" y1="15" x2="21" y2="21" />
      <line x1="4" y1="4" x2="9" y2="9" />
    </svg>
  );
}

/**
 * Simple undo/back arrow icon using SVG
 */
function UndoIcon() {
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
      <path d="M3 7v6h6" />
      <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
    </svg>
  );
}
