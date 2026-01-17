# Domain Pitfalls

**Domain:** UI Component Gallery / Landing Page Design Playground
**Researched:** 2026-01-17
**Confidence:** MEDIUM-HIGH (synthesized from multiple authoritative sources)

---

## Critical Pitfalls

Mistakes that cause rewrites, major delays, or fundamental product failures.

---

### Pitfall 1: Code Export Generates Unusable Output

**What goes wrong:** The visual builder produces code that looks correct but is impractical for real development. Generated code has:
- Inline styles everywhere instead of reusable classes
- Hardcoded pixel values instead of design tokens
- Framework-specific anti-patterns (e.g., wrong React hooks usage)
- No semantic HTML structure
- Missing accessibility attributes

**Why it happens:** Building the visual editor first, treating code export as an afterthought. The internal component representation optimizes for rendering, not for generating clean code.

**Consequences:**
- Users try the export once, realize it is garbage, never return
- "Code export" becomes a marketing checkbox, not a real feature
- Negative reviews specifically call out unusable code quality

**Prevention:**
1. Design the internal component schema with export in mind from day one
2. Define "what good exported code looks like" before building the visual editor
3. Each component needs a template per framework (React, Vue, HTML) written by hand first
4. Test exports with real developers who would use the code

**Warning Signs:**
- "We will add proper export later"
- Export produces 500+ line files for simple layouts
- No code review process for export templates
- Developers on the team do not use the exported code themselves

**Detection:** Export a medium-complexity composition, paste into a real project. Does it work? Would you ship this code?

**Phase to Address:** Phase 1 - Must establish export architecture before visual builder

---

### Pitfall 2: Screenshot Generation is Unreliable and Slow

**What goes wrong:** Auto-generated screenshots:
- Take 5-10 seconds per page (queue backs up)
- Look different across runs (fonts, layout shifts)
- Fail silently in CI/CD environments
- Consume excessive resources, crash under load

**Why it happens:** Treating Puppeteer/Playwright screenshot as a simple API call. Reality: headless browser rendering is nondeterministic and resource-intensive.

**Consequences:**
- Gallery shows broken/missing thumbnails
- Users wait forever for previews
- Server costs balloon from browser instances
- Screenshots do not match actual component appearance

**Prevention:**
1. Design screenshot generation as a background job queue from the start
2. Inject custom CSS to stabilize rendering (hide animations, force font loading)
3. Use `deviceScaleFactor` for consistent sizing
4. Implement retry logic with exponential backoff
5. Consider pre-rendering at build time rather than on-demand
6. Set explicit viewport sizes and wait for network idle

**Warning Signs:**
- Screenshot code is 10 lines wrapping `page.screenshot()`
- No queue system for generation
- Screenshots differ between local and production
- Memory usage spikes during screenshot generation

**Detection:** Generate 50 screenshots simultaneously. Check memory usage, timing, and visual consistency.

**Phase to Address:** Phase 2 - Must be architected properly when implementing gallery view

---

### Pitfall 3: Multi-Framework Support Becomes Unmaintainable

**What goes wrong:** Supporting React, Vue, and HTML creates 3x the maintenance burden. Components drift out of sync, bugs get fixed in one framework but not others, feature parity becomes impossible.

**Why it happens:** Treating each framework as a separate implementation rather than deriving from a single source of truth. No automated way to verify parity.

**Consequences:**
- Vue examples work differently than React examples
- Bug fixes require 3x effort
- Team avoids adding new components because maintenance is overwhelming
- Documentation describes React behavior, Vue actually differs

**Prevention:**
1. Define components in a framework-agnostic schema first
2. Generate framework-specific code from shared templates
3. Create automated visual regression tests that run across all frameworks
4. Build the simplest framework (HTML) first, then derive React/Vue
5. Limit initial scope: launch with 2 frameworks maximum

**Warning Signs:**
- Each framework has hand-written components with no shared source
- "React is ahead, Vue will catch up later"
- No cross-framework testing in CI
- Different team members own different framework implementations

**Detection:** Pick a random component, compare behavior in each framework. Are they identical?

**Phase to Address:** Phase 1 - Architecture must support this from the beginning

---

### Pitfall 4: Theme Switching Causes Flash of Unstyled Content (FOUC)

