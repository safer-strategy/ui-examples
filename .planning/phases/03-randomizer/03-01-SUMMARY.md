---
phase: 03-randomizer
plan: 01
subsystem: ui
tags: [motion, zustand, react-router, shuffle, url-state]

# Dependency graph
requires:
  - phase: 02-themes
    provides: Zustand store patterns (themeStore.ts)
  - phase: 01-gallery
    provides: Section types and example data structure
provides:
  - Zustand store for randomizer state (sections, locks, undo)
  - Fisher-Yates shuffle algorithm with lock preservation
  - Random combination generator with variety bias
  - URL state synchronization hook for shareable combinations
affects: [03-02, 03-03, 04-export]

# Tech tracking
tech-stack:
  added: [motion@12.x]
  patterns: [lock-preserving-shuffle, url-state-encoding, single-step-undo]

key-files:
  created:
    - src/stores/randomizerStore.ts
    - src/utils/randomizer.ts
    - src/hooks/useRandomizerURL.ts
  modified:
    - package.json

key-decisions:
  - "Store lockedIds as string[] not Set for JSON serialization"
  - "Soft validation (warnings only) for section order constraints"
  - "Base64+JSON URL encoding for combination state"
  - "replace: true for URL updates to avoid history pollution"

patterns-established:
  - "Lock-preserving shuffle: Fisher-Yates on unlocked indices only"
  - "Variety-biased generation: prefer unused examples when selecting sections"
  - "URL state hook pattern: encode/decode with preserved params"

# Metrics
duration: 3min
completed: 2026-01-17
---

# Phase 3 Plan 1: Randomizer Foundation Summary

**Motion library, Zustand state store with shuffle/undo/lock actions, Fisher-Yates shuffle utilities, and URL encoding hook for shareable combinations**

## Performance

- **Duration:** 3 min
- **Started:** 2026-01-18T02:36:39Z
- **Completed:** 2026-01-18T02:39:38Z
- **Tasks:** 3
- **Files modified:** 4

## Accomplishments

- Installed Motion animation library (v12.x) for upcoming shuffle animations
- Created Zustand store managing sections, locks, and single-step undo state
- Implemented Fisher-Yates shuffle respecting locked sections
- Built combination generator with variety bias (prefers different examples)
- Added URL sync hook for shareable combinations with base64 encoding

## Task Commits

Each task was committed atomically:

1. **Task 1: Install Motion and create randomizer store** - `a1b1275` (feat)
2. **Task 2: Create randomizer utilities** - `3810912` (feat)
3. **Task 3: Create URL synchronization hook** - `6c35d8b` (feat)

## Files Created/Modified

- `src/stores/randomizerStore.ts` - Zustand store with RandomizerSection type, sections/lockedIds/previousSections state, and shuffle/undo/toggleLock/clearLocks actions
- `src/utils/randomizer.ts` - shuffleWithLocks (Fisher-Yates), generateRandomCombination (3-6 sections with variety), isValidCombination (soft validation)
- `src/hooks/useRandomizerURL.ts` - getCombinationFromURL, setCombinationToURL, clearCombinationURL with base64 JSON encoding
- `package.json` - Added motion dependency

## Decisions Made

| Decision | Rationale |
|----------|-----------|
| Store lockedIds as array, not Set | JSON.stringify cannot serialize Set; convert to Set only when needed in shuffle |
| Soft validation (warnings only) | Don't block user creativity; hero-first/footer-last are guidelines not rules |
| Base64 + JSON for URL state | Standard, debuggable, sufficient for small state; no compression needed |
| replace: true for URL updates | Avoid polluting browser history on every shuffle operation |
| String type comparisons in sort | TypeScript strict mode requires explicit handling of section types not in current examples |

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered

- **TypeScript strict comparison errors:** When comparing section types to 'footer', TypeScript complained because no footer sections exist in current examples. Fixed by using string type annotations for the comparison variables.

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness

- State management layer complete, ready for UI components
- Store actions (shuffle, undo, toggleLock) ready for toolbar integration
- URL hook ready for Randomize tab to sync state
- Motion library installed and ready for layout animations

---
*Phase: 03-randomizer*
*Completed: 2026-01-17*
