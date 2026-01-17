# Architecture Patterns

**Domain:** UI Component Gallery with Visual Builder
**Researched:** 2026-01-17
**Confidence:** HIGH (verified with multiple authoritative sources)

## Executive Summary

A landing page gallery with visual builder follows a proven multi-layer architecture used by tools like Puck, GrapesJS, and Builder.io. The system separates into: **Gallery Layer** (browsing/discovery), **Canvas Layer** (visual editing in isolation), **Component Registry** (available building blocks), **Persistence Layer** (saving compositions), and **Export Layer** (code generation). The canvas uses iframe isolation to prevent style conflicts between the React shell and framework-agnostic examples.

---

## System Architecture Overview

```
                    +---------------------------+
                    |      React Shell App      |
                    |  (Tailwind, Navigation)   |
                    +---------------------------+
                              |
         +--------------------+--------------------+
         |                    |                    |
         v                    v                    v
+----------------+  +------------------+  +------------------+
|  Gallery View  |  |  Builder View    |  |  Theme System    |
| (Browse/Search)|  | (Visual Editor)  |  | (Tokens/Switch)  |
+----------------+  +------------------+  +------------------+
         |                    |                    |
         v                    v                    |
+----------------+  +------------------+           |
| Screenshot     |  | Canvas (iframe)  |<----------+
| Service        |  | (Style Isolated) |
+----------------+  +------------------+
                              |
                    +---------+---------+
                    |                   |
                    v                   v
          +------------------+  +------------------+
          | Component        |  | Persistence      |
          | Registry         |  | Layer            |
          +------------------+  +------------------+
                    |                   |
                    v                   v
          +------------------+  +------------------+
          | Code Export      |  | Storage          |
          | Generator        |  | (IndexedDB/API)  |
          +------------------+  +------------------+
```

---

## Core Components

### 1. React Shell Application

**Responsibility:** Application chrome, routing, global state, navigation

**Technology:** React + Tailwind CSS

**What it does:**
- Provides consistent navigation and layout
- Manages application-level state (current view, selected composition)
- Handles routing between gallery, builder, and preview modes
- Does NOT render example content directly (delegates to canvas)

**Key boundaries:**
- Shell styles isolated from example content
- Shell state separate from builder canvas state
- Shell components do NOT appear in component registry

### 2. Gallery View

**Responsibility:** Browse, search, filter landing page examples

**What it does:**
- Displays grid/list of available examples with thumbnails
- Filters by category, framework, component types
- Shows metadata (framework, component count, theme)
- Links to preview or builder mode

**Data flow:**
- Reads from example manifest (JSON/static)
- Consumes screenshots from Screenshot Service
- Click navigates to Builder View with example loaded

**Key boundaries:**
- Read-only view of examples
- No editing capability
- No direct component rendering (uses pre-generated screenshots)

### 3. Builder View (Visual Editor)

**Responsibility:** Drag-and-drop page composition

