# Feature Landscape: Landing Page Gallery & UI Playground

**Domain:** Landing page example gallery with visual builder, theme switching, and educational features
**Researched:** 2026-01-17
**Confidence:** MEDIUM (based on WebSearch ecosystem survey, cross-referenced with multiple design gallery sites)

## Table Stakes

Features users expect. Missing = product feels incomplete or unprofessional.

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| **Gallery view with thumbnails** | Core value proposition - users come to browse examples | Low | Must show visual previews, not just text links. Dynamic thumbnails (like Godly) are more engaging than static images |
| **Category/tag filtering** | Users need to find relevant examples quickly; scroll fatigue kills engagement | Medium | Filter by style (minimalist, bold, playful), industry, component types. Instant updates without page reload |
| **Responsive preview toggle** | Designers must see how pages look across devices | Medium | Desktop/tablet/mobile viewports at minimum. Real device frames add polish |
| **Copy code button** | The entire point is code handoff - friction here kills utility | Low | One-click copy per component and full page. Must include visual feedback (checkmark/toast) |
| **Light/dark mode toggle** | 2025+ expectation for any design tool | Low | Applies to the gallery UI itself, not just previewed content |
| **Search** | Users know what they're looking for; scanning galleries is inefficient | Medium | Full-text search across example names, descriptions, tags. Instant results |
| **Clean, minimal UI** | Design tool credibility; cluttered interface undermines trust in taste | Low | White space, visual hierarchy, limited color palette - practice what you preach |
| **Mobile-responsive gallery** | Users browse on various devices | Medium | Gallery itself must work on mobile, not just previewed content |

### Table Stakes Rationale

These features exist in every successful design gallery (Godly, Dribbble, Mobbin, Land-book, Lapa Ninja). Users have been trained to expect them. Missing any of these creates a "why would I use this?" reaction.

