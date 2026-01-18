import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useRandomizerStore } from '../../stores/randomizerStore';
import { useRandomizerURL } from '../../hooks/useRandomizerURL';
import { generateRandomCombination } from '../../utils/randomizer';
import { examples } from '../../data/examples';
import { RandomizerToolbar } from './RandomizerToolbar';
import { SectionPreviewList } from './SectionPreviewList';

/**
 * Main randomizer view container.
 * Initializes state from URL or generates random combination on mount.
 * Syncs state changes to URL for sharing/bookmarking.
 */
export function RandomizerView() {
  const { sections, lockedIds, setSections } = useRandomizerStore();
  const { getCombinationFromURL, setCombinationToURL } = useRandomizerURL();

  // Track if this is the initial render (for animation control)
  const isInitialRender = useRef(true);
  const hasInitialized = useRef(false);

  // Initialize state on mount
  useEffect(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;

    const urlState = getCombinationFromURL();

    if (urlState && urlState.sections.length > 0) {
      // Restore from URL
      const restoredSections = urlState.sections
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
            description: section.description,
          };
        })
        .filter((s): s is NonNullable<typeof s> => s !== null);

      if (restoredSections.length > 0) {
        setSections(restoredSections);
        // Also restore locks
        if (urlState.locks) {
          urlState.locks.forEach((id) => {
            if (!useRandomizerStore.getState().lockedIds.includes(id)) {
              useRandomizerStore.getState().toggleLock(id);
            }
          });
        }
      } else {
        // URL state invalid, generate new
        setSections(generateRandomCombination());
      }
    } else {
      // No URL state, generate random combination
      setSections(generateRandomCombination());
    }

    // After initial setup, disable initial animation
    setTimeout(() => {
      isInitialRender.current = false;
    }, 0);
  }, [getCombinationFromURL, setSections]);

  // Sync state to URL on changes
  useEffect(() => {
    if (sections.length === 0) return;

    setCombinationToURL({
      sections: sections.map((s) => ({
        exampleId: s.exampleId,
        sectionId: s.sectionId,
      })),
      locks: lockedIds,
    });
  }, [sections, lockedIds, setCombinationToURL]);

  // Build encoded state for "View Full Page" link
  const encodedState =
    sections.length > 0
      ? btoa(
          JSON.stringify({
            sections: sections.map((s) => ({
              exampleId: s.exampleId,
              sectionId: s.sectionId,
            })),
          })
        )
      : '';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-foreground">
            Shuffle Sections
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Generate unexpected combinations for creative inspiration
          </p>
        </div>
        <RandomizerToolbar />
      </div>

      {/* Section Preview List */}
      <SectionPreviewList
        sections={sections}
        initialRender={isInitialRender.current}
      />

      {/* View Full Page Button */}
      {sections.length > 0 && (
        <div className="flex justify-center pt-4">
          <Link
            to={`/preview/composed?c=${encodedState}`}
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            View Full Page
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
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </Link>
        </div>
      )}
    </div>
  );
}
