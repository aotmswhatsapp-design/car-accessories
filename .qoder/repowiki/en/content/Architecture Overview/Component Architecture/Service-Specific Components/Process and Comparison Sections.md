# Process and Comparison Sections

<cite>
**Referenced Files in This Document**
- [AccessoriesProcess.tsx](file://frontend/components/accessories/AccessoriesProcess.tsx)
- [AccessoriesCompare.tsx](file://frontend/components/accessories/AccessoriesCompare.tsx)
- [AccessoriesFaq.tsx](file://frontend/components/accessories/AccessoriesFaq.tsx)
- [AccessoriesCare.tsx](file://frontend/components/accessories/AccessoriesCare.tsx)
- [AccessoriesFit.tsx](file://frontend/components/accessories/AccessoriesFit.tsx)
- [useReveal.ts](file://frontend/components/useReveal.ts)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Troubleshooting Guide](#troubleshooting-guide)
9. [Conclusion](#conclusion)

## Introduction
This document explains the process, comparison, fit, care, and FAQ sections for the accessories service pages. It focuses on how these sections present structured content, guide users through workflows, compare options, and answer common questions. The goal is to help you add steps, update comparisons, and manage FAQs while keeping consistent styling and user experience across the site.

## Project Structure
The accessories feature is implemented as a set of focused React components under `frontend/components/accessories`. Each section owns its data, layout, animations, and accessibility attributes. A shared scroll-reveal hook powers entrance animations consistently across sections.

```mermaid
graph TB
subgraph "Accessories Feature"
P["AccessoriesProcess.tsx"]
C["AccessoriesCompare.tsx"]
F["AccessoriesFaq.tsx"]
K["AccessoriesCare.tsx"]
T["AccessoriesFit.tsx"]
R["useReveal.ts"]
end
P --> R
C --> R
F --> R
K --> R
T --> R
```

**Diagram sources**
- [AccessoriesProcess.tsx:1-160](file://frontend/components/accessories/AccessoriesProcess.tsx#L1-L160)
- [AccessoriesCompare.tsx:1-267](file://frontend/components/accessories/AccessoriesCompare.tsx#L1-L267)
- [AccessoriesFaq.tsx:1-205](file://frontend/components/accessories/AccessoriesFaq.tsx#L1-L205)
- [AccessoriesCare.tsx:1-164](file://frontend/components/accessories/AccessoriesCare.tsx#L1-L164)
- [AccessoriesFit.tsx:1-135](file://frontend/components/accessories/AccessoriesFit.tsx#L1-L135)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

**Section sources**
- [AccessoriesProcess.tsx:1-160](file://frontend/components/accessories/AccessoriesProcess.tsx#L1-L160)
- [AccessoriesCompare.tsx:1-267](file://frontend/components/accessories/AccessoriesCompare.tsx#L1-L267)
- [AccessoriesFaq.tsx:1-205](file://frontend/components/accessories/AccessoriesFaq.tsx#L1-L205)
- [AccessoriesCare.tsx:1-164](file://frontend/components/accessories/AccessoriesCare.tsx#L1-L164)
- [AccessoriesFit.tsx:1-135](file://frontend/components/accessories/AccessoriesFit.tsx#L1-L135)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

## Core Components
- Process: A six-stage timeline that shows how accessories are selected, checked, installed, tested, and handed over.
- Compare: A two-column “Buy online vs fitted here” comparison with checklists and a decision note.
- Fit: Five use-case tiles showing which customers benefit from accessories.
- Care: Five maintenance habits that keep accessories working safely.
- FAQ: An accessible single-open accordion with animated panel height transitions.

All components share:
- Dark theme styling with accent colors.
- Scroll-triggered entrance animations via `useReveal`.
- Responsive grid layouts.
- Accessible markup for interactive elements.

**Section sources**
- [AccessoriesProcess.tsx:1-160](file://frontend/components/accessories/AccessoriesProcess.tsx#L1-L160)
- [AccessoriesCompare.tsx:1-267](file://frontend/components/accessories/AccessoriesCompare.tsx#L1-L267)
- [AccessoriesFit.tsx:1-135](file://frontend/components/accessories/AccessoriesFit.tsx#L1-L135)
- [AccessoriesCare.tsx:1-164](file://frontend/components/accessories/AccessoriesCare.tsx#L1-L164)
- [AccessoriesFaq.tsx:1-205](file://frontend/components/accessories/AccessoriesFaq.tsx#L1-L205)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

## Architecture Overview
Each section is self-contained. Data arrays define content; JSX renders responsive grids or lists; `useReveal` controls reveal state; CSS classes handle hover, focus, and animation states.

```mermaid
classDiagram
class AccessoriesProcess {
+steps : array
+render()
}
class AccessoriesCompare {
+online : array
+fitted : array
+render()
}
class AccessoriesFaq {
+faqs : array
+open : number|null
+toggle(index)
+render()
}
class AccessoriesCare {
+care : array
+render()
}
class AccessoriesFit {
+fits : array
+render()
}
class useReveal {
+ref
+reveal : boolean
}
AccessoriesProcess --> useReveal : "uses"
AccessoriesCompare --> useReveal : "uses"
AccessoriesFaq --> useReveal : "uses"
AccessoriesCare --> useReveal : "uses"
AccessoriesFit --> useReveal : "uses"
```

**Diagram sources**
- [AccessoriesProcess.tsx:1-160](file://frontend/components/accessories/AccessoriesProcess.tsx#L1-L160)
- [AccessoriesCompare.tsx:1-267](file://frontend/components/accessories/AccessoriesCompare.tsx#L1-L267)
- [AccessoriesFaq.tsx:1-205](file://frontend/components/accessories/AccessoriesFaq.tsx#L1-L205)
- [AccessoriesCare.tsx:1-164](file://frontend/components/accessories/AccessoriesCare.tsx#L1-L164)
- [AccessoriesFit.tsx:1-135](file://frontend/components/accessories/AccessoriesFit.tsx#L1-L135)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

## Detailed Component Analysis

### Process Section
The process section presents a numbered timeline with a connecting line and staggered entrance animations. Each step includes an index, title, and short description.

Key behaviors:
- Steps are defined in a local array.
- Entrance animations are controlled by `useReveal`.
- A decorative connector line grows once via CSS.
- Footer rail links to an enquiry anchor.

```mermaid
flowchart TD
Start(["Render AccessoriesProcess"]) --> Header["Render header and intro text"]
Header --> Timeline["Render ordered list of steps"]
Timeline --> StepLoop{"For each step"}
StepLoop --> |Yes| RevealStep["Apply reveal class and delay"]
RevealStep --> RenderStep["Render index, title, copy"]
RenderStep --> StepLoop
StepLoop --> |No| Footer["Render footer rail and link"]
Footer --> End(["Complete"])
```

**Diagram sources**
- [AccessoriesProcess.tsx:1-160](file://frontend/components/accessories/AccessoriesProcess.tsx#L1-L160)

How to add a new process step:
- Add a new object to the `steps` array with `index`, `title`, and `copy`.
- Keep the index string format consistent (for example, `"07"`).
- No other changes are required; the loop renders it automatically.

**Section sources**
- [AccessoriesProcess.tsx:5-36](file://frontend/components/accessories/AccessoriesProcess.tsx#L5-L36)
- [AccessoriesProcess.tsx:107-133](file://frontend/components/accessories/AccessoriesProcess.tsx#L107-L133)

### Comparison Section
The comparison section contrasts “Order It Yourself” with “Fitted at Hunterz”. Each column has a checklist and a summary line. A VS medallion sits between columns on desktop.

Key behaviors:
- Two arrays hold the checklist items for each option.
- Visual indicators differentiate the columns.
- A decision note guides users toward the right choice.
- Entrance animations are staggered per item.

```mermaid
sequenceDiagram
participant User as "User"
participant Section as "AccessoriesCompare"
participant Columns as "Two Columns"
participant Checklist as "Checklist Items"
User->>Section : Scroll into view
Section->>Section : useReveal sets revealed state
Section->>Columns : Render left and right cards
Columns->>Checklist : Map online items
Columns->>Checklist : Map fitted items
User->>Section : Hover card
Section-->>User : Highlight border and glow
```

**Diagram sources**
- [AccessoriesCompare.tsx:1-267](file://frontend/components/accessories/AccessoriesCompare.tsx#L1-L267)

How to update comparison data:
- Edit the `online` and `fitted` arrays to change bullet points.
- Keep the same structure so the mapping remains stable.
- Update the decision note if the recommendation changes.

**Section sources**
- [AccessoriesCompare.tsx:6-20](file://frontend/components/accessories/AccessoriesCompare.tsx#L6-L20)
- [AccessoriesCompare.tsx:108-239](file://frontend/components/accessories/AccessoriesCompare.tsx#L108-L239)
- [AccessoriesCompare.tsx:241-262](file://frontend/components/accessories/AccessoriesCompare.tsx#L241-L262)

### Fit Section
The fit section shows five use-case tiles describing who benefits from accessories.

Key behaviors:
- Tiles are rendered from a local array.
- Each tile has an index, title, and short description.
- Hover effects highlight borders and accents.

```mermaid
flowchart TD
Start(["Render AccessoriesFit"]) --> Header["Render centered header and intro"]
Header --> Grid["Render responsive grid of tiles"]
Grid --> TileLoop{"For each fit"}
TileLoop --> |Yes| RevealTile["Apply reveal class and delay"]
RevealTile --> RenderTile["Render index, title, copy, underline"]
RenderTile --> TileLoop
TileLoop --> |No| End(["Complete"])
```

**Diagram sources**
- [AccessoriesFit.tsx:1-135](file://frontend/components/accessories/AccessoriesFit.tsx#L1-L135)

How to add a new fit category:
- Add a new object to the `fits` array with `index`, `title`, and `copy`.
- Ensure the index string follows the existing pattern.

**Section sources**
- [AccessoriesFit.tsx:5-31](file://frontend/components/accessories/AccessoriesFit.tsx#L5-L31)
- [AccessoriesFit.tsx:90-130](file://frontend/components/accessories/AccessoriesFit.tsx#L90-L130)

### Care Section
The care section lists five maintenance habits with numbered rows and subtle hover lines.

Key behaviors:
- Rows are mapped from a local array.
- Each row has an index, title, and explanation.
- Hover reveals a gradient underline and color transitions.

```mermaid
flowchart TD
Start(["Render AccessoriesCare"]) --> Header["Render header and intro"]
Header --> List["Render ordered list of care rows"]
List --> RowLoop{"For each care item"}
RowLoop --> |Yes| RevealRow["Apply reveal class and delay"]
RevealRow --> RenderRow["Render index, title, copy, hover line"]
RenderRow --> RowLoop
RowLoop --> |No| End(["Complete"])
```

**Diagram sources**
- [AccessoriesCare.tsx:1-164](file://frontend/components/accessories/AccessoriesCare.tsx#L1-L164)

How to add a new care habit:
- Add a new object to the `care` array with `index`, `title`, and `copy`.
- Keep the index string format consistent.

**Section sources**
- [AccessoriesCare.tsx:5-31](file://frontend/components/accessories/AccessoriesCare.tsx#L5-L31)
- [AccessoriesCare.tsx:111-157](file://frontend/components/accessories/AccessoriesCare.tsx#L111-L157)

### FAQ Section
The FAQ section uses a single-open accordion. Clicking a question expands its answer and collapses any previously open panel. Panel height animates using CSS grid row transitions.

Key behaviors:
- State holds the currently open index.
- Buttons expose `aria-expanded` and `aria-controls`.
- Panels use `grid-template-rows` transition for smooth height animation.
- Entrance animations are staggered per item.

```mermaid
sequenceDiagram
participant User as "User"
participant Accordion as "AccessoriesFaq"
participant Panel as "Panel N"
User->>Accordion : Click question N
Accordion->>Accordion : setOpen(isOpen ? null : N)
Accordion->>Panel : Toggle grid-rows[1fr] or [0fr]
Panel-->>User : Show/hide answer with animation
```

**Diagram sources**
- [AccessoriesFaq.tsx:1-205](file://frontend/components/accessories/AccessoriesFaq.tsx#L1-L205)

How to add or edit a FAQ:
- Add or edit objects in the `faqs` array with `question` and `answer`.
- The component maps over the array and generates buttons and panels automatically.
- Keep answers concise and scannable for better UX.

**Section sources**
- [AccessoriesFaq.tsx:6-47](file://frontend/components/accessories/AccessoriesFaq.tsx#L6-L47)
- [AccessoriesFaq.tsx:136-199](file://frontend/components/accessories/AccessoriesFaq.tsx#L136-L199)

## Dependency Analysis
All sections depend on `useReveal` for scroll-triggered entrance animations. The hook returns a ref and a boolean indicating whether reveal should be applied. If IntersectionObserver is unavailable or reduced motion is preferred, the hook immediately reveals content without animation.

```mermaid
graph LR
A["AccessoriesProcess.tsx"] --> U["useReveal.ts"]
B["AccessoriesCompare.tsx"] --> U
C["AccessoriesFaq.tsx"] --> U
D["AccessoriesCare.tsx"] --> U
E["AccessoriesFit.tsx"] --> U
```

**Diagram sources**
- [AccessoriesProcess.tsx:1-160](file://frontend/components/accessories/AccessoriesProcess.tsx#L1-L160)
- [AccessoriesCompare.tsx:1-267](file://frontend/components/accessories/AccessoriesCompare.tsx#L1-L267)
- [AccessoriesFaq.tsx:1-205](file://frontend/components/accessories/AccessoriesFaq.tsx#L1-L205)
- [AccessoriesCare.tsx:1-164](file://frontend/components/accessories/AccessoriesCare.tsx#L1-L164)
- [AccessoriesFit.tsx:1-135](file://frontend/components/accessories/AccessoriesFit.tsx#L1-L135)
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

**Section sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)

## Performance Considerations
- Animations are primarily CSS-driven; JavaScript only toggles classes and state.
- Staggered delays prevent heavy simultaneous reflows.
- The reveal hook disconnects the observer after first intersection to avoid unnecessary work.
- Reduced motion is respected automatically.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Content not revealing:
  - Confirm the section has a ref passed to `useReveal`.
  - Check that the parent container allows scrolling and is visible.
- Animation flicker on load:
  - Ensure `prefers-reduced-motion` is handled by the hook.
  - Verify CSS animations are defined in your stylesheet.
- Accordion not collapsing:
  - Ensure only one index is stored in state.
  - Confirm `aria-expanded` and `aria-controls` match the button and panel IDs.
- Layout shifts on mobile:
  - Verify responsive grid breakpoints and padding values.
  - Avoid fixed widths; use relative units and max-width constraints.

**Section sources**
- [useReveal.ts:1-52](file://frontend/components/useReveal.ts#L1-L52)
- [AccessoriesFaq.tsx:136-199](file://frontend/components/accessories/AccessoriesFaq.tsx#L136-L199)

## Conclusion
These sections provide a consistent, accessible, and performant way to present processes, comparisons, fit scenarios, care instructions, and FAQs. By editing the local data arrays, you can extend or update content without changing rendering logic. Shared patterns ensure uniform styling, animations, and interaction behavior across the accessories feature.

[No sources needed since this section summarizes without analyzing specific files]