**Sources:**
- [Godly](https://godly.website) - dynamic thumbnail previews set the standard
- [Mobbin](https://mobbin.com) - filtering by use-case is expected
- [Landbook](https://land-book.com) - category filtering, search
- [Component Gallery](https://component.gallery/) - searchable, filterable component reference

---

## Differentiators

Features that set this product apart. Not expected, but create "wow" moments and competitive advantage.

| Feature | Value Proposition | Complexity | Dependencies | Notes |
|---------|-------------------|------------|--------------|-------|
| **Visual page composer (drag-drop)** | Build pages from components instead of just viewing them | High | Component library, export system | Core differentiator vs. browse-only galleries. Tools like Shuffle.dev pioneered this "slot machine" approach |
| **Theme switcher (palettes + typography)** | See same layout in different brand contexts instantly | Medium | CSS variable architecture | Beyond just light/dark - allow swapping color palettes and font pairings. Unique vs. static galleries |
| **Auto-generated screenshots** | Fresh, consistent previews without manual effort | Medium | Screenshot API (ScreenshotOne, Puppeteer) | Enables scale; manual screenshots don't scale past 50 examples |
| **Randomizer/shuffle mode** | Spark unexpected creative combinations | Low | Visual composer | "Slot machine for design" - differentiator from Shuffle.dev. Creates serendipitous discovery |
| **Educational tooltips (terminology)** | Teaches UI vocabulary while browsing | Medium | Component tagging system | Unique angle - "learn while you browse." Hero, CTA, testimonial section, etc. |
| **Live code preview** | Edit code and see changes in real-time | High | Code editor integration (CodeMirror/Monaco) | Storybook-style playground embedded in gallery |
| **Component state variants** | Show hover, active, disabled, loading states | Medium | Component architecture | Beyond static screenshots - interactive component exploration |
| **Export format options** | React, Vue, HTML/CSS, Tailwind | High | Code generation per framework | Multi-framework support multiplies audience. Start with one, add others |
| **Keyboard shortcuts** | Power user efficiency | Low | Event handlers | Arrow keys to navigate, number keys to switch themes, etc. |
| **Shareable URLs with state** | Share specific example with theme/viewport applied | Low | URL state management | Deep linking to `/example/hero-1?theme=dark&viewport=mobile` |
| **Collections/favorites** | Save examples for later reference | Medium | Auth or localStorage | Mobbin's collections feature is beloved; local-first works without auth |
| **Diff view for theme changes** | See before/after when switching themes | Medium | Theme system | Unique educational tool for understanding theme impact |

### Differentiator Priority Matrix

| Feature | Impact | Effort | Priority |
|---------|--------|--------|----------|
| Visual page composer | Very High | High | **P1** - Core value prop |
| Theme switcher | High | Medium | **P1** - Core value prop |
| Auto-generated screenshots | High | Medium | **P1** - Enables scale |
| Randomizer | Medium | Low | **P2** - Delight feature |
| Educational tooltips | Medium | Medium | **P2** - Unique angle |
| Export format options | High | High | **P2** - Start with one |
| Shareable URLs | Medium | Low | **P2** - Viral growth |
| Live code preview | High | High | **P3** - Nice-to-have |
| Component state variants | Medium | Medium | **P3** - Polish |
| Collections | Medium | Medium | **P3** - Requires auth or local storage |

**Sources:**
- [Shuffle.dev](https://shuffle.dev/) - visual editor + randomizer concept
- [Builder.io](https://www.builder.io/) - drag-drop with code export
- [Plasmic](https://www.plasmic.app/) - zero lock-in code export
- [TeleportHQ](https://teleporthq.io/) - multi-framework export

---

## Anti-Features

Features to deliberately NOT build. Common mistakes in this domain.

| Anti-Feature | Why Avoid | What to Do Instead |
|--------------|-----------|-------------------|
| **User accounts for basic browsing** | Friction kills casual exploration; Dribbble's login wall is universally hated | Allow full browsing without auth; add accounts only for save/export features |
| **Watermarked exports** | Signals distrust; users will find alternatives | Offer clean exports free; monetize through premium themes or advanced features |
| **Excessive categories/filters** | Analysis paralysis; too many options slow discovery | Start with 5-7 categories max; add more based on user demand |
| **Complex multi-step export flow** | Defeats purpose of quick code handoff | One-click copy; single "Download" button for full package |
| **Pixel-perfect Figma import** | Different problem space; many tools already do this | Focus on component composition and theming, not design-to-code conversion |
| **Full CMS/backend integration** | Scope creep; different product category | Keep it static/client-side; recommend headless CMS options in docs |
| **AI-generated designs** | Current AI output quality is inconsistent; risks credibility | Curate high-quality human-designed examples; AI can assist with code generation |
| **Social features (comments, likes)** | Dilutes focus; becomes another Dribbble instead of a tool | Focus on utility over community; link to external portfolios |
| **Real-time collaboration** | Massive complexity; Figma already won this space | Single-user tool; export code for team collaboration in actual dev tools |
| **Custom component creation** | Turns into a full design tool; infinite scope | Provide pre-built components only; allow theme customization |
| **Animation/interaction builder** | Very high complexity for diminishing returns | Static components with predefined animations; link to Framer/Rive for complex work |
| **Version history** | Adds database complexity for edge case benefit | Export code and use git; don't recreate version control |

### Anti-Feature Rationale

The "Golden Hammer" anti-pattern in design tools is trying to be Figma + Storybook + Webflow + Dribbble combined. Each feature request asks "does this make code handoff better or faster?" If not, it's scope creep.

**The core insight:** This is a gallery + quick-build tool, not a design tool. Users go to Figma for design, here for component shopping and quick assembly.

**Sources:**
- [Hacker News discussion on over-engineering](https://news.ycombinator.com/item?id=23612415) - YAGNI principle
- [MadAppGang on overengineering](https://madappgang.com/blog/overengineering/) - focus on real requirements

---

## Feature Dependencies

```
Gallery Core (must exist first)
  |
  +-- Thumbnail Generation
  |     |
  |     +-- Screenshot Automation
  |
  +-- Filtering/Search
  |
  +-- Responsive Preview Toggle
        |
        +-- Theme Switcher (needs preview system)
              |
              +-- Visual Composer (needs theme + preview)
                    |
                    +-- Randomizer (needs composer)
                    |
                    +-- Export System (needs composer output)
                          |
                          +-- Multi-framework Export

Educational Layer (can be added to any component)
  - Tooltips/terminology
  - Links to learning resources
```

### Dependency Notes

1. **Gallery core must exist before differentiators** - Can't compose pages without components to compose
2. **Theme system before composer** - Switching themes while composing is key UX
3. **Screenshot automation enables scale** - Manual screenshots become bottleneck past ~50 examples
4. **Export starts simple, grows complex** - HTML/CSS first, then React, then Vue/other frameworks

---

## MVP Recommendation

For MVP, prioritize **utility over polish**:

### MVP Must-Haves
1. Gallery view with thumbnails (static initially, automate later)
2. Category filtering (5-7 categories)
3. Responsive preview toggle (3 viewports)
4. Copy code button (HTML/CSS + React)
5. Theme switcher (3-4 palettes, 2-3 font pairings)
6. Basic search

### MVP Differentiators (pick 1-2)
1. **Visual page composer** - Core unique value; without this, it's just another gallery
2. **Randomizer** - Low effort, high delight; pairs naturally with composer

### Defer to Post-MVP
- Multi-framework export beyond React + HTML
- Live code editing/preview
- User accounts/collections
- Educational tooltips (can retrofit)
- Component state variants
- Screenshot automation (manual is fine for <100 examples)

### MVP Technology Implications
- Start client-side only (no backend needed)
- Static JSON for component metadata
- CSS variables for theming
- React for internal architecture (export can still output HTML/CSS)

---

## Competitive Analysis Summary

| Site | Strengths | Weaknesses | Our Opportunity |
|------|-----------|------------|-----------------|
| **Godly** | Dynamic previews, curated quality | Browse-only, no composition | Add builder + export |
| **Dribbble** | Massive library, community | Login wall, unrealistic designs, no code | No auth required, real components |
| **Mobbin** | Excellent filtering, real apps | Screenshots only, no code | Provide actual code |
| **Shuffle.dev** | Visual builder, randomizer | Paid, limited free tier | Free/open alternative |
| **Storybook** | Component isolation, docs | Dev-focused, not inspirational | Bridge design and dev |

**Our positioning:** "The design gallery that gives you code, not just screenshots."

---

## Sources

### Design Galleries & Inspiration
- [Godly](https://godly.website) - Dynamic thumbnail previews
- [Mobbin](https://mobbin.com) - Mobile-first UI patterns
- [SaaS Landing Page - 10 Inspiration Sites](https://saaslandingpage.com/articles/10-inspiration-sites-every-landing-page-lover-should-bookmark/)
- [Beyond Dribbble Alternatives](https://www.wedoflow.com/post/beyond-dribbble-alternative-websites-for-design-inspiration)

### Visual Builders
- [Shuffle.dev](https://shuffle.dev/) - Component shuffler with visual editor
- [Builder.io](https://www.builder.io/) - Visual headless CMS
- [Plasmic](https://www.plasmic.app/) - React visual builder with code export
- [TeleportHQ](https://teleporthq.io/) - Multi-framework export

### Component Playgrounds
- [Storybook Alternatives - DhiWise](https://www.dhiwise.com/post/top-alternatives-to-storybook-to-streamline-development)
- [Ladle](https://ladle.dev/) - Lightweight Storybook alternative
- [Histoire](https://histoire.dev/) - Vue/Svelte component playground

### Design System Documentation
- [StackBlitz - How to Document Components](https://blog.stackblitz.com/posts/design-system-component-documentation/)
- [Design System Guide](https://thedesignsystem.guide/documentation)
- [Component Gallery - Design Systems](https://component.gallery/design-systems/)

### Screenshot Automation
- [ScreenshotOne](https://screenshotone.com/) - API for design inspiration collection
- [Bardeen - Automated Screenshots](https://www.bardeen.ai/posts/create-automated-screenshots)

### Theme & Accessibility
- [Shadcn Color Theme Switcher](https://github.com/ShouryaBatra/shadcn-color-theme-switcher)
- [Tailwind Dark Mode](https://tailwindcss.com/docs/dark-mode)
- [Accessible UI Component Libraries](https://www.digitala11y.com/accessible-ui-component-libraries-roundup/)

### Anti-Patterns & Best Practices
- [Avoiding Over-Engineering](https://ricofritzsche.me/avoiding-over-engineering-focus-on-real-problems-in-software-development/)
- [Software Anti-Patterns](https://medium.com/@chirag.dave/top-software-anti-patterns-to-avoid-in-development-c9791b603a35)