**What goes wrong:** When users switch themes or load a saved composition, there is a visible flash where the wrong theme appears momentarily. Worse, some components render with mixed theme styles.

**Why it happens:** Theme switching relies on React/Vue state, which loads after initial paint. The page renders with default styles before JavaScript initializes the correct theme.

**Consequences:**
- Product feels janky and unpolished
- Saved compositions look broken on first load
- Users lose trust in the theme consistency of their designs
- Dark mode flashes white on every page load (accessibility issue)

**Prevention:**
1. Store theme preference in a way that loads before React/JavaScript (`<script>` in `<head>`)
2. Use CSS custom properties for all theme values
3. Set theme attribute on `<html>` element before body renders
4. Handle the system preference / saved preference / URL parameter priority correctly
5. Test all four combinations: system-light/saved-dark, system-dark/saved-light, etc.

**Warning Signs:**
- Theme state managed only in React context/store
- No blocking script in document head
- Theme applied via className toggle after mount
- No testing of page load with different theme configurations

**Detection:** Set dark theme preference, reload page. Does it flash white first?

**Phase to Address:** Phase 1 - Theme infrastructure must be correct before building components

---

### Pitfall 5: Drag-and-Drop Editor Performance Degrades with Complexity

**What goes wrong:** The visual builder works great with 5 components. At 20+ components, it becomes laggy. At 50+, it is unusable. Dragging stutters, drop zones appear delayed, the whole page janks.

**Why it happens:**
- Re-rendering entire component tree on every drag event
- No virtualization for long component lists
- Heavy modules loaded synchronously
- No debouncing on position calculations

**Consequences:**
- Users cannot build complex landing pages (the primary use case)
- Product reviews mention performance issues
- Users lose work when browser becomes unresponsive
- Team spends months optimizing instead of building features

**Prevention:**
1. Profile performance with realistic complexity from the start (50+ components)
2. Use virtual scrolling for component palette
3. Implement proper React/Vue memoization
4. Lazy-load heavy preview components
5. Debounce drag position calculations
6. Use `requestAnimationFrame` for smooth updates
7. Consider canvas-based rendering for complex layouts

**Warning Signs:**
- Demo only shows simple 3-5 component layouts
- No performance testing in CI
- Heavy libraries (syntax highlighting, rich text) loaded eagerly
- "We will optimize later" appears in the backlog

**Detection:** Build a composition with 50 components. Is drag-and-drop still smooth?

**Phase to Address:** Phase 2 - Visual builder must be architected with performance in mind

---

## Moderate Pitfalls

Mistakes that cause significant delays, rework, or degraded user experience.

---

### Pitfall 6: Storage Eviction Destroys User Compositions

**What goes wrong:** Users save compositions to localStorage or IndexedDB. Browser evicts the storage. Users return to find their work gone.

**Why it happens:**
- Safari aggressively evicts storage for sites not visited recently
- Mobile browsers have lower storage limits
- Users do not realize "saved" means "saved locally only"
- No `navigator.storage.persist()` request or explanation

**Consequences:**
- Users lose hours of work
- Angry support tickets
- Trust in "save" feature destroyed
- Users afraid to close the browser

**Prevention:**
1. Show clear indication of "local only" vs "cloud saved"
2. Request persistent storage (`navigator.storage.persist()`) and explain why
3. Implement export to JSON file as backup
4. Add cloud sync option for registered users
5. Warn users when approaching storage limits
6. Use IndexedDB (not localStorage) for composition data

**Warning Signs:**
- Storage type not mentioned in specs
- No error handling for quota exceeded
- No user communication about where data lives
- Testing only with fresh browsers

**Detection:** Save a composition, clear browser data, reload. What happens? Is there any warning?

**Phase to Address:** Phase 3 - When implementing save/persistence feature

---

### Pitfall 7: iframe Preview Isolation Breaks Component Interactivity

**What goes wrong:** Component previews rendered in iframes:
- Cannot communicate with parent (for selection/editing)
- Styles from parent bleed into iframe or vice versa
- Scripts break due to sandbox restrictions
- Resizing does not work correctly
- Forms/links behave unexpectedly

**Why it happens:** iframe sandbox is all-or-nothing. Balancing isolation with interactivity requires careful permission management. Using `allow-scripts` and `allow-same-origin` together defeats the sandbox purpose.

