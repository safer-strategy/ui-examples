# Phase 3: Randomizer - Research

**Researched:** 2026-01-17
**Domain:** React animation, URL state encoding, shuffle algorithms, tab navigation
**Confidence:** HIGH

## Summary

Phase 3 implements a randomizer feature that generates unexpected component combinations for creative inspiration. Users can shuffle sections while optionally locking specific ones, view animated transitions as sections rearrange, undo their last shuffle, and share combinations via URL-encoded state. The randomizer lives as a tab alongside the existing gallery browse view.

The core technical challenges are: (1) smooth animations when sections reorder programmatically, (2) URL state encoding for shareable combinations, (3) single-step undo functionality, and (4) ensuring randomized outputs remain valid/coherent page layouts. The established approach uses Motion (formerly Framer Motion) for animations with the `layout` prop for automatic position transitions, `useSearchParams` from React Router for URL state, and Zustand for randomizer state with optional zundo middleware for undo history.

The key architectural insight is that section randomization is fundamentally different from drag-to-reorder. We need programmatic shuffling that triggers layout animations, not drag interactions. Motion's `layout` prop handles this elegantly - when React re-renders with items in a new order, Motion automatically animates each item from its old position to its new position using spring physics.

**Primary recommendation:** Use Motion (the rebranded Framer Motion) with `layout` prop for shuffle animations, encode state in URL search params using a simple JSON+base64 scheme, and implement single-step undo via a `previousCombination` state field rather than full history tracking.

## Standard Stack

The established libraries/tools for this phase:

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| motion | 12.x | Animation for shuffle/slide effects | Industry standard for React animations, layout prop handles reordering |
| React Router | 7.x | URL state via useSearchParams | Already installed, native URL state management |
| Zustand | 5.x | Randomizer state management | Already installed, consistent with existing state patterns |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| lz-string | 1.5.x | URL compression (optional) | Only if URL state exceeds reasonable length (~2000 chars) |
| zundo | 2.x | Undo/redo middleware | Only if single-step undo becomes insufficient |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| motion | CSS transitions | CSS can't animate layout position changes smoothly |
| motion | react-spring | Motion has better layout animation support |
| useSearchParams | Custom URL parsing | useSearchParams is simpler, handles encoding |
| JSON in URL | lz-string compression | Compression adds complexity, only needed for long state |
| zundo | Manual previous state | Manual is simpler for single-step undo |

**Installation:**
```bash
npm install motion
# Optional: npm install lz-string zundo (only if needed)
```

## Architecture Patterns

### Recommended File Structure
```
src/
├── stores/
│   └── randomizerStore.ts     # Randomizer state: sections, locks, previous
├── pages/
│   └── GalleryPage.tsx        # Updated: Tab navigation (Browse | Randomize)
├── components/
│   └── randomizer/
│       ├── RandomizerView.tsx     # Main randomizer UI container
│       ├── RandomizerToolbar.tsx  # Shuffle button, undo button
│       ├── SectionPreview.tsx     # Section card with lock toggle
│       └── SectionPreviewList.tsx # Animated list of section previews
├── hooks/
│   └── useRandomizerURL.ts    # Sync state with URL search params
└── utils/
    └── randomizer.ts          # Shuffle algorithm, validation logic
```

### Pattern 1: Layout Animation for Programmatic Reordering

**What:** Use Motion's `layout` prop to automatically animate items when their DOM order changes.

**When to use:** Whenever the section list order changes (shuffle, undo).

**Example:**
```typescript
// Source: https://motion.dev/docs/react-layout-animations
import { motion, AnimatePresence, LayoutGroup } from "motion/react";

interface Section {
  id: string;
  type: string;
  exampleId: string;
  locked: boolean;
}

function SectionPreviewList({ sections }: { sections: Section[] }) {
  return (
    <LayoutGroup>
      <AnimatePresence mode="popLayout">
        {sections.map((section, index) => (
          <motion.div
            key={`${section.exampleId}-${section.id}`}
            layout
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{
              layout: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
          >
            <SectionPreview section={section} index={index} />
          </motion.div>
        ))}
      </AnimatePresence>
    </LayoutGroup>
  );
}
```

