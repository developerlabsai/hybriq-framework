---
description: Write comprehensive specification from gathered requirements
argument-hint: [section-name]
---

# Write Specification

Create a comprehensive specification document from gathered requirements.

## Prerequisites

1. Section must be shaped (requirements.md must exist)
2. Read requirements from `specs/sections/[section-name]/planning/requirements.md`
3. Read design system from `specs/design-system/`
4. Read tech stack from `specs/product/tech-stack.md`

## Section Name

Section: `$ARGUMENTS`

If not provided, use `active_section` from state.

## Display Header

```
╔══════════════════════════════════════════════════════════════════╗
║                      WRITE SPECIFICATION                          ║
║                      Step 5 of 8                                  ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Section: [SECTION_NAME]                                          ║
║                                                                   ║
║  Creating specification from:                                     ║
║    • Requirements document                                        ║
║    • Visual references (if any)                                   ║
║    • Design system constraints                                    ║
║    • Tech stack decisions                                         ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Read Context

1. Read `specs/sections/[section-name]/planning/requirements.md`
2. Read `specs/sections/[section-name]/planning/initialization.md`
3. Check for visuals in `specs/sections/[section-name]/planning/visuals/`
4. Read `specs/design-system/components.md`
5. Read `specs/product/tech-stack.md`

## Generate Specification

Create `specs/sections/[section-name]/spec.md`:

```markdown
# Specification: [SECTION_NAME]

## Goal
[1-2 sentences describing the core objective of this section]

## User Stories
- As a [user type], I want to [action] so that [benefit]
- As a [user type], I want to [action] so that [benefit]
- As a [user type], I want to [action] so that [benefit]

## Functional Requirements

### [Requirement Group 1]
- [Specific requirement with clear acceptance]
- [Another requirement]
- [...]

### [Requirement Group 2]
- [Specific requirement]
- [...]

## Data Contract

### Entities
```typescript
interface [EntityName] {
  id: string;
  // ... fields based on requirements
}
```

### API Endpoints (if applicable)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/[resource] | [Description] |
| POST | /api/[resource] | [Description] |

## UI Structure

### Screens
1. **[Screen Name]**
   - Purpose: [What this screen does]
   - Components: [List of design system components used]
   - Layout: [Brief layout description]

2. **[Screen Name]**
   - Purpose: [...]
   - Components: [...]
   - Layout: [...]

### UI States
- **Loading:** [How loading state appears]
- **Empty:** [What shows when no data]
- **Error:** [How errors are displayed]
- **Success:** [Confirmation feedback]

## Visual Design
[Reference any mockups in planning/visuals/]

**`planning/visuals/[filename]`**
- [Key UI elements to implement]
- [Specific styling notes]

## Existing Code to Leverage
[Reference any existing patterns found during shaping]

**[Component/Pattern name]**
- Location: `[file path]`
- How to reuse: [Brief description]

## Acceptance Criteria

### [Feature 1]
- [ ] [Specific, testable criterion]
- [ ] [Another criterion]

### [Feature 2]
- [ ] [Criterion]
- [ ] [Criterion]

### General
- [ ] All UI uses design system components
- [ ] Responsive on mobile, tablet, desktop
- [ ] Accessible (keyboard navigation, screen reader)
- [ ] Error states handled gracefully
- [ ] Loading states implemented

## Out of Scope
- [Feature/functionality explicitly NOT included]
- [Another exclusion]
- [...]

## Technical Notes
[Any technical considerations, constraints, or recommendations]

## Dependencies
- **Depends on:** [Other sections this depends on, if any]
- **Depended by:** [Sections that will depend on this, if known]

---
*Created: [TIMESTAMP]*
*Status: Draft - Pending Review*
```

## Verify Specification

After generating, use the spec-verifier to check:
1. All acceptance criteria are testable
2. Data contract is complete
3. UI states are defined
4. Out of scope is clear

## User Review

Display the spec summary and ask:
```
╔══════════════════════════════════════════════════════════════════╗
║                    SPECIFICATION DRAFT                            ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Section: [SECTION_NAME]                                          ║
║                                                                   ║
║  Summary:                                                         ║
║    • [N] user stories                                             ║
║    • [N] functional requirements                                  ║
║    • [N] screens defined                                          ║
║    • [N] acceptance criteria                                      ║
║    • [N] items out of scope                                       ║
║                                                                   ║
║  File: specs/sections/[name]/spec.md                              ║
║                                                                   ║
║  ─────────────────────────────────────────────────────────────── ║
║                                                                   ║
║  Please review the specification.                                 ║
║                                                                   ║
║  Options:                                                         ║
║    [1] Approve and continue                                       ║
║    [2] Request changes (describe what needs adjustment)           ║
║    [3] View full specification                                    ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

If user requests changes, update the spec accordingly.

## Update State

After approval, update `.speckit/state.yml`:
- Set section status to `spec_written`
- Update `phases.section_specification.sections.[section-name].spec`

## Display Completion

```
╔══════════════════════════════════════════════════════════════════╗
║                    SPECIFICATION COMPLETE                         ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Section: [SECTION_NAME]                                          ║
║                                                                   ║
║  Created:                                                         ║
║    ✓ specs/sections/[name]/spec.md                                ║
║                                                                   ║
║  ─────────────────────────────────────────────────────────────── ║
║                                                                   ║
║  WHAT'S NEXT                                                      ║
║                                                                   ║
║  Step 5 of 8: Write Spec          ✓ COMPLETE                      ║
║  Step 6 of 8: Create Tasks        ← YOU ARE HERE                  ║
║                                                                   ║
║  Run: /create-tasks [section-name]                                ║
║                                                                   ║
║  This will:                                                       ║
║    • Break the spec into task groups                              ║
║    • Create actionable sub-tasks                                  ║
║    • Set up tracking in Beads                                     ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```
