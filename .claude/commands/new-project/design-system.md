---
description: Create design system tokens, rules, and component standards
---

# Design System

Guide the user through creating a design system for consistent UI.

## Prerequisites Check

1. Verify product planning is complete
2. Check for `specs/product/vision.md` and `specs/product/tech-stack.md`
3. If not complete, suggest `/plan-product` first

## Display Header

```
╔══════════════════════════════════════════════════════════════════╗
║                      DESIGN SYSTEM                                ║
║                      Step 3 of 8                                  ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  A design system ensures visual consistency across your app.      ║
║                                                                   ║
║  We'll define:                                                    ║
║    [1] Color Palette   - Primary, secondary, neutral colors       ║
║    [2] Typography      - Fonts and scale                          ║
║    [3] Layout Rules    - Spacing and grid                         ║
║    [4] Core Components - Buttons, inputs, cards, etc.             ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Part 1: Color Palette

Ask:
1. "What's your primary brand color? (e.g., blue, green, or hex #3B82F6)"
2. "Secondary/accent color? (or press Enter for complementary)"
3. "Light or dark theme as default? (light/dark)"

Create `specs/design-system/colors.json`:

```json
{
  "primary": {
    "50": "#eff6ff",
    "100": "#dbeafe",
    "200": "#bfdbfe",
    "300": "#93c5fd",
    "400": "#60a5fa",
    "500": "#3b82f6",
    "600": "#2563eb",
    "700": "#1d4ed8",
    "800": "#1e40af",
    "900": "#1e3a8a"
  },
  "secondary": {
    "...": "Generated based on choice"
  },
  "neutral": {
    "50": "#f8fafc",
    "100": "#f1f5f9",
    "...": "Slate scale"
  },
  "semantic": {
    "success": "#22c55e",
    "warning": "#f59e0b",
    "error": "#ef4444",
    "info": "#3b82f6"
  }
}
```

## Part 2: Typography

Ask:
1. "Primary font for headings? (default: Inter)"
2. "Body text font? (default: same as headings)"
3. "Code/monospace font? (default: JetBrains Mono)"

Create `specs/design-system/typography.json`:

```json
{
  "fonts": {
    "heading": "[User choice or Inter]",
    "body": "[User choice or Inter]",
    "code": "[User choice or JetBrains Mono]"
  },
  "scale": {
    "xs": "0.75rem",
    "sm": "0.875rem",
    "base": "1rem",
    "lg": "1.125rem",
    "xl": "1.25rem",
    "2xl": "1.5rem",
    "3xl": "1.875rem",
    "4xl": "2.25rem"
  },
  "lineHeight": {
    "tight": "1.25",
    "normal": "1.5",
    "relaxed": "1.75"
  }
}
```

## Part 3: Layout Rules

Display defaults and ask for confirmation:

```
╔══════════════════════════════════════════════════════════════════╗
║                      LAYOUT RULES                                 ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Recommended defaults:                                            ║
║                                                                   ║
║    Base spacing unit:     8px                                     ║
║    Max content width:     1280px                                  ║
║    Container padding:     16px (mobile) / 24px (desktop)          ║
║    Border radius:         8px (default)                           ║
║                                                                   ║
║  Accept these defaults? (yes/no)                                  ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Part 4: Core Components

Create `specs/design-system/components.md`:

```markdown
# Core Components

## Design Principles
- Clarity over decoration
- Consistency over creativity
- Accessibility by default
- Components over custom layouts

## Component List

### Button
**Variants:** primary, secondary, outline, ghost, danger
**Sizes:** sm, md, lg
**States:** default, hover, active, disabled, loading

### Input
**Types:** text, email, password, number, textarea
**States:** default, focus, error, disabled
**Features:** label, helper text, error message

### Select
**Types:** single, multi-select
**States:** default, open, disabled
**Features:** search, clear, placeholder

### Card
**Variants:** default, bordered, elevated
**Parts:** header, body, footer

### Modal
**Sizes:** sm, md, lg, fullscreen
**Parts:** header, body, footer, close button

### Alert
**Variants:** info, success, warning, error
**Features:** icon, title, description, dismissible

### Table
**Features:** sorting, pagination, selection
**Responsive:** horizontal scroll on mobile

---
*All components must define states and accessibility requirements*
```

## Create Main Design System Doc

Create `specs/design-system/design-system.md`:

```markdown
# Design System

## Purpose
This design system ensures visual consistency, accessibility, and rapid UI development across all sections.

## Files
- `colors.json` - Color tokens
- `typography.json` - Font and scale tokens
- `components.md` - Component specifications

## Usage Rules

### DO
- Use design tokens for all colors
- Use typography scale for all text
- Use spacing units (multiples of 8px)
- Compose screens from components

### DON'T
- Use hardcoded colors
- Create one-off components
- Use custom spacing values
- Deviate from component specs

## Extending the System

If a component doesn't exist:
1. Check if an existing component can be adapted
2. If not, define the new component in components.md
3. Follow the same structure (variants, sizes, states)
4. Get approval before implementing

---
*Created: [TIMESTAMP]*
```

## Update State

Update `.speckit/state.yml`:
- Set `current_phase: design_system`
- Set `phases.design_system.status: completed`

## Display Completion

```
╔══════════════════════════════════════════════════════════════════╗
║                    DESIGN SYSTEM COMPLETE                         ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Created:                                                         ║
║    ✓ specs/design-system/design-system.md                         ║
║    ✓ specs/design-system/colors.json                              ║
║    ✓ specs/design-system/typography.json                          ║
║    ✓ specs/design-system/components.md                            ║
║                                                                   ║
║  ─────────────────────────────────────────────────────────────── ║
║                                                                   ║
║  WHAT'S NEXT                                                      ║
║                                                                   ║
║  Step 3 of 8: Design System       ✓ COMPLETE                      ║
║  Step 4 of 8: Shape Section       ← YOU ARE HERE                  ║
║                                                                   ║
║  Your first section: [FIRST_SECTION_FROM_ROADMAP]                 ║
║                                                                   ║
║  Run: /shape-section [section-name]                               ║
║                                                                   ║
║  This will help you:                                              ║
║    • Capture your initial idea                                    ║
║    • Gather detailed requirements                                 ║
║    • Collect visual references                                    ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```