### Pattern 2: URL State Encoding with useSearchParams

**What:** Encode combination state in URL for sharing/bookmarking.

**When to use:** Sync randomizer state with URL on every change.

**Example:**
```typescript
// Source: https://reactrouter.com/api/hooks/useSearchParams
import { useSearchParams } from "react-router-dom";

interface CombinationState {
  sections: Array<{ exampleId: string; sectionId: string }>;
  locks: string[]; // IDs of locked sections
}

function useRandomizerURL() {
  const [searchParams, setSearchParams] = useSearchParams();

  const getCombination = (): CombinationState | null => {
    const encoded = searchParams.get("c");
    if (!encoded) return null;
    try {
      return JSON.parse(atob(encoded));
    } catch {
      return null;
    }
  };

  const setCombination = (state: CombinationState) => {
    const encoded = btoa(JSON.stringify(state));
    // Use replace to avoid polluting history on every shuffle
    setSearchParams({ c: encoded }, { replace: true });
  };

  return { getCombination, setCombination };
}
```

### Pattern 3: Fisher-Yates Shuffle with Lock Preservation

**What:** Shuffle only unlocked sections while locked sections stay in place.

**When to use:** Every shuffle operation.

**Example:**
```typescript
// Source: https://www.30secondsofcode.org/js/s/array-sample-shuffle-weighted-selection/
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
```

### Pattern 4: Single-Step Undo via Previous State

**What:** Store previous combination for single undo, simpler than full history.

**When to use:** Requirements specify single-step undo only.

**Example:**
```typescript
// Zustand store pattern
interface RandomizerState {
  sections: Section[];
  lockedIds: Set<string>;
  previousSections: Section[] | null;

  shuffle: () => void;
  undo: () => void;
  toggleLock: (id: string) => void;
}

const useRandomizerStore = create<RandomizerState>((set, get) => ({
  sections: [],
  lockedIds: new Set(),
  previousSections: null,

  shuffle: () => set((state) => ({
    previousSections: state.sections, // Save for undo
    sections: shuffleWithLocks(state.sections, state.lockedIds)
  })),

  undo: () => set((state) => ({
    sections: state.previousSections ?? state.sections,
    previousSections: null // Clear after undo
  })),

  toggleLock: (id) => set((state) => {
    const newLocks = new Set(state.lockedIds);
    if (newLocks.has(id)) newLocks.delete(id);
    else newLocks.add(id);
    return { lockedIds: newLocks };
  })
}));
```

### Pattern 5: Tab Navigation with URL Integration

**What:** Tabs switch between Browse and Randomize views, synced with URL.

**When to use:** Gallery page navigation.

**Example:**
```typescript
// Accessible tab pattern
function GalleryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") ?? "browse";

  return (
    <div>
      <div role="tablist" aria-label="Gallery views">
        <button
          role="tab"
          aria-selected={activeTab === "browse"}
          aria-controls="browse-panel"
          onClick={() => setSearchParams({ tab: "browse" })}
        >
          Browse
        </button>
        <button
          role="tab"
          aria-selected={activeTab === "randomize"}
          aria-controls="randomize-panel"
          onClick={() => setSearchParams({ tab: "randomize" })}
        >
          Randomize
        </button>
      </div>

      <div
        id="browse-panel"
        role="tabpanel"
        hidden={activeTab !== "browse"}
      >
        <GalleryGrid />
      </div>

      <div
        id="randomize-panel"
        role="tabpanel"
        hidden={activeTab !== "randomize"}
      >
        <RandomizerView />
      </div>
    </div>
  );
}
```

### Anti-Patterns to Avoid
- **Using Reorder components for programmatic shuffling:** Reorder.Group/Item are for drag interactions, not programmatic reordering. Use `layout` prop instead.
- **Pushing to history on every shuffle:** Use `replace: true` to avoid polluting browser history.
- **Complex undo system for single-step:** zundo adds weight when a simple `previousState` field suffices.
- **Rendering all section components:** Show previews/cards, not full rendered sections. Full render is only for "View Full Page".

