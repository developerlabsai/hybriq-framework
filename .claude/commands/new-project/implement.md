---
description: Implement a section or specific task group
argument-hint: [section-name] [task-group?]
---

# Implement

Implement a section based on its specification and tasks.

## Prerequisites

1. Tasks must be created for section
2. Read spec and tasks files
3. Load relevant standards

## Arguments

- `$1` = section-name (required)
- `$2` = task-group (optional, e.g., "group-1" or "1")

If only section name provided, implement all task groups sequentially.

## Display Header

```
╔══════════════════════════════════════════════════════════════════╗
║                      IMPLEMENTATION                               ║
║                      Step 7 of 8                                  ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Section: [SECTION_NAME]                                          ║
║  Task Group: [GROUP_NAME or "All"]                                ║
║                                                                   ║
║  Loading:                                                         ║
║    • Specification                                                ║
║    • Task list                                                    ║
║    • Design system                                                ║
║    • Relevant standards                                           ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Load Context

Read these files:
1. `specs/sections/[section-name]/spec.md`
2. `specs/sections/[section-name]/tasks.md`
3. `specs/design-system/design-system.md`
4. `specs/design-system/components.md`
5. `specs/product/tech-stack.md`
6. Relevant standards based on task group focus

## Implementation Process

For each task in the task group:

### Step 1: Announce Task
```
╔══════════════════════════════════════════════════════════════════╗
║  IMPLEMENTING: Task [N.M] - [Task Name]                           ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Sub-tasks:                                                       ║
║    [ ] [Sub-task 1]                                               ║
║    [ ] [Sub-task 2]                                               ║
║    [ ] [Sub-task 3]                                               ║
║                                                                   ║
║  Acceptance: [Acceptance criteria]                                ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

### Step 2: Implement
- Follow the spec exactly
- Use design system components
- Follow standards
- Write clean, documented code

### Step 3: Self-Verify
After implementing:
1. Check code against acceptance criteria
2. Run any relevant tests
3. If UI task, take screenshots

### Step 4: Update Tasks
Mark completed tasks in `tasks.md`:
```markdown
- [x] **Task 1.1:** [Description]
  - [x] Sub-task: [Done]
  - [x] Sub-task: [Done]
```

### Step 5: Progress Update
```
╔══════════════════════════════════════════════════════════════════╗
║  TASK COMPLETE: Task [N.M]                                        ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Files created/modified:                                          ║
║    + src/components/[file].tsx                                    ║
║    + src/api/[file].ts                                            ║
║    ~ src/app/layout.tsx (modified)                                ║
║                                                                   ║
║  Progress: [X] of [Y] tasks in this group                         ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Standards Enforcement

During implementation, enforce:

### Code Style
- Consistent naming conventions
- Proper formatting
- Clear comments where needed

### Design System
- Only use defined components
- Use color tokens (no hardcoded colors)
- Use typography scale
- Use spacing units

### Error Handling
- Handle all error states
- Show user-friendly messages
- Log errors appropriately

### Accessibility
- Semantic HTML
- ARIA labels where needed
- Keyboard navigation
- Focus management

## Screenshot UI (if applicable)

For UI tasks, capture screenshots:

1. Take screenshot of implemented UI
2. Save to `specs/sections/[section-name]/verification/screenshots/`
3. Name format: `[task-group]-[task-number]-[description].png`

## Task Group Completion

When task group is complete:

```
╔══════════════════════════════════════════════════════════════════╗
║                    TASK GROUP COMPLETE                            ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Section: [SECTION_NAME]                                          ║
║  Group: [GROUP_NAME]                                              ║
║                                                                   ║
║  Completed:                                                       ║
║    ✓ Task 1.1: [Description]                                      ║
║    ✓ Task 1.2: [Description]                                      ║
║    ✓ Task 1.3: [Description]                                      ║
║                                                                   ║
║  Files created: [N]                                               ║
║  Files modified: [N]                                              ║
║  Screenshots: [N]                                                 ║
║                                                                   ║
║  ─────────────────────────────────────────────────────────────── ║
║                                                                   ║
║  Next task group: [GROUP_NAME] or "All groups complete"           ║
║                                                                   ║
║  Continue? (yes/no)                                               ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Update State

After all task groups complete:
- Set section status to `implemented`
- Close beads issues (if used)

## Display Completion

```
╔══════════════════════════════════════════════════════════════════╗
║                    IMPLEMENTATION COMPLETE                        ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Section: [SECTION_NAME]                                          ║
║                                                                   ║
║  Summary:                                                         ║
║    ✓ [N] task groups completed                                    ║
║    ✓ [N] tasks completed                                          ║
║    ✓ [N] files created                                            ║
║    ✓ [N] tests written                                            ║
║                                                                   ║
║  ─────────────────────────────────────────────────────────────── ║
║                                                                   ║
║  WHAT'S NEXT                                                      ║
║                                                                   ║
║  Step 7 of 8: Implement           ✓ COMPLETE                      ║
║  Step 8 of 8: Verify              ← YOU ARE HERE                  ║
║                                                                   ║
║  Run: /verify [section-name]                                      ║
║                                                                   ║
║  This will:                                                       ║
║    • Run all tests                                                ║
║    • Check against acceptance criteria                            ║
║    • Verify standards compliance                                  ║
║    • Generate verification report                                 ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```
