# Phase 4: Code Export - Context

**Gathered:** 2026-01-17
**Status:** Ready for planning

<domain>
## Phase Boundary

Export production-ready code for any component or full page composition. Users can copy individual section code or download entire pages. This phase covers the export UI and code generation — framework conversion (React→Vue) is out of scope.

</domain>

<decisions>
## Implementation Decisions

### Copy interaction
- Button changes to checkmark on copy (no toast notification)
- Checkmark persists for 2 seconds before reverting to copy icon
- Copy button always visible in component corner (not hover-only)
- "Copy All" / "Copy Page" button in toolbar for bulk copy

### Code output format
- Include import statements (full self-contained code)
- Educational comments explaining what each section does
- Code is prettified/formatted with consistent indentation
- Tailwind classes: Claude's discretion (semantic tokens preferred for theme-awareness)

### Download behavior
- Single .tsx file for full page downloads (not zip)
- Include theme CSS/tokens in downloads (self-contained)
- Both copy and download buttons available
- File naming: Claude's discretion (sensible convention based on content)

### Export scope
- Export available in preview pages only (example preview + composed preview)
- Randomized compositions export identically to examples
- Exported code uses currently active theme
- ThemeSwitcher inclusion: Claude's discretion (likely content sections only)

### Claude's Discretion
- Tailwind class format in exports (inline vs semantic tokens)
- File naming convention for downloads
- Whether to include ThemeSwitcher in exports
- Exact button styling and positioning
- Code formatting details (indentation, line breaks)

</decisions>

<specifics>
## Specific Ideas

- Copy feedback should be quick and unobtrusive (2 second checkmark)
- Educational focus: comments help users understand the code they're copying
- Self-contained exports: users should be able to paste and it works

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 04-code-export*
*Context gathered: 2026-01-17*
