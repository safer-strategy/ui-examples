# Research Summary: UI Component Gallery / Landing Page Design Playground

**Domain:** Educational UI design tool with visual composition
**Researched:** 2026-01-17
**Overall Confidence:** HIGH

## Executive Summary

Building a landing page example gallery with visual composition, theme switching, and code export is well-supported by the 2025 React ecosystem. The technology landscape has matured significantly: Tailwind CSS v4's CSS-first theming eliminates the need for complex runtime solutions, Puck provides a production-ready open-source visual editor, and Playwright offers reliable automated screenshot generation.

The recommended approach is a Vite-based React application using Puck for visual composition and Tailwind v4 with CSS custom properties for theme switching. Code export can be cleanly implemented using Babel AST manipulation with Prettier formatting. The entire stack is local-first, MIT-licensed, and avoids vendor lock-in.

Key technical insight: Puck outputs compositions as JSON, which serves as the single source of truth. This JSON can be rendered visually (for preview), transformed to code (for export), and stored persistently (for the gallery). This architecture keeps the system simple and extensible.

## Key Findings

**Stack:** React 19.2 + Vite 7.3 + TypeScript 5.9 + Tailwind v4 + Puck 0.21 + Playwright + Babel

**Architecture:** JSON-centric composition storage with render/export transformations

**Critical Pitfall:** Theme system must use semantic color classes (not spectrum-based like `red-500`) for runtime switching to work properly

## Implications for Roadmap

Based on research, suggested phase structure:

1. **Foundation Phase** - Shell, routing, basic layout
   - Addresses: Core React+Vite+Tailwind setup, project structure
   - Avoids: Over-engineering before patterns are established
   - Low research risk: Standard patterns

2. **Gallery Phase** - Landing page examples with screenshots
   - Addresses: Example component library, Playwright screenshot automation
   - Avoids: Building visual editor before content exists
   - Medium research risk: Playwright integration specifics

3. **Theme System Phase** - Palette/typography switching
   - Addresses: CSS custom properties, OKLCH color space, theme persistence
   - Avoids: Rebuilding styles for each theme (runtime switching)
   - Low research risk: Tailwind v4 has first-class support

4. **Visual Builder Phase** - Puck integration for composition
   - Addresses: Drag-drop composition, component registration
   - Avoids: Building custom drag-drop (Puck handles this)
   - Medium research risk: Puck configuration specifics

5. **Code Export Phase** - AST generation and formatting
   - Addresses: JSON-to-code transformation, Prettier formatting
   - Avoids: String templating (fragile, hard to maintain)
   - Medium research risk: Babel AST patterns need validation

6. **Education Phase** - UI terminology, annotations
   - Addresses: Terminology tooltips, learning mode
   - Avoids: Overwhelming initial complexity
   - Low research risk: Standard UI patterns

**Phase Ordering Rationale:**
- Gallery first: You need content to compose before building the composer
- Theme before builder: Theme tokens must be established for builder components
- Code export last: Requires stable component structure and theme system
- Education as polish: Layered on after core functionality works

**Research Flags for Phases:**
- Phase 2 (Gallery): May need deeper research on Playwright viewport handling
- Phase 4 (Builder): Puck custom field types and permissions API need validation
- Phase 5 (Export): Complex JSX generation patterns need prototyping

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | All technologies are 2025-stable, well-documented |
| Features | HIGH | Clear table stakes vs differentiators |
| Architecture | HIGH | JSON-centric pattern is proven |
| Pitfalls | MEDIUM | Some edge cases may emerge in implementation |

## Gaps to Address

- **Multi-framework support:** How to render Vue/Svelte examples alongside React shell
- **Screenshot caching:** Invalidation strategy when examples change
- **Complex layouts:** CSS Grid/Flexbox support in Puck may have edge cases
- **Code export fidelity:** 1:1 match between visual and exported code needs validation

## Files Created

| File | Purpose |
|------|---------|
| STACK.md | Complete technology recommendations with versions and rationale |
| FEATURES.md | Feature landscape (table stakes, differentiators, anti-features) |
| ARCHITECTURE.md | System structure and component boundaries |
| PITFALLS.md | Domain-specific warnings and prevention strategies |
