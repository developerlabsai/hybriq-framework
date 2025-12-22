---
description: Generate specification from existing code
argument-hint: [section-name]
---

# Reverse Engineer Specification

Generate a specification document from existing code.

## Prerequisites

1. Section must be mapped
2. Read file mappings from `.speckit/registry.json`

## Section Name

Section: `$ARGUMENTS`

If not provided, suggest the first unmapped section.

## Display Header

```
╔══════════════════════════════════════════════════════════════════╗
║                    REVERSE SPECIFICATION                          ║
║                    Step 3 of 6                                    ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Section: [SECTION_NAME]                                          ║
║                                                                   ║
║  This will:                                                       ║
║    [1] Read all code files in this section                        ║
║    [2] Identify current functionality                             ║
║    [3] Document data contracts                                    ║
║    [4] Extract business rules                                     ║
║    [5] Generate specification from code                           ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 1: Read All Section Files

Get file list from registry and read each file:

```
╔══════════════════════════════════════════════════════════════════╗
║  READING SECTION FILES                                            ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Reading [N] files...                                             ║
║                                                                   ║
║    [✓] src/components/Login.tsx                                   ║
║    [✓] src/components/Register.tsx                                ║
║    [✓] src/api/auth.ts                                            ║
║    [✓] src/types/auth.ts                                          ║
║    ...                                                            ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 2: Analyze Functionality

From the code, identify:
- **User actions:** What can users do?
- **Data entities:** What data structures exist?
- **API endpoints:** What endpoints are called?
- **UI components:** What UI elements exist?
- **Business logic:** What rules are implemented?

## Step 3: Document Current State

Create `specs/sections/[section-name]/current-state.md`:

```markdown
# Current State: [SECTION_NAME]

**Analyzed:** [TIMESTAMP]
**Files:** [N] files

## Functionality Found

### User Actions
- [Action 1]: [Description of what happens]
- [Action 2]: [Description]
- ...

### UI Components
| Component | File | Purpose |
|-----------|------|---------|
| Login | src/components/Login.tsx | Login form |
| Register | src/components/Register.tsx | Registration form |
| ... | ... | ... |

### API Endpoints
| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | /api/auth/login | User login |
| POST | /api/auth/register | User registration |
| ... | ... | ... |

### Data Structures
```typescript
// From src/types/auth.ts
interface User {
  id: string;
  email: string;
  // ...
}
```

### Business Rules Found
1. [Rule 1]: [Description]
2. [Rule 2]: [Description]

### External Dependencies
- [Dependency 1]: [Usage]
- [Dependency 2]: [Usage]

---
*This documents the CURRENT state, not the desired state*
```

## Step 4: Generate Specification

Create `specs/sections/[section-name]/spec.md`:

```markdown
# Specification: [SECTION_NAME]

## Goal
[Inferred from code - what this section accomplishes]

## User Stories
- As a user, I want to [action from code] so that [inferred benefit]
- As a user, I want to [action from code] so that [inferred benefit]

## Functional Requirements

### [Requirement Group 1]
- [Requirement inferred from code]
- [Requirement inferred from code]

### [Requirement Group 2]
- [Requirement inferred from code]

## Data Contract

### Entities
```typescript
// Extracted from codebase
[Actual type definitions from code]
```

### API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| [From code] | [From code] | [From code] |

## UI Structure

### Screens
1. **[Screen Name]**
   - Purpose: [Inferred from code]
   - Components: [List from code]

### UI States
- **Loading:** [If implemented in code]
- **Empty:** [If implemented in code]
- **Error:** [If implemented in code]

## Existing Implementation
This spec was reverse-engineered from existing code.
See `current-state.md` for detailed code analysis.

## Acceptance Criteria

### [Feature 1]
- [ ] [Criterion based on current behavior]
- [ ] [Criterion based on current behavior]

## Notes
- [Any observations about code quality]
- [Any technical debt identified]
- [Any inconsistencies found]

---
*Reverse-engineered: [TIMESTAMP]*
*Status: Draft - Review Required*
```

## Step 5: Ask for Review

```
╔══════════════════════════════════════════════════════════════════╗
║                    SPECIFICATION DRAFT                            ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Section: [SECTION_NAME]                                          ║
║                                                                   ║
║  I've analyzed the code and generated a specification.            ║
║                                                                   ║
║  Found:                                                           ║
║    • [N] user actions                                             ║
║    • [N] UI components                                            ║
║    • [N] API endpoints                                            ║
║    • [N] data structures                                          ║
║                                                                   ║
║  Files created:                                                   ║
║    • specs/sections/[name]/current-state.md                       ║
║    • specs/sections/[name]/spec.md                                ║
║                                                                   ║
║  ─────────────────────────────────────────────────────────────── ║
║                                                                   ║
║  Please review the specification.                                 ║
║                                                                   ║
║  Does this accurately reflect:                                    ║
║    1. What the code currently does?                               ║
║    2. What the code SHOULD do?                                    ║
║                                                                   ║
║  Options:                                                         ║
║    [1] Approve as-is (code matches intent)                        ║
║    [2] Adjust spec (some things need to change)                   ║
║    [3] View full specification                                    ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Update State

After approval:
- Set section status to `spec_reversed`
- Update registry

## Display Completion

```
╔══════════════════════════════════════════════════════════════════╗
║                    SPECIFICATION COMPLETE                         ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Section: [SECTION_NAME]                                          ║
║                                                                   ║
║  Created:                                                         ║
║    ✓ specs/sections/[name]/current-state.md                       ║
║    ✓ specs/sections/[name]/spec.md                                ║
║                                                                   ║
║  ─────────────────────────────────────────────────────────────── ║
║                                                                   ║
║  WHAT'S NEXT                                                      ║
║                                                                   ║
║  Step 3 of 6: Reverse Spec        ✓ COMPLETE                      ║
║  Step 4 of 6: Identify Gaps       ← YOU ARE HERE                  ║
║                                                                   ║
║  Run: /identify-gaps [section-name]                               ║
║                                                                   ║
║  This will:                                                       ║
║    • Compare code to specification                                ║
║    • Check standards compliance                                   ║
║    • Identify missing tests                                       ║
║    • Find potential issues                                        ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```
