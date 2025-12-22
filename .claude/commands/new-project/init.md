---
description: Initialize a new project with the SpecKit framework
---

# Initialize New Project

Set up a new project with the complete SpecKit framework structure.

## Display Welcome

```
╔══════════════════════════════════════════════════════════════════╗
║                    INITIALIZING NEW PROJECT                       ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  This will set up:                                                ║
║                                                                   ║
║    [1] Project structure                                          ║
║        └── specs/, standards/, .speckit/                          ║
║                                                                   ║
║    [2] State management                                           ║
║        └── Track your progress through the workflow               ║
║                                                                   ║
║    [3] Issue tracking (Beads)                                     ║
║        └── Git-versioned task tracking                            ║
║                                                                   ║
║    [4] Standards templates                                        ║
║        └── Coding standards for consistency                       ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 1: Gather Project Information

Ask the user:
1. "What is your project name?" (for state tracking)
2. "Brief description of what you're building?" (for context)

## Step 2: Create Directory Structure

Create these directories if they don't exist:
- `specs/product/`
- `specs/architecture/`
- `specs/design-system/`
- `specs/sections/`
- `standards/global/`
- `standards/frontend/`
- `standards/backend/`
- `standards/testing/`
- `.speckit/`

## Step 3: Initialize State File

Create `.speckit/state.yml`:

```yaml
version: 1.0.0
project_name: [USER_PROVIDED_NAME]
description: [USER_PROVIDED_DESCRIPTION]
created_at: [CURRENT_TIMESTAMP]
updated_at: [CURRENT_TIMESTAMP]

workflow: new-project
current_phase: initialized

phases:
  initialized:
    status: completed
    completed_at: [CURRENT_TIMESTAMP]
  product_planning:
    status: pending
  design_system:
    status: pending
  section_specification:
    status: pending
    sections: {}

active_section: null
```

## Step 4: Initialize Registry

Create `.speckit/registry.json`:

```json
{
  "version": "1.0.0",
  "specs": {},
  "sections": [],
  "dependencies": {}
}
```

## Step 5: Create Default Standards

Create minimal standard files in `standards/global/`:
- `coding-style.md` - Basic coding conventions
- `conventions.md` - Project conventions placeholder

## Step 6: Initialize Beads (if available)

Run `bd init` if beads is installed. If not, skip and notify user.

## Step 7: Display Completion

```
╔══════════════════════════════════════════════════════════════════╗
║                    PROJECT INITIALIZED                            ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Project: [PROJECT_NAME]                                          ║
║  Status: Ready for product planning                               ║
║                                                                   ║
║  ─────────────────────────────────────────────────────────────── ║
║                                                                   ║
║  WHAT'S NEXT                                                      ║
║                                                                   ║
║  Step 1 of 8: Initialize Project  ✓ COMPLETE                      ║
║  Step 2 of 8: Plan Product        ← YOU ARE HERE                  ║
║                                                                   ║
║  Run: /plan-product                                               ║
║                                                                   ║
║  This will help you define:                                       ║
║    • Product vision and mission                                   ║
║    • Feature roadmap                                              ║
║    • Technology stack                                             ║
║                                                                   ║
║  ─────────────────────────────────────────────────────────────── ║
║                                                                   ║
║  Or type /next to be guided through the process.                  ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Update CLAUDE.md

Update the "Current Project State" section in CLAUDE.md with actual values.
