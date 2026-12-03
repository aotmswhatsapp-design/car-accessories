# Hero Component

<cite>
**Referenced Files in This Document**
- [Herosection.tsx](file://frontend/components/Herosection.tsx)
- [Herosection.module.css](file://frontend/components/Herosection.module.css)
- [globals.css](file://frontend/app/globals.css)
</cite>

## Update Summary
**Changes Made**
- Completely replaced Hero.tsx component with new Herosection.tsx featuring animated dial-based navigation
- Updated all references from Hero.tsx to Herosection.tsx throughout documentation
- Added documentation for five feature categories with automatic rotation and pause-on-focus accessibility
- Documented new parallax effects, responsive geometry calculations, and dial-based navigation system
- Updated architecture diagrams and component structure to reflect new implementation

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
10. [Appendices](#appendices)

## Introduction
The Hero component is the main landing section for the application, now implemented as Herosection.tsx. It features an innovative animated dial-based navigation system with five feature categories, automatic rotation with pause-on-focus accessibility, sophisticated parallax effects, and responsive geometry calculations. The component creates an immersive showroom experience with dynamic car imagery, alloy wheel rotation, and interactive service selection.

Key capabilities:
- Animated dial-based navigation with five distinct feature categories
- Automatic rotation with intelligent pause-on-focus accessibility
- Sophisticated parallax effects driven by mouse movement
- Responsive geometry calculations for optimal dial positioning
- Dynamic car imagery switching between different product categories
- Integrated search functionality with real-time filtering
- Profile management and navigation drawer integration

## Project Structure
The Herosection component lives under the shared components directory and uses CSS modules for styling with global animations defined in globals.css.

```mermaid
graph TB
subgraph "Frontend"
A["components/Herosection.tsx"]
B["components/Herosection.module.css"]
C["app/globals.css"]
D["Images/car.png"]
E["Images/Chip.png"]
F["Images/Engine.png"]
G["Images/Gear.png"]
end
A --> B
A --> C
A --> D
A --> E
A --> F
A --> G
```

**Diagram sources**
- [Herosection.tsx:1-1120](file://frontend/components/Herosection.tsx#L1-L1120)
- [Herosection.module.css:1-1650](file://frontend/components/Herosection.module.css#L1-L1650)
- [globals.css:1-418](file://frontend/app/globals.css#L1-L418)

**Section sources**
- [Herosection.tsx:1-1120](file://frontend/components/Herosection.tsx#L1-L1120)
- [Herosection.module.css:1-1650](file://frontend/components/Herosection.module.css#L1-L1650)
- [globals.css:1-418](file://frontend/app/globals.css#L1-L418)

## Core Components
This section summarizes the primary building blocks inside the Herosection component.

- **Dial Navigation System**: Interactive circular navigation with five segments positioned along an elliptical curve, each representing a different service category
- **Feature Categories**: Five distinct categories (Custom Body Kits, Alloy Wheels & Stance, Premium Car Accessories, Performance & Exhaust, Ambient & Audio Tech) with unique imagery and descriptions
- **Dynamic Imagery System**: Switchable car images, alloy wheels, tools emblem, engine cut-out, and control chip board based on active category
- **Parallax Effects**: Mouse-driven parallax with subtle movement of background elements and spotlight effects
- **Auto-Rotation System**: Automatic cycling through features with intelligent pause behavior when user focuses or tabs into the component
- **Search Overlay**: Full-screen search modal with real-time filtering across titles, subtitles, and keywords
- **Profile Management**: User account dropdown with sign-out functionality and admin dashboard access
- **Navigation Drawer**: Slide-out menu with service links and contact information

**Section sources**
- [Herosection.tsx:25-195](file://frontend/components/Herosection.tsx#L25-L195)
- [Herosection.tsx:351-1120](file://frontend/components/Herosection.tsx#L351-L1120)

## Architecture Overview
The Herosection component orchestrates several sophisticated visual systems:

- JavaScript manages state for active feature index, copy synchronization, and user interactions
- Ellipse mathematics calculate precise positioning of dial elements along the red dome's curve
- CSS custom properties drive parallax effects and car transformations
- Auto-rotation system respects reduced motion preferences and focus states
- Responsive geometry recalculates on window resize for optimal dial positioning

```mermaid
sequenceDiagram
participant User as "User"
participant JS as "Herosection useEffect"
participant DOM as "Hero element"
participant CSS as "CSS custom properties"
User->>JS : Mouse move event
JS->>JS : Calculate targetX/targetY
JS->>DOM : setProperty('--px', '--py')
DOM-->>CSS : --px/--py available
CSS->>CSS : Apply parallax transforms
CSS-->>User : Smooth parallax effect
```

**Diagram sources**
- [Herosection.tsx:479-518](file://frontend/components/Herosection.tsx#L479-L518)
- [Herosection.module.css:47-54](file://frontend/components/Herosection.module.css#L47-L54)

## Detailed Component Analysis

### Animated Dial-Based Navigation
The core innovation is the dial-based navigation system that positions five feature buttons along an elliptical curve matching the red dome's geometry. Each button contains a number, icon, and multi-line label, all precisely positioned using mathematical calculations.

Implementation highlights:
- Ellipse mathematics compute exact positions along the dome's curve
- Tangent angles ensure labels align naturally with the curve
- Active sector highlighting with gradient fills
- Responsive geometry calculation adapts to viewport changes
- Keyboard navigation with arrow keys and number shortcuts

```mermaid
flowchart TD
Start(["Mount Herosection"]) --> Measure["Measure hero dimensions"]
Measure --> Compute["computeDialGeometry(W, H)"]
Compute --> Position["Position 5 dial items"]
Position --> Render["Render SVG geometry"]
Render --> Interact{"User interaction?"}
Interact --> |Click| Select["selectIndex(index)"]
Interact --> |Keyboard| Step["stepIndex(delta)"]
Select --> Update["Update activeIndex state"]
Step --> Update
Update --> Animate["Animate transition"]
Animate --> AutoRotate{"Auto-rotate?"}
AutoRotate --> |Yes| Next["Advance to next feature"]
AutoRotate --> |No| Wait["Wait for input"]
Next --> Update
```

**Diagram sources**
- [Herosection.tsx:257-328](file://frontend/components/Herosection.tsx#L257-L328)
- [Herosection.tsx:372-379](file://frontend/components/Herosection.tsx#L372-L379)

**Section sources**
- [Herosection.tsx:257-328](file://frontend/components/Herosection.tsx#L257-L328)
- [Herosection.tsx:372-379](file://frontend/components/Herosection.tsx#L372-L379)

### Five Feature Categories with Dynamic Imagery
Each of the five feature categories has unique characteristics including specific imagery, descriptions, keywords, and car transformations:

1. **Custom Body Kits** - Default position with standard car image
2. **Alloy Wheels & Stance** - Swaps car for rotating alloy wheel
3. **Premium Car Accessories** - Shows tools emblem with gear imagery
4. **Performance & Exhaust** - Displays engine cut-out visualization
5. **Ambient & Audio Tech** - Features control chip board imagery

Each category includes:
- Multi-line title and subtitle text
- Search keywords for filtering
- Specific car transformation parameters (position, tilt, scale)
- Custom SVG icons representing the category
- Menu labels for navigation drawer

**Section sources**
- [Herosection.tsx:42-195](file://frontend/components/Herosection.tsx#L42-L195)

### Automatic Rotation with Pause-on-Focus Accessibility
The auto-rotation system provides seamless cycling through features while respecting user control and accessibility needs:

- **6-second intervals** between automatic transitions
- **Pause on focus**: Stops rotation when keyboard users tab into the component
- **Tab visibility detection**: Pauses when browser tab is hidden to save resources
- **Reduced motion support**: Respects `prefers-reduced-motion` preference
- **Manual override**: Clicking or keyboard navigation restarts the countdown

```mermaid
flowchart TD
AutoStart["Start auto-rotation timer"] --> CheckFocus{"Focus visible?"}
CheckFocus --> |No| Rotate["Advance to next feature"]
CheckFocus --> |Yes| Pause["Pause rotation"]
Rotate --> ResetTimer["Reset 6-second countdown"]
ResetTimer --> CheckFocus
Pause --> CheckFocus
```

**Diagram sources**
- [Herosection.tsx:387-429](file://frontend/components/Herosection.tsx#L387-L429)

**Section sources**
- [Herosection.tsx:387-429](file://frontend/components/Herosection.tsx#L387-L429)

### Parallax Effects and Mouse Tracking
Sophisticated parallax system creates depth through mouse-driven movement:

- **Mouse tracking**: Calculates normalized cursor position relative to viewport
- **Smooth interpolation**: Uses requestAnimationFrame for fluid movement
- **Layered effects**: Different parallax factors for various elements
- **Fine pointer detection**: Only activates on devices with fine pointers (mouse)
- **CSS custom properties**: Updates `--px` and `--py` for GPU-accelerated transforms

```mermaid
flowchart TD
MouseMove["Mouse move event"] --> Calculate["Calculate targetX/targetY"]
Calculate --> RAF["requestAnimationFrame(write)"]
RAF --> SetVars["Set --px and --py CSS variables"]
SetVars --> Transform["Apply transform via CSS"]
Transform --> Smooth["Smooth parallax effect"]
```

**Diagram sources**
- [Herosection.tsx:479-518](file://frontend/components/Herosection.tsx#L479-L518)

**Section sources**
- [Herosection.tsx:479-518](file://frontend/components/Herosection.tsx#L479-L518)

### Responsive Geometry Calculations
Advanced geometric calculations ensure optimal dial positioning across all screen sizes:

- **Ellipse mathematics**: Precise positioning along the red dome's curve
- **Tangent calculations**: Ensures labels align naturally with the curve
- **Responsive scaling**: Adapts base offsets based on viewport height
- **Resize observer**: Continuously recalculates on window size changes
- **Fallback handling**: Graceful degradation if measurements fail

**Section sources**
- [Herosection.tsx:257-328](file://frontend/components/Herosection.tsx#L257-L328)
- [Herosection.tsx:458-477](file://frontend/components/Herosection.tsx#L458-L477)

### Search Overlay with Real-time Filtering
Integrated search functionality provides quick access to all service categories:

- **Real-time filtering**: Searches through titles, subtitles, and keywords
- **Case-insensitive matching**: Handles various input formats
- **Result highlighting**: Shows matching features with descriptions
- **Modal interface**: Full-screen overlay with backdrop blur
- **Keyboard navigation**: Escape key closes modal, arrow keys navigate results

**Section sources**
- [Herosection.tsx:576-584](file://frontend/components/Herosection.tsx#L576-L584)
- [Herosection.tsx:1042-1116](file://frontend/components/Herosection.tsx#L1042-L1116)

### Accessibility Considerations
Comprehensive accessibility implementation ensures inclusive user experience:

- **Reduced motion support**: Disables animations for users who prefer reduced motion
- **Keyboard navigation**: Full keyboard control with arrow keys and number shortcuts
- **Screen reader support**: Proper ARIA labels and semantic HTML structure
- **Focus management**: Intelligent focus handling for modals and drawers
- **Semantic landmarks**: Proper use of section, nav, and landmark elements

**Section sources**
- [Herosection.tsx:422-429](file://frontend/components/Herosection.tsx#L422-L429)
- [Herosection.tsx:540-562](file://frontend/components/Herosection.tsx#L540-L562)

### Performance Optimizations
Efficient performance through strategic optimization techniques:

- **RequestAnimationFrame**: Smooth animations without layout thrashing
- **CSS custom properties**: GPU-accelerated transforms and opacity changes
- **Conditional rendering**: Only renders geometry after initial measurement
- **Event delegation**: Efficient event handling with proper cleanup
- **Image optimization**: Proper sizing and loading strategies for various assets

**Section sources**
- [Herosection.tsx:435-456](file://frontend/components/Herosection.tsx#L435-L456)
- [Herosection.tsx:458-477](file://frontend/components/Herosection.tsx#L458-L477)

## Dependency Analysis
The Herosection component depends on:
- Next.js Image for optimized image loading
- CSS modules for scoped styling
- Global CSS for animations and theme tokens
- React hooks for state management and side effects
- External falling-leaves package for decorative effects

```mermaid
graph LR
Herosection["Herosection.tsx"] --> Image["Next.js Image"]
Herosection --> CSSModules["Herosection.module.css"]
Herosection --> Globals["globals.css"]
Herosection --> React["React Hooks"]
Herosection --> FallingLeaves["falling-leaves/react"]
CSSModules --> Tailwind["Tailwind utilities"]
Globals --> Animations["@keyframes and animations"]
```

**Diagram sources**
- [Herosection.tsx:1-16](file://frontend/components/Herosection.tsx#L1-L16)
- [Herosection.module.css:1-1650](file://frontend/components/Herosection.module.css#L1-L1650)
- [globals.css:1-418](file://frontend/app/globals.css#L1-L418)

**Section sources**
- [Herosection.tsx:1-16](file://frontend/components/Herosection.tsx#L1-L16)
- [Herosection.module.css:1-1650](file://frontend/components/Herosection.module.css#L1-L1650)
- [globals.css:1-418](file://frontend/app/globals.css#L1-L418)

## Performance Considerations
- Use `requestAnimationFrame` for smooth animations and parallax effects
- Leverage CSS custom properties for GPU-accelerated transforms
- Implement proper event listener cleanup to prevent memory leaks
- Optimize image loading with appropriate sizing and priority settings
- Use conditional rendering to avoid unnecessary re-renders
- Respect `prefers-reduced-motion` for accessibility and performance

## Troubleshooting Guide
Common issues and resolutions:
- **Dial not positioning correctly**: Ensure hero ref is attached before measuring dimensions
- **Auto-rotation not working**: Check reduced motion preferences and focus states
- **Parallax effects not appearing**: Verify fine pointer detection and mouse events
- **Search overlay not closing**: Ensure escape key handler is properly attached
- **Geometry calculations failing**: Add fallback handling for invalid measurements

**Section sources**
- [Herosection.tsx:458-477](file://frontend/components/Herosection.tsx#L458-L477)
- [Herosection.tsx:422-429](file://frontend/components/Herosection.tsx#L422-L429)

## Conclusion
The Herosection component represents a significant evolution from the previous Hero component, introducing sophisticated dial-based navigation, intelligent auto-rotation with accessibility considerations, and advanced parallax effects. The component successfully combines complex geometric calculations with smooth animations to create an immersive showroom experience that showcases the five core service categories effectively.

## Appendices

### Prop Interfaces and Configuration Options
The Herosection component currently renders static data directly. To make it configurable, you can introduce props for:

- **Features configuration**:
  - `features`: Array of objects with num, labelLines, title, subtitleLines, menuLabel, keywords, car, and icon properties
- **Animation controls**:
  - `autoplayInterval`: Number for auto-rotation timing
  - `reducedMotion`: Boolean to override system preference
- **Search configuration**:
  - `searchPlaceholder`: String for search input placeholder
- **Navigation options**:
  - `defaultIndex`: Number for initial feature selection

Example prop interface sketch:
- `FeatureItem`: `{ num: string; labelLines: string[]; title: string; subtitleLines: string[]; menuLabel: string; keywords: string[]; car: { x: number; y: number; tilt: number; scale: number }; icon: React.ReactNode }`
- `HeroProps`: `{ features?: FeatureItem[]; autoplayInterval?: number; reducedMotion?: boolean; searchPlaceholder?: string; defaultIndex?: number }`

### How to Customize Feature Categories
- Modify the FEATURES array to add new categories or update existing ones
- Update car transformation parameters for different visual effects
- Add search keywords to improve discoverability
- Customize icons and imagery for each category
- Adjust subtitle lines and menu labels for navigation

**Section sources**
- [Herosection.tsx:42-195](file://frontend/components/Herosection.tsx#L42-L195)

### Modifying Auto-Rotation Behavior
- Change AUTOPLAY_MS constant for different rotation speeds
- Modify stepIndex function for custom navigation logic
- Update focus detection for different interaction patterns
- Adjust reduced motion handling for accessibility requirements

**Section sources**
- [Herosection.tsx:199-200](file://frontend/components/Herosection.tsx#L199-L200)
- [Herosection.tsx:377-379](file://frontend/components/Herosection.tsx#L377-L379)

### Integrating With Other Page Sections
- Anchor navigation: Uses hash links for smooth scrolling to sections
- Consistent styling: Reuses color tokens and animation utilities from globals.css
- Shared components: Combines with other feature sections using consistent layout patterns
- Profile integration: Works with authentication system for user management

**Section sources**
- [Herosection.tsx:725-742](file://frontend/components/Herosection.tsx#L725-L742)
- [globals.css:370-373](file://frontend/app/globals.css#L370-L373)