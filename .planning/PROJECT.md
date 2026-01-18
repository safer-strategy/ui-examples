# Landing Page Example Gallery

## What This Is

A design playground and code reference library for landing pages. Browse curated examples, mix and match sections visually with a randomizer, apply different themes to see variations, and export production-ready code for handoff to implementers. It's both an inspiration tool and a learning environment that teaches UI/design terminology along the way.

## Core Value

Generate implementable code examples from visual compositions — what you see becomes code you can hand off.

## Current State

**Version:** v1.0 MVP (shipped 2026-01-17)
**Tech Stack:** React 19, Tailwind CSS 4, Vite, TypeScript, Motion, Zustand, Playwright
**LOC:** 3,327 lines (TypeScript/TSX/CSS)

**Shipped Features:**
- Gallery with 3 landing page examples (minimal-saas, bold-agency, developer-portfolio)
- Runtime theme switching (4 color palettes, 2 typography options, light/dark mode)
- Section randomizer with lock/unlock, undo, and animated transitions
- One-click code export with Prettier formatting and educational headers
- Auto-generated Playwright screenshots

## Requirements

### Validated

- [x] Browse gallery of landing page examples with auto-generated screenshots — v1.0
- [x] Theme switcher to apply different color palettes and typography to any composition — v1.0
- [x] Export code for any composition (ready for implementer handoff) — v1.0
- [x] Clear UI terminology labeling throughout (educational) — v1.0
- [x] Randomizer to generate unexpected combinations for inspiration — v1.0

### Active

- [ ] Visual builder to compose pages by selecting components (drag-drop)
- [ ] Save compositions permanently (persist to collection, don't regenerate)
- [ ] Support examples in multiple frameworks (React, Vue, plain HTML, various UI libraries)
- [ ] Filter/search examples by category or text
- [ ] Responsive preview (desktop/tablet/mobile)

### Out of Scope

- Mobile app — web-only, local dev server or Docker
- Collaborative editing — single user playground
- Hosting/deployment features — this runs locally
- CMS or content management — it's a code reference, not a publishing tool
- AI-generated designs — curated human designs build trust
- Real-time collaboration — Figma owns this space

## Context

Mike has 30+ years IT experience, strong with React and Tailwind, but wants to explore other UI frameworks and libraries. The gallery serves dual purposes:

1. **Personal learning** — experiment with different design approaches, learn proper terminology
2. **Code handoff** — generate examples that can be given to other developers for implementation on real projects

The "ui-examples" directory suggests this sits alongside other experimental projects. The playground nature means flexibility matters more than perfection.

## Constraints

- **Shell framework**: React + Tailwind — Mike's comfort zone for the app itself
- **Example flexibility**: Examples inside can use any framework/library
- **Local-first**: Runs via npm dev server or Docker, not deployed
- **Screenshot generation**: Must be automatic, not manual

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| React+Tailwind for shell | Mike's expertise, fast iteration | Good — clean codebase |
| Semantic CSS tokens | Better than spectrum colors (blue-500) for theming | Good — easy theme switching |
| Zustand for state | Simple, minimal boilerplate, persist middleware | Good — clean store code |
| Motion for animations | Smooth layout animations for randomizer | Good — playful feel |
| Playwright for screenshots | Reliable, consistent viewport, animation control | Good — crisp thumbnails |
| OKLCH color space | Better perceptual uniformity for palettes | Good — themes look balanced |
| Prettier standalone | Browser-side formatting for export | Good — instant formatting |
| Multi-framework examples | Exploration is the point | Pending — v1 is React-only |

---
*Last updated: 2026-01-17 after v1.0 milestone*