## Don't Hand-Roll

Problems that look simple but have existing solutions:

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Shuffle animation | CSS transitions on transform | Motion `layout` prop | CSS can't animate between arbitrary positions |
| Random array shuffle | Custom random sort | Fisher-Yates algorithm | Naive sort is biased, Fisher-Yates is unbiased |
| URL encoding | Custom serialization | JSON.stringify + btoa | Standard, debuggable, sufficient for small state |
| Undo functionality | Full history stack | Single `previousState` field | Requirements only need single-step |
| Tab accessibility | Manual ARIA management | Standard `role="tablist"` pattern | WAI-ARIA has established patterns |

**Key insight:** Animation of layout changes is the hardest part to hand-roll correctly. The FLIP (First, Last, Invert, Play) algorithm that Motion implements is complex - measuring positions before and after, calculating transforms, applying inverse transforms, then animating. Motion handles all of this with a single `layout` prop.

## Common Pitfalls

### Pitfall 1: Animation Key Collisions
**What goes wrong:** Multiple sections from same example have same key, causing animation glitches.
**Why it happens:** Using just `section.id` as key when sections can come from different examples.
**How to avoid:** Use composite key: `${exampleId}-${sectionId}`.
**Warning signs:** Items jump/flash instead of smoothly animating.

### Pitfall 2: URL State Desync
**What goes wrong:** URL state and component state diverge, causing unexpected behavior.
**Why it happens:** Not syncing URL on mount, or race conditions between URL reads/writes.
**How to avoid:** Use URL as source of truth, initialize state from URL on mount.
**Warning signs:** Refreshing page shows different content than before refresh.

### Pitfall 3: Invalid Section Combinations
**What goes wrong:** Randomizer produces broken layouts (e.g., footer at top, two heroes).
**Why it happens:** No validation rules for what constitutes a valid page.
**How to avoid:** Define constraints (hero first/optional, footer last/optional, CTA not first).
**Warning signs:** Generated pages look structurally wrong.

### Pitfall 4: Replace vs Push History
**What goes wrong:** Every shuffle adds browser history entry, back button becomes unusable.
**Why it happens:** Default setSearchParams behavior is push.
**How to avoid:** Always use `{ replace: true }` for shuffle operations.
**Warning signs:** Back button takes many clicks to leave randomizer.

### Pitfall 5: Animation Flash on Initial Load
**What goes wrong:** Sections animate from wrong position on page load.
**Why it happens:** Motion animates from `initial` state even on first render.
**How to avoid:** Use `initial={false}` for first render, or defer initial state setup.
**Warning signs:** Sections fly in from corner on page load.

### Pitfall 6: Set Serialization for Zustand Persist
**What goes wrong:** `lockedIds` Set becomes empty array after page refresh.
**Why it happens:** JSON.stringify converts Set to empty object `{}`.
**How to avoid:** Use custom serializer or store as array, convert to Set on use.
**Warning signs:** Locks disappear after refresh.

## Code Examples

Verified patterns from official sources:

### Motion Layout Animation Import
```typescript
// Source: https://motion.dev/docs/react
// Motion (formerly Framer Motion) - correct import for 2025+
import { motion, AnimatePresence, LayoutGroup } from "motion/react";
```

### Composite Key for Animated List Items
```typescript
// Ensure unique keys for sections that may have same sectionId across examples
{sections.map((section) => (
  <motion.div
    key={`${section.exampleId}-${section.sectionId}`}
    layout
  >
    ...
  </motion.div>
))}
```

### URL-Safe Base64 Encoding
```typescript
// Standard atob/btoa work for ASCII JSON
// For Unicode safety, use this pattern:
function encodeState(state: object): string {
  const json = JSON.stringify(state);
  return btoa(unescape(encodeURIComponent(json)));
}

function decodeState<T>(encoded: string): T | null {
  try {
    const json = decodeURIComponent(escape(atob(encoded)));
    return JSON.parse(json);
  } catch {
    return null;
  }
}
```

