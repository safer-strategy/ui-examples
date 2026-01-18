# Phase 3: Randomizer - Context

**Gathered:** 2026-01-17
**Status:** Ready for planning

<domain>
## Phase Boundary

Generate unexpected component combinations for creative inspiration. Users can shuffle sections, lock specific ones, and view randomized page layouts. This phase covers the randomization UI and logic — code export is Phase 4.

</domain>

<decisions>
## Implementation Decisions

### Randomization controls
- Shuffle button + section locks model (not single button or per-section)
- Lock icon on each section (small padlock toggle in corner)
- Theme is preserved during randomization — only sections change
- Shuffle button lives in a toolbar/header, not floating

### Preview experience
- Slide/shuffle animation when randomizing (visible motion, not instant)
- Single-step undo button to restore previous combination
- Full page scroll for preview (no scaled/zoomed view)
- Locked sections indicated only by the lock icon itself (no additional visual treatment)

### Entry point
- Tab on gallery page: Browse | Randomize (not separate route or modal)
- Pre-populated with random combination on entering (no empty state)
- "View Full Page" button to open composed page in preview route
- URL encodes combination state for sharing/bookmarking

### Claude's Discretion
- Exact animation timing and easing
- Lock icon styling and positioning
- URL encoding scheme for state
- Toolbar layout and styling
- Output constraints/validation rules for what makes a "valid" combination

</decisions>

<specifics>
## Specific Ideas

- Shuffle should feel playful with visible section rearrangement
- Lock icons should be unobtrusive but discoverable

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 03-randomizer*
*Context gathered: 2026-01-17*