**Consequences:**
- Preview does not match actual component behavior
- Users cannot click to select components in preview
- Security vulnerabilities if sandbox misconfigured
- Inconsistent behavior across browsers

**Prevention:**
1. Use `srcdoc` for inline HTML previews (avoids cross-origin issues)
2. Communicate via `postMessage` for parent-child interaction
3. Start with maximum restrictions, add permissions incrementally
4. Never use `allow-scripts` + `allow-same-origin` together
5. Consider Shadow DOM as alternative for style isolation
6. Test thoroughly in Safari (stricter iframe handling)

**Warning Signs:**
- No clear isolation strategy documented
- Sandbox attribute has all permissions enabled
- Preview behavior differs between editor and standalone view
- Component click handlers do not work in preview

**Detection:** Click an interactive component in the preview. Does the editor respond? Do styles leak?

**Phase to Address:** Phase 2 - When building the visual builder preview

---

### Pitfall 8: Accessibility is Bolted on After Components are Built

**What goes wrong:** Component library ships with beautiful designs that are completely inaccessible:
- Missing ARIA labels on icons/buttons
- No keyboard navigation
- Color contrast failures
- Screen readers cannot parse the structure
- Focus traps in modals

**Why it happens:** Accessibility treated as a "polish" phase at the end. WCAG compliance is complex, and retrofitting is expensive.

**Consequences:**
- Cannot sell to enterprise/government (legal requirements)
- Lawsuit risk (ADA compliance)
- Excludes 15-20% of users
- Retrofitting costs 10x more than building accessible from start
- Exported code propagates accessibility issues to user projects

**Prevention:**
1. Accessibility requirements in definition of done for every component
2. Automated accessibility testing (axe-core) in CI
3. Include keyboard navigation in component specs
4. Test with screen readers (VoiceOver, NVDA) during development
5. Document accessibility features in component examples
6. Color contrast checker integrated into theme builder

**Warning Signs:**
- "Accessibility audit" scheduled for beta phase
- No keyboard testing during development
- Color palette defined without contrast checking
- No ARIA attributes in component code

**Detection:** Navigate the entire app using only keyboard. Use VoiceOver to read a landing page example.

**Phase to Address:** Phase 1 - Built into component architecture from the start

---

### Pitfall 9: Randomizer Produces Incoherent Designs

**What goes wrong:** The randomizer feature generates combinations that:
- Use clashing colors and typography
- Mix incompatible component styles
- Create visually jarring layouts
- Combine professional header with amateur-looking sections

**Why it happens:** True random selection without design constraints. Each component works individually but combinations violate design principles.

**Consequences:**
- Randomizer becomes a joke, not a useful feature
- Users dismiss the entire product after seeing bad random outputs
- Feature is unused and becomes maintenance burden

**Prevention:**
1. Define component compatibility rules (what can follow what)
2. Randomize within theme constraints, not across themes
3. Use weighted randomization (common patterns more likely)
4. Create curated "random presets" rather than pure randomization
5. Allow users to "lock" components and randomize the rest
6. A/B test random outputs with real users for coherence

**Warning Signs:**
- Randomizer is pure `Math.random()` with no constraints
- No design review of randomized outputs
- Feature added as "cool idea" without use case validation
- Randomizer produces same output twice with different styling

**Detection:** Generate 20 random compositions. How many would you show to a client?

**Phase to Address:** Phase 4 - When implementing randomizer feature

---

### Pitfall 10: Documentation Drifts from Component Reality

**What goes wrong:** Documentation (Storybook/gallery) shows components that:
- Have different props than the actual code
- Display deprecated variations
- Show 40 components when only 23 are used in production
- Miss recently added components

**Why it happens:** Documentation maintained separately from component code. No automated verification of parity.

**Consequences:**
- Developers waste time on non-existent features
- Support tickets about "broken" features that never existed
- Maintenance burden of two diverging systems
- Loss of trust in documentation accuracy

**Prevention:**
1. Generate documentation from component source code
2. Use TypeScript/PropTypes to auto-generate prop tables
3. Automated tests that verify examples actually compile
4. Delete documentation for removed components immediately
5. Link documentation updates to component PR reviews

