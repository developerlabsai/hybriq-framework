---
description: Show current workflow status and progress
---

# Status Dashboard

Read the current state from `.speckit/state.yml` and display a visual dashboard.

## Instructions

1. Read `.speckit/state.yml` to get current state
2. Read `.speckit/registry.json` to get spec information
3. Display the dashboard below with actual values

## Dashboard Template

Display this dashboard (replace placeholders with actual values):

```
╔══════════════════════════════════════════════════════════════════╗
║                     PROJECT STATUS DASHBOARD                      ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Project: [PROJECT_NAME]                                          ║
║  Workflow: [new-project | existing-project]                       ║
║  Current Phase: [PHASE_NAME]                                      ║
║                                                                   ║
╠══════════════════════════════════════════════════════════════════╣
║                         PHASE PROGRESS                            ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  NEW PROJECT WORKFLOW:                                            ║
║  [x] 1. Initialize      ──────────────────────────────── Done     ║
║  [x] 2. Plan Product    ──────────────────────────────── Done     ║
║  [ ] 3. Design System   ──────────────────────────────── Pending  ║
║  [ ] 4. Shape Section   ──────────────────────────────── Pending  ║
║  [ ] 5. Write Spec      ──────────────────────────────── Pending  ║
║  [ ] 6. Create Tasks    ──────────────────────────────── Pending  ║
║  [ ] 7. Implement       ──────────────────────────────── Pending  ║
║  [ ] 8. Verify          ──────────────────────────────── Pending  ║
║                                                                   ║
║  -- OR --                                                         ║
║                                                                   ║
║  EXISTING PROJECT WORKFLOW:                                       ║
║  [x] 1. Analyze         ──────────────────────────────── Done     ║
║  [>] 2. Map Sections    ──────────────────────────────── Active   ║
║  [ ] 3. Reverse Spec    ──────────────────────────────── Pending  ║
║  [ ] 4. Identify Gaps   ──────────────────────────────── Pending  ║
║  [ ] 5. Remediate       ──────────────────────────────── Pending  ║
║  [ ] 6. Validate        ──────────────────────────────── Pending  ║
║                                                                   ║
╠══════════════════════════════════════════════════════════════════╣
║                        SECTIONS STATUS                            ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Section          Status        Spec    Tasks   Impl    Verified  ║
║  ─────────────────────────────────────────────────────────────── ║
║  auth             Complete      [x]     [x]     [x]     [x]       ║
║  dashboard        In Progress   [x]     [x]     [>]     [ ]       ║
║  settings         Pending       [ ]     [ ]     [ ]     [ ]       ║
║                                                                   ║
╠══════════════════════════════════════════════════════════════════╣
║                         NEXT ACTION                               ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Recommended: /implement dashboard                                ║
║                                                                   ║
║  Run /next to execute the recommended action                      ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## If No State File Exists

If `.speckit/state.yml` doesn't exist, display:

```
╔══════════════════════════════════════════════════════════════════╗
║                     PROJECT NOT INITIALIZED                       ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  The SpecKit Framework has not been initialized for this project. ║
║                                                                   ║
║  To get started:                                                  ║
║                                                                   ║
║    /new-project      - Start a new project from scratch           ║
║    /analyze-project  - Initialize framework for existing project  ║
║                                                                   ║
║  Or type /start for a guided introduction.                        ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```