### Accessible Lock Toggle Button
```typescript
// Source: WAI-ARIA toggle button pattern
<button
  aria-pressed={isLocked}
  aria-label={isLocked ? `Unlock ${sectionName}` : `Lock ${sectionName}`}
  onClick={() => toggleLock(sectionId)}
>
  {isLocked ? <LockIcon /> : <UnlockIcon />}
</button>
```

### Spring Animation Configuration for Playful Shuffle
```typescript
// Bouncy, playful spring for shuffle animation (per CONTEXT.md: "shuffle should feel playful")
const shuffleTransition = {
  layout: {
    type: "spring",
    stiffness: 400,  // Higher = snappier
    damping: 25,     // Lower = bouncier
    mass: 1
  }
};
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| framer-motion package | motion package | Feb 2025 | Import from "motion/react" not "framer-motion" |
| Class component animation | motion.div with layout prop | 2020+ | Declarative, automatic FLIP |
| Manual FLIP calculations | Motion layout prop | 2020+ | Zero manual position tracking |
| React Router v6 data APIs | React Router v7 | Late 2024 | Same useSearchParams API |

**Deprecated/outdated:**
- `framer-motion` package name: Rebranded to `motion`, still works but deprecated
- Manual FLIP animation: Motion's layout prop handles this automatically
- CSS transitions for position: Can't animate `auto` values or layout changes

## Open Questions

Things that couldn't be fully resolved:

1. **Exact validation rules for "valid" combinations**
   - What we know: Hero typically first, footer typically last, CTAs not at top
   - What's unclear: Should we enforce strict rules or soft guidelines?
   - Recommendation: Start with soft constraints (hero-first preferred, footer-last preferred), let user override via locks. Log validation warnings but don't block.

2. **Section preview representation**
   - What we know: Need something lighter than full rendered sections
   - What's unclear: Screenshot thumbnails? Styled cards? Mini component renders?
   - Recommendation: Use styled cards with section type, source example name, and preview colors. Full render only on "View Full Page".

3. **Initial combination on entering Randomize tab**
   - What we know: Pre-populated per CONTEXT.md, not empty
   - What's unclear: Random from all? Weighted toward variety? Seeded for consistency?
   - Recommendation: Generate random combination favoring variety (one section type per slot where possible). Don't seed - fresh random on each visit.

## Sources

### Primary (HIGH confidence)
- [Motion docs - React installation](https://motion.dev/docs/react) - Animation library, layout prop
- [React Router - useSearchParams](https://reactrouter.com/api/hooks/useSearchParams) - URL state management
- [Zustand GitHub](https://github.com/pmndrs/zustand) - State management patterns
- [zundo GitHub](https://github.com/charkour/zundo) - Undo middleware (reference only)
- [30 Seconds of Code - Shuffle](https://www.30secondsofcode.org/js/s/array-sample-shuffle-weighted-selection/) - Fisher-Yates algorithm

### Secondary (MEDIUM confidence)
- [Motion rebranding announcement](https://motion.dev/) - Package name change to "motion"
- [React Aria Tabs](https://react-spectrum.adobe.com/react-aria/Tabs.html) - Accessible tab patterns
- [lz-string docs](https://pieroxy.net/blog/pages/lz-string/index.html) - URL compression (if needed)

### Tertiary (LOW confidence)
- [Blog post on layout animations](https://blog.maximeheckel.com/posts/framer-motion-layout-animations/) - Conceptual understanding
- [Landing page layout guide](https://lineardesign.com/blog/landing-page-layout/) - Section ordering conventions

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - Motion is industry standard, React Router useSearchParams is documented
- Architecture: HIGH - Layout animation pattern is well-established
- Pitfalls: MEDIUM - Based on common patterns, not all validated in this specific context
- Validation rules: LOW - No authoritative source, using common conventions

**Research date:** 2026-01-17
**Valid until:** 2026-02-17 (30 days - stable libraries, well-documented APIs)
