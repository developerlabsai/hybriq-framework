---
description: Break specification into actionable task groups
argument-hint: [section-name]
---

# Create Tasks

Break a specification into organized task groups with sub-tasks.

## Prerequisites

1. Specification must exist for section
2. Read `specs/sections/[section-name]/spec.md`

## Section Name

Section: `$ARGUMENTS`

If not provided, use `active_section` from state.

## Display Header

```
╔══════════════════════════════════════════════════════════════════╗
║                      CREATE TASKS                                 ║
║                      Step 6 of 8                                  ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Section: [SECTION_NAME]                                          ║
║                                                                   ║
║  Breaking specification into:                                     ║
║    • Logical task groups                                          ║
║    • Ordered sub-tasks                                            ║
║    • Clear acceptance criteria                                    ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Read Specification

Read and analyze:
- `specs/sections/[section-name]/spec.md`
- Identify logical groupings from requirements
- Order by dependencies

## Generate Tasks

Create `specs/sections/[section-name]/tasks.md`:

```markdown
# Tasks: [SECTION_NAME]

## Overview
- **Total Task Groups:** [N]
- **Estimated Complexity:** [Low/Medium/High]
- **Dependencies:** [List any section dependencies]

---

## Task Group 1: [Group Name]
**Focus:** [What this group accomplishes]
**Standards:** `standards/[relevant-standard].md`

- [ ] **Task 1.1:** [Clear task description]
  - [ ] Sub-task: [Specific action]
  - [ ] Sub-task: [Specific action]
  - [ ] Sub-task: [Specific action]
  - **Acceptance:** [How to verify this task is done]

- [ ] **Task 1.2:** [Clear task description]
  - [ ] Sub-task: [Specific action]
  - [ ] Sub-task: [Specific action]
  - **Acceptance:** [Verification criteria]

---

## Task Group 2: [Group Name]
**Focus:** [What this group accomplishes]
**Standards:** `standards/[relevant-standard].md`

- [ ] **Task 2.1:** [Clear task description]
  - [ ] Sub-task: [Specific action]
  - [ ] Sub-task: [Specific action]
  - **Acceptance:** [Verification criteria]

- [ ] **Task 2.2:** [Clear task description]
  - [ ] Sub-task: [Specific action]
  - **Acceptance:** [Verification criteria]

---

## Task Group 3: [Group Name]
**Focus:** [Testing and verification]
**Standards:** `standards/testing/test-writing.md`

- [ ] **Task 3.1:** Write unit tests
  - [ ] Sub-task: Test [feature 1]
  - [ ] Sub-task: Test [feature 2]
  - **Acceptance:** All tests pass

- [ ] **Task 3.2:** Integration tests
  - [ ] Sub-task: Test [flow 1]
  - [ ] Sub-task: Test [flow 2]
  - **Acceptance:** All tests pass

---

## Verification Checklist

After all tasks complete:
- [ ] All acceptance criteria from spec.md are met
- [ ] All UI uses design system components
- [ ] Code follows standards
- [ ] Tests pass
- [ ] No console errors
- [ ] Responsive design verified
- [ ] Accessibility checked

---
*Created: [TIMESTAMP]*
*Status: Ready for implementation*
```

## Task Group Guidelines

When creating task groups:

1. **Group by feature/function** - Not by file type
2. **Order strategically** - Foundation first, UI last
3. **Keep groups focused** - 2-5 tasks per group
4. **Include testing** - Always have a testing task group
5. **Reference standards** - Link relevant standards to each group

Typical ordering:
1. Data models / types
2. Backend logic / API
3. UI components
4. Integration / wiring
5. Testing

## Create Beads Issues (if available)

For each task group, create a beads issue:

```bash
bd create "[Section] - [Task Group Name]" --label implementation
```

## Display Task Summary

```
╔══════════════════════════════════════════════════════════════════╗
║                    TASKS CREATED                                  ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Section: [SECTION_NAME]                                          ║
║                                                                   ║
║  Task Groups:                                                     ║
║    [1] [Group 1 Name]           [N] tasks                         ║
║    [2] [Group 2 Name]           [N] tasks                         ║
║    [3] [Group 3 Name]           [N] tasks                         ║
║                                                                   ║
║  Total: [N] task groups, [N] individual tasks                     ║
║                                                                   ║
║  File: specs/sections/[name]/tasks.md                             ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

Ask: "Review the tasks. Would you like to adjust anything? (yes/no)"

## Update State

After approval:
- Set section status to `tasks_created`
- Update state file

## Display Completion

```
╔══════════════════════════════════════════════════════════════════╗
║                    TASKS READY                                    ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Section: [SECTION_NAME]                                          ║
║                                                                   ║
║  Created:                                                         ║
║    ✓ specs/sections/[name]/tasks.md                               ║
║    ✓ Beads issues for tracking (if available)                     ║
║                                                                   ║
║  ─────────────────────────────────────────────────────────────── ║
║                                                                   ║
║  WHAT'S NEXT                                                      ║
║                                                                   ║
║  Step 6 of 8: Create Tasks        ✓ COMPLETE                      ║
║  Step 7 of 8: Implement           ← YOU ARE HERE                  ║
║                                                                   ║
║  Options:                                                         ║
║                                                                   ║
║    /implement [section-name]             Implement all groups     ║
║    /implement [section-name] group-1     Implement group 1 only   ║
║                                                                   ║
║  Tip: Start with group 1 and work sequentially.                   ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```