**Warning Signs:**
- Documentation in separate repository
- Manual prop table maintenance
- Examples with hardcoded values that differ from defaults
- "Documentation TODO" items older than 3 months

**Detection:** Pick 5 random component examples from docs. Do they render correctly with current code?

**Phase to Address:** Phase 2 - Documentation system must be automated from the start

---

## Minor Pitfalls

Annoyances that are fixable but waste time if not prevented.

---

### Pitfall 11: Mobile Preview Does Not Match Real Mobile Behavior

**What goes wrong:** The "mobile preview" in the builder is just a narrow viewport, not actual mobile behavior. Touch events, hover states, and Safari quirks all differ.

**Prevention:**
1. Use real device testing (BrowserStack/Sauce Labs) for critical paths
2. Document that preview is approximate
3. Include touch event handling in components
4. Test on actual iOS Safari (different from Chrome mobile emulation)

**Phase to Address:** Phase 3 - When adding responsive preview

---

### Pitfall 12: Version Conflicts in Exported Code

**What goes wrong:** Exported React code uses React 18 patterns but user has React 17. Vue 3 exports break in Vue 2 projects.

**Prevention:**
1. Allow users to specify target framework version
2. Use lowest-common-denominator patterns by default
3. Document version requirements clearly
4. Test exports against multiple framework versions

**Phase to Address:** Phase 3 - When polishing export feature

---

### Pitfall 13: No Migration Path for Composition Format Changes

**What goes wrong:** Composition schema changes in v2. All v1 saved compositions become unloadable.

**Prevention:**
1. Version the composition schema from day one
2. Write migration functions for each schema change
3. Test migrations with real user data (anonymized)
4. Never delete schema fields, only deprecate

**Phase to Address:** Phase 1 - Schema versioning from the start

---

## Phase-Specific Warnings

| Phase | Primary Pitfall Risk | Critical Prevention |
|-------|---------------------|---------------------|
| Phase 1: Foundation | Schema not designed for export (#1), No theme infrastructure (#4) | Define export requirements before building visual structure |
| Phase 2: Visual Builder | Performance (#5), iframe isolation (#7), Documentation drift (#10) | Profile with 50+ components, establish documentation automation |
| Phase 3: Persistence | Storage eviction (#6), Version conflicts (#12) | Use IndexedDB + persist(), version schemas |
| Phase 4: Advanced Features | Randomizer coherence (#9), Multi-framework drift (#3) | Design constraints for randomization, automated cross-framework testing |

---

## Research Quality Notes

**Sources consulted:**
- [Web Developer Depot on Designer-Developer Handoff](https://webdesignerdepot.com/the-designer-developer-handoff-is-still-broken-why/) - Code export quality issues
- [Zeroheight on Storybook Documentation](https://zeroheight.com/help/guides/should-you-document-your-design-system-in-storybook/) - Documentation maintenance overhead
- [RxDB on IndexedDB Limits](https://rxdb.info/articles/indexeddb-max-storage-limit.html) - Storage eviction risks
- [BrowserStack on Playwright vs Puppeteer](https://www.browserstack.com/guide/playwright-vs-puppeteer) - Screenshot reliability issues
- [web.dev on Theme Switch Component](https://web.dev/articles/building/a-theme-switch-component) - FOUC prevention
- [GitHub Blog on Design System Annotations](https://github.blog/engineering/user-experience/design-system-annotations-part-1-how-accessibility-gets-left-out-of-components/) - Accessibility in component systems
- [Froala on Drag-and-Drop Performance](https://froala.com/blog/general/why-your-drag-and-drop-editor-feels-clunky/) - Editor performance issues
- [Medium on iframe Sandbox Security](https://medium.com/@muyiwamighty/building-a-secure-code-sandbox-what-i-learned-about-iframe-isolation-and-postmessage-a6e1c45966df) - Preview isolation strategies
- [Monterail on Vue Migration Challenges](https://www.monterail.com/blog/vue-development-challenges-state-of-vue) - Multi-framework maintenance

**Confidence assessment:**
- Critical pitfalls: HIGH confidence (multiple sources, well-documented patterns)
- Moderate pitfalls: MEDIUM-HIGH confidence (industry experience, fewer direct sources)
- Minor pitfalls: MEDIUM confidence (extrapolated from related problems)
