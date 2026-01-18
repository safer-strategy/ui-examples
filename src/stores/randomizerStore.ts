import { create } from 'zustand';
import type { SectionType } from '../types/example';

/**
 * Represents a section in the randomizer composition.
 * Combines source information with section details for animation and display.
 */
export interface RandomizerSection {
  /** Unique key for animation: `${exampleId}-${sectionId}` */
  id: string;
  /** Which example this section comes from */
  exampleId: string;
  /** Section id within that example */
  sectionId: string;
  /** Section type (hero, features, etc.) */
  type: SectionType;
  /** Component name to render */
  component: string;
  /** Educational description for display */
  description: string;
}

interface RandomizerState {
  /** Current combination of sections */
  sections: RandomizerSection[];
  /** IDs of locked sections (stored as array for JSON serialization) */
  lockedIds: string[];
  /** Previous sections for single-step undo */
  previousSections: RandomizerSection[] | null;

  /** Set current sections */
  setSections: (sections: RandomizerSection[]) => void;
  /** Save current to previous, shuffle unlocked sections */
  shuffle: () => void;
  /** Restore previous if exists, clear previous */
  undo: () => void;
  /** Toggle lock state for section */
  toggleLock: (id: string) => void;
  /** Remove all locks */
  clearLocks: () => void;
}

/**
 * Fisher-Yates shuffle that only shuffles items NOT in lockedIds.
 * Locked items stay in their original positions.
 */
function shuffleWithLocks<T extends { id: string }>(
  items: T[],
  lockedIds: Set<string>
): T[] {
  const result = [...items];
  const unlocked: number[] = [];

  // Collect indices of unlocked items
  result.forEach((item, i) => {
    if (!lockedIds.has(item.id)) unlocked.push(i);
  });

  // Fisher-Yates shuffle only unlocked indices
  for (let i = unlocked.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const indexA = unlocked[i];
    const indexB = unlocked[j];
    [result[indexA], result[indexB]] = [result[indexB], result[indexA]];
  }

  return result;
}

export const useRandomizerStore = create<RandomizerState>((set, get) => ({
  sections: [],
  lockedIds: [],
  previousSections: null,

  setSections: (sections) => set({ sections }),

  shuffle: () => {
    const { sections, lockedIds } = get();
    // Convert array to Set for efficient lookup
    const lockedSet = new Set(lockedIds);
    const shuffled = shuffleWithLocks(sections, lockedSet);
    set({
      previousSections: sections,
      sections: shuffled,
    });
  },

  undo: () => {
    const { previousSections } = get();
    if (previousSections) {
      set({
        sections: previousSections,
        previousSections: null,
      });
    }
  },

  toggleLock: (id) => {
    const { lockedIds } = get();
    const newLocks = lockedIds.includes(id)
      ? lockedIds.filter((lockId) => lockId !== id)
      : [...lockedIds, id];
    set({ lockedIds: newLocks });
  },

  clearLocks: () => set({ lockedIds: [] }),
}));