**Architectural pattern:** Follows [Puck](https://puckeditor.com/) and [GrapesJS](https://grapesjs.com/) patterns

**Sub-components:**

```
+--------------------------------------------------------------------+
|                          Builder View                               |
+--------------------------------------------------------------------+
|  +---------------+  +----------------------------+  +------------+ |
|  |  Component    |  |        Canvas              |  |  Property  | |
|  |  Palette      |  |       (iframe)             |  |  Panel     | |
|  |               |  |                            |  |            | |
|  | [Drag Items]  |  |  +----------------------+  |  | [Fields]   | |
|  |               |  |  |  Rendered Page       |  |  |            | |
|  | - Hero        |  |  |  (Isolated Styles)   |  |  | - Props    | |
|  | - Features    |  |  |                      |  |  | - Theme    | |
|  | - Pricing     |  |  +----------------------+  |  | - Layout   | |
|  | - Footer      |  |                            |  |            | |
|  +---------------+  +----------------------------+  +------------+ |
+--------------------------------------------------------------------+
```

**What it does:**
- Left sidebar: Component palette (draggable blocks)
- Center: Live canvas rendering the page
- Right sidebar: Property editor for selected component
- Toolbar: Actions (save, export, preview, theme switch)

**Key boundaries:**
- Canvas is isolated via iframe (style sandboxing)
- Component palette reads from Component Registry
- Property panel communicates with canvas via postMessage
- Builder state (composition JSON) separate from rendered output

### 4. Canvas (Iframe Sandbox)

**Responsibility:** Render composed page in style isolation

**Why iframe?**
- Shell uses Tailwind; examples may use different CSS
- Prevents style bleed between editor chrome and content
- Enables different framework rendering inside canvas
- Matches pattern used by Storybook, GrapesJS, Builder.io

**Architecture pattern:** [React Portal into iframe](https://dev.to/graftini/rendering-in-an-iframe-in-a-react-app-2boa) or srcdoc injection

**Communication:**
```
Parent (Builder)                    Iframe (Canvas)
     |                                    |
     | -- postMessage(selectComponent) -> |
     |                                    |
     | <- postMessage(componentClicked) --|
     |                                    |
     | -- postMessage(updateProps) -----> |
     |                                    |
     | <- postMessage(stateChanged) ------|
```

**Security considerations:**
- Use sandbox attribute: `allow-scripts allow-same-origin`
- Never combine `allow-scripts` with `allow-same-origin` for untrusted content
- For trusted components (your own), this is acceptable

**Key boundaries:**
- Canvas owns rendering
- Parent owns component selection state
- Theme tokens passed as CSS variables
- No direct DOM manipulation across boundary

### 5. Component Registry

**Responsibility:** Central catalog of available components

**Pattern:** Based on [Builder.io component registration](https://www.builder.io/c/docs/custom-components-setup) and [Puck config](https://puckeditor.com/docs)

**Structure:**
```typescript
interface ComponentRegistryEntry {
  // Identity
  id: string;
  name: string;
  category: 'hero' | 'features' | 'pricing' | 'testimonials' | 'footer';

  // Rendering
  component: React.ComponentType<any>;  // or path for lazy loading
  defaultProps: Record<string, any>;

  // Editor
  fields: FieldDefinition[];  // Props editor schema

  // Export
  importPath: string;  // Where code lives for export
  framework: 'react' | 'vue' | 'html';  // For multi-framework support

  // Metadata
  thumbnail?: string;
  description?: string;
}
```

**What it does:**
- Provides component list for palette
- Defines editable fields (props schema) for property panel
- Contains import paths for code export
- Supports lazy loading for large registries

**Key boundaries:**
- Registry is configuration, not components themselves
- Components loaded dynamically based on registry
- Export generator reads registry for import statements

### 6. Theme System

**Responsibility:** Switchable design tokens (colors, typography, spacing)

**Architecture pattern:** CSS Variables (not runtime CSS-in-JS)

**Why CSS Variables?**
- React 18/RSC compatibility
- No runtime overhead
- Easy theme switching without re-render
- Cross-framework compatible (works in iframe canvas)

**Token hierarchy:**
```css
/* Global primitives */
--color-blue-600: #0052CC;
--font-size-lg: 1.125rem;

/* Semantic tokens */
--color-primary: var(--color-blue-600);
--color-background: var(--color-white);

/* Component tokens */
--button-bg: var(--color-primary);
--card-radius: var(--radius-md);
```

**Theme switching:**
```typescript
// Themes defined as token overrides
const themes = {
  default: {
    '--color-primary': '#0052CC',
    '--color-background': '#ffffff',
  },
  dark: {
    '--color-primary': '#4C9AFF',
    '--color-background': '#1a1a2e',
  },
  warm: {
    '--color-primary': '#E85D04',
    '--color-background': '#FFF8F0',
  }
};

// Apply by setting CSS variables on root
document.documentElement.style.setProperty('--color-primary', themes.dark['--color-primary']);
```

**Key boundaries:**
- Theme tokens injected into canvas iframe
- Shell can have separate theme from canvas content
- Typography tokens include font-family, weights, sizes
- Spacing tokens for consistent layout

### 7. Persistence Layer

**Responsibility:** Save and load compositions

**Data model (composition JSON):**
```typescript
interface Composition {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;

  // Page structure
  root: {
    props: Record<string, any>;  // Root-level props (meta, title)
    children: ComponentInstance[];
  };

  // Theme selection
  theme: string;  // Theme ID from theme system

  // Metadata
  thumbnail?: string;  // Auto-generated screenshot
}

interface ComponentInstance {
  id: string;
  type: string;  // References ComponentRegistry entry
  props: Record<string, any>;
  children?: ComponentInstance[];  // For nested components
}
```

**Storage options:**

| Option | Capacity | Use Case | Recommendation |
|--------|----------|----------|----------------|
| localStorage | 5-10MB | Prototyping, simple apps | Start here for MVP |
| IndexedDB | 2GB+ | Production, offline support | Upgrade path |
| Backend API | Unlimited | Multi-user, collaboration | Full featured |

**Recommended approach:**
1. Abstract storage behind interface
2. Start with localStorage for MVP
3. Upgrade to IndexedDB or API without changing business logic

**Key boundaries:**
- Persistence layer is async (returns Promises)
- Composition JSON is the single source of truth
- Canvas renders from composition JSON
- Export generates from composition JSON

### 8. Screenshot Service

**Responsibility:** Generate thumbnails for gallery view

**Architecture pattern:** Headless browser service

**Technology:** Playwright (preferred) or Puppeteer

**Why Playwright?**
- Cross-browser support (Chrome, Firefox, Safari)
- Multi-language support
- Microsoft backing, active development
- Better API for modern use cases

**Service architecture:**
```
+------------------+      +-------------------+      +------------------+
|  Trigger         | ---> |  Screenshot       | ---> |  Storage         |
|  (Save/Publish)  |      |  Service          |      |  (S3/Local)      |
+------------------+      +-------------------+      +------------------+
                                  |
                                  v
                          +------------------+
                          |  Headless        |
                          |  Browser         |
                          +------------------+
```

**Options:**

1. **Client-side trigger, server-side capture:**
   - Save composition -> API call -> Playwright service -> Screenshot stored
   - Best for: Production systems

2. **On-demand capture:**
   - Screenshot generated when gallery requests it
   - Cache with composition hash
   - Best for: Initial MVP

3. **Build-time capture:**
   - Static examples screenshotted at build
   - Best for: Static galleries

**Key boundaries:**
- Screenshot service is async/background
- Does not block save operation
- Returns URL/path, not image data
- Thumbnails sized appropriately (not full-resolution)

### 9. Code Export Generator

**Responsibility:** Convert composition JSON to usable code

**Architecture pattern:** Template-based generation with AST awareness

**Export formats:**
```typescript
interface ExportOptions {
  framework: 'react' | 'vue' | 'html';
  styling: 'tailwind' | 'css' | 'inline';
  includeTheme: boolean;
  typescript: boolean;
}
```

**Generation flow:**
```
Composition JSON
       |
       v
+------------------+
|  Traverse Tree   |
|  (Component IDs) |
+------------------+
       |
       v
+------------------+
|  Lookup Registry |
|  (Import Paths)  |
+------------------+
       |
       v
+------------------+
|  Generate Code   |
|  (Templates/AST) |
+------------------+
       |
       v
+------------------+
|  Format Output   |
|  (Prettier)      |
+------------------+
       |
       v
   Code Files
```

**Export approach:**

1. **Simple template interpolation:**
   - Good for basic cases
   - Harder to maintain complex output

2. **AST-based generation:**
   - Use libraries like [react-ast](https://github.com/clayrisser/react-ast)
   - Better for complex code structures
   - More maintainable

**Key boundaries:**
- Export reads composition JSON + Component Registry
- Does not execute components (just generates source)
- Output is self-contained (no builder dependencies)
- Includes necessary imports based on used components

---

## Data Flow Diagrams

### Viewing Gallery

```
User -> Gallery View -> Example Manifest -> Display Grid
                                |
                                v
                        Screenshot Service -> Cached Thumbnails
```

### Building a Page

```
User -> Drag Component -> Builder State Update -> Canvas Render
              |
              v
        Component Palette <-- Component Registry
```

### Saving a Composition

```
User -> Save Button -> Composition JSON -> Persistence Layer
                              |
                              v
                       Screenshot Service -> Update Thumbnail
```

### Exporting Code

```
User -> Export Button -> Composition JSON -> Code Generator
                                                   |
                               Component Registry -+
                                                   |
                                                   v
                                           Generated Code
```

---

## Multi-Framework Component Strategy

Since examples can be "various frameworks," consider:

### Option A: Web Components (Recommended for Diversity)

```
+------------------+     +------------------+     +------------------+
|  React Component |     |  Vue Component   |     |  HTML/Vanilla    |
+------------------+     +------------------+     +------------------+
         |                       |                       |
         v                       v                       v
+--------------------------------------------------------------+
|                    Web Components Wrapper                      |
|                    (Lit, Stencil, or Custom)                   |
+--------------------------------------------------------------+
                              |
                              v
                    +------------------+
                    |  Canvas Iframe   |
                    +------------------+
```

- Use [Lit](https://lit.dev/) or [Stencil](https://stenciljs.com/) to wrap components
- Web components work in any framework
- 5KB overhead (Lit), 0KB native

### Option B: Framework-Specific Canvases

```
React Shell
     |
     +-- React Canvas (for React examples)
     |
     +-- Vue Canvas (for Vue examples)
     |
     +-- HTML Canvas (for vanilla examples)
```

- More complex to maintain
- Better fidelity to original framework
- Appropriate if framework-specific features matter

### Option C: React-Only with Export Translation

- Build everything in React
- Export translates to other frameworks
- Simpler at runtime, more complex at export

**Recommendation:** Start with Option C (React-only) for MVP, add Option B later if multi-framework viewing is needed.

---

## Suggested Build Order

Based on dependencies, build in this order:

### Phase 1: Foundation
1. **Component Registry** - Other systems depend on this
2. **Theme System (CSS Variables)** - Needed for consistent rendering
3. **React Shell** - Application chrome

### Phase 2: Gallery (Read-Only)
4. **Example Manifest** - Static JSON of examples
5. **Gallery View** - Browse and filter
6. **Screenshot Service (Basic)** - Static screenshots for initial examples

### Phase 3: Builder Core
7. **Canvas (Iframe)** - Rendering layer with isolation
8. **Composition Data Model** - JSON structure for pages
9. **Component Palette** - Drag source
10. **Drag-and-Drop System** - Connect palette to canvas

### Phase 4: Editing
11. **Property Panel** - Edit selected component props
12. **Persistence Layer (localStorage)** - Save compositions
13. **Theme Switcher UI** - Toggle themes in builder

### Phase 5: Export & Polish
14. **Code Export Generator** - Generate downloadable code
15. **Screenshot Service (Auto)** - Auto-generate on save
16. **Persistence Upgrade** - IndexedDB or API backend

---

## Patterns to Follow

### Pattern 1: Command Pattern for Editor Actions

Encapsulate all editor operations as commands for undo/redo support.

```typescript
interface EditorCommand {
  execute(): void;
  undo(): void;
}

class AddComponentCommand implements EditorCommand {
  constructor(
    private composition: Composition,
    private component: ComponentInstance,
    private position: number
  ) {}

  execute() {
    this.composition.root.children.splice(this.position, 0, this.component);
  }

  undo() {
    this.composition.root.children.splice(this.position, 1);
  }
}
```

### Pattern 2: Controlled Canvas Communication

Never directly manipulate canvas DOM. Use message passing.

```typescript
// Parent (Builder)
const updateComponent = (id: string, props: any) => {
  canvasRef.current?.contentWindow?.postMessage({
    type: 'UPDATE_COMPONENT',
    payload: { id, props }
  }, '*');
};

// Canvas (inside iframe)
window.addEventListener('message', (event) => {
  if (event.data.type === 'UPDATE_COMPONENT') {
    // Update component props
    updateLocalState(event.data.payload);
  }
});
```

### Pattern 3: Lazy Component Loading

Load components on demand to keep initial bundle small.

```typescript
const registry: ComponentRegistry = {
  hero: {
    component: lazy(() => import('./components/Hero')),
    // ...
  },
  features: {
    component: lazy(() => import('./components/Features')),
    // ...
  }
};
```

---

## Anti-Patterns to Avoid

### Anti-Pattern 1: Direct DOM Manipulation Across Iframe Boundary

**Why bad:** Breaks isolation, causes security issues, unreliable
**Instead:** Use postMessage API exclusively

### Anti-Pattern 2: Runtime CSS-in-JS for Theming

**Why bad:** Performance overhead, RSC incompatibility, large bundles
**Instead:** Use CSS variables with class/attribute switching

### Anti-Pattern 3: Storing Component Instances in Persistence

**Why bad:** Components change between versions, breaks serialization
**Instead:** Store component type + props, reconstitute at render time

### Anti-Pattern 4: Monolithic Builder Component

**Why bad:** Unmaintainable, hard to test, difficult to extend
**Instead:** Separate canvas, palette, property panel, toolbar as distinct components

---

## Scalability Considerations

| Concern | 10 Examples | 100 Examples | 1000+ Examples |
|---------|-------------|--------------|----------------|
| Gallery Load | Inline all | Paginate | Virtual scroll + API |
| Screenshot Storage | Local/Git | S3/CDN | CDN + lazy generation |
| Component Registry | Static import | Lazy loading | Dynamic registry API |
| Composition Storage | localStorage | IndexedDB | Backend database |
| Search/Filter | Client-side | Client-side | Server-side search |

---

## Sources

**Visual Builder Architecture:**
- [Puck - Visual Editor for React](https://puckeditor.com/) - MIT-licensed React page builder
- [GrapesJS Documentation](https://grapesjs.com/docs/) - Open-source web builder framework
- [Builder.io Custom Components](https://www.builder.io/c/docs/custom-components-setup) - Component registration patterns

**Iframe Isolation:**
- [Building Secure Code Sandboxes](https://medium.com/@muyiwamighty/building-a-secure-code-sandbox-what-i-learned-about-iframe-isolation-and-postmessage-a6e1c45966df)
- [React Iframe Best Practices](https://blog.logrocket.com/best-practices-react-iframes/)
- [Rendering in Iframe with React](https://dev.to/graftini/rendering-in-an-iframe-in-a-react-app-2boa)

**Theming Architecture:**
- [Design Tokens and CSS Variables](https://penpot.app/blog/the-developers-guide-to-design-tokens-and-css-variables/)
- [Modern Design Systems for React 2025](https://inwald.com/2025/11/modern-design-systems-for-react-in-2025-a-pragmatic-comparison/)
- [Tailwind CSS 4 @theme](https://medium.com/@sureshdotariya/tailwind-css-4-theme-the-future-of-design-tokens-at-2025-guide-48305a26af06)

**Screenshot Generation:**
- [Playwright Screenshots](https://screenshotone.com/blog/how-to-render-screenshots-with-playwright/)
- [Browserless](https://www.browserless.io/) - Managed browser automation

**Multi-Framework Components:**
- [Lit](https://lit.dev/) - Web components library
- [Stencil](https://stenciljs.com/) - Web component compiler
- [Web Components vs Framework Components](https://www.smashingmagazine.com/2025/03/web-components-vs-framework-components/)

**Storybook (Reference Architecture):**
- [Storybook On-Demand Architecture](https://storybook.js.org/blog/storybook-on-demand-architecture/)
- [Storybook Frameworks](https://storybook.js.org/docs/api/new-frameworks)
