# Landing Page Example Gallery

## What This Is

A design playground and code reference library for landing pages. Browse curated examples, mix and match components visually, apply different themes to see variations, and export production-ready code for handoff to implementers. It's both an inspiration tool and a learning environment that teaches UI/design terminology along the way.

## Core Value

Generate implementable code examples from visual compositions — what you see becomes code you can hand off.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Browse gallery of landing page examples with auto-generated screenshots
- [ ] Visual builder to compose pages by selecting components (hero, features, pricing, etc.)
- [ ] Theme switcher to apply different color palettes and typography to any composition
- [ ] Save compositions permanently (persist to collection, don't regenerate)
- [ ] Export code for any composition (ready for implementer handoff)
- [ ] Clear UI terminology labeling throughout (educational)
- [ ] Support examples in multiple frameworks (React, Vue, plain HTML, various UI libraries)
- [ ] Randomizer to generate unexpected combinations for inspiration

### Out of Scope

- Mobile app — web-only, local dev server or Docker
- Collaborative editing — single user playground
- Hosting/deployment features — this runs locally
- CMS or content management — it's a code reference, not a publishing tool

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
| React+Tailwind for shell | Mike's expertise, fast iteration | — Pending |
| Visual builder over config files | Lower friction for composition workflow | — Pending |
| Multi-framework examples | Exploration is the point, not standardization | — Pending |

---
*Last updated: 2026-01-17 after initialization*
