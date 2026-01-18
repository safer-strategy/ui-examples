# Roadmap: Landing Page Example Gallery

## Overview

This roadmap delivers a visual landing page gallery with theme switching and code export in 4 phases. We start with a browsable gallery of examples with educational labeling, add runtime theming with automated screenshots, build randomization for inspiration, then complete with production-ready code export.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [x] **Phase 1: Gallery Foundation** - Browsable example gallery with educational labels
- [x] **Phase 2: Theme System** - Color and typography switching with screenshot automation
- [x] **Phase 3: Randomizer** - Component combination generator for inspiration
- [x] **Phase 4: Code Export** - Production-ready code generation and download

## Phase Details

### Phase 1: Gallery Foundation
**Goal**: Users can browse and explore landing page examples with clear UI terminology
**Depends on**: Nothing (first phase)
**Requirements**: GAL-01, GAL-02, GAL-03, EDU-01, EDU-02, EDU-03
**Success Criteria** (what must be TRUE):
  1. User sees landing page examples as thumbnail cards on gallery page
  2. Each thumbnail displays an auto-generated screenshot preview
  3. User can click any example to view full page
  4. Components are labeled with proper UI terminology (Hero, CTA, Features, etc.)
  5. Section types are clearly identified in both gallery and full-page preview
**Plans**: 3 plans in 2 waves

Plans:
- [x] 01-01-PLAN.md - Project setup with Vite + React + Tailwind and 3 example components
- [x] 01-02-PLAN.md - Gallery UI with thumbnail cards and preview page with section labels
- [x] 01-03-PLAN.md - Screenshot automation with Playwright

### Phase 2: Theme System
**Goal**: Users can instantly change the look of any example with theme switching
**Depends on**: Phase 1
**Requirements**: THM-01, THM-02, THM-03, THM-04, SCR-01, SCR-02, SCR-03
**Success Criteria** (what must be TRUE):
  1. User can switch color palette on any example and see instant change
  2. User can switch typography/font pairing on any example
  3. Theme changes apply without page reload
  4. Theme system uses semantic tokens (primary, accent) not spectrum colors (blue-500)
  5. Screenshots automatically regenerate on build and reflect current theme state
**Plans**: 3 plans in 2 waves

Plans:
- [x] 02-01-PLAN.md - Theme infrastructure (CSS tokens, Tailwind @theme, Zustand store)
- [x] 02-02-PLAN.md - Component migration and ThemeSwitcher UI
- [x] 02-03-PLAN.md - Screenshot theme integration

### Phase 3: Randomizer
**Goal**: Users can generate unexpected component combinations for inspiration
**Depends on**: Phase 2
**Requirements**: BLD-01, BLD-02, BLD-03
**Success Criteria** (what must be TRUE):
  1. User can click randomize to generate a new component combination
  2. Randomized results are valid, coherent page layouts (not broken combinations)
  3. User can view randomized result as a full page
**Plans**: 3 plans in 3 waves

Plans:
- [x] 03-01-PLAN.md - Randomizer foundation (Motion, Zustand store, utilities, URL sync)
- [x] 03-02-PLAN.md - Randomizer UI (tabs, toolbar, animated section previews)
- [x] 03-03-PLAN.md - Composed preview page (full-page view of randomized combination)

### Phase 4: Code Export
**Goal**: Users can export production-ready code for any composition
**Depends on**: Phase 3
**Requirements**: EXP-01, EXP-02, EXP-03, EXP-04
**Success Criteria** (what must be TRUE):
  1. User can copy code for any individual component with one click
  2. User can download full page code as a file
  3. Exported code is clean, formatted, and production-ready
  4. Copy action shows visual feedback (checkmark or toast notification)
**Plans**: 2 plans in 2 waves

Plans:
- [x] 04-01-PLAN.md - Export infrastructure (Prettier, source loading, clipboard hook, download utilities)
- [x] 04-02-PLAN.md - Export UI (CopyButton, ExportToolbar, integration into preview pages)

## Progress

**Execution Order:**
Phases execute in numeric order: 1 -> 2 -> 3 -> 4

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Gallery Foundation | 3/3 | Complete | 2026-01-17 |
| 2. Theme System | 3/3 | Complete | 2026-01-17 |
| 3. Randomizer | 3/3 | Complete | 2026-01-17 |
| 4. Code Export | 2/2 | Complete | 2026-01-17 |

---
*Roadmap created: 2026-01-17*
*Phase 1 planned: 2026-01-17*
*Phase 1 complete: 2026-01-17*
*Phase 2 planned: 2026-01-17*
*Phase 2 complete: 2026-01-17*
*Phase 3 planned: 2026-01-17*
*Phase 3 complete: 2026-01-17*
*Phase 4 planned: 2026-01-17*
*Phase 4 complete: 2026-01-17*
*MILESTONE v1.0 COMPLETE: 2026-01-17*
