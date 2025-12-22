---
description: Define product vision, roadmap, and technology stack
---

# Plan Product

Guide the user through defining their product's vision, roadmap, and technology decisions.

## Prerequisites Check

1. Verify `.speckit/state.yml` exists
2. Verify current phase is `initialized` or `product_planning`
3. If not, show error and suggest `/new-project` first

## Display Header

```
╔══════════════════════════════════════════════════════════════════╗
║                      PRODUCT PLANNING                             ║
║                      Step 2 of 8                                  ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  We'll define three key documents:                                ║
║                                                                   ║
║    [1] Vision & Mission  - Why does this product exist?           ║
║    [2] Feature Roadmap   - What will we build?                    ║
║    [3] Tech Stack        - How will we build it?                  ║
║                                                                   ║
║  Let's start with your vision...                                  ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Part 1: Vision & Mission

Ask these questions one at a time:

1. "What problem does your product solve?"
2. "Who is this product for? (target users)"
3. "What makes your solution unique?"
4. "In one sentence, what is your product's mission?"

Create `specs/product/vision.md`:

```markdown
# Product Vision

## Problem Statement
[Answer to Q1]

## Target Users
[Answer to Q2]

## Unique Value Proposition
[Answer to Q3]

## Mission Statement
[Answer to Q4]

---
*Created: [TIMESTAMP]*
*Status: Draft*
```

## Part 2: Feature Roadmap

Display:
```
╔══════════════════════════════════════════════════════════════════╗
║                      FEATURE ROADMAP                              ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Now let's identify the main features/sections of your product.   ║
║                                                                   ║
║  Think in terms of user-facing feature areas, like:               ║
║    • Authentication (login, register, password reset)             ║
║    • Dashboard (overview, metrics, quick actions)                 ║
║    • Settings (profile, preferences, notifications)               ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

Ask:
1. "List the main feature sections of your product (comma-separated)"
2. For each section, ask: "Brief description of [section-name]?"
3. "Which section should we build first? (most critical)"

Create `specs/product/roadmap.md`:

```markdown
# Product Roadmap

## Sections Overview

| Priority | Section | Description | Status |
|----------|---------|-------------|--------|
| 1 | [first-section] | [description] | Not Started |
| 2 | [second-section] | [description] | Not Started |
| ... | ... | ... | ... |

## Section Details

### [Section Name]
**Priority:** [1-N]
**Description:** [User provided]
**Status:** Not Started

[Repeat for each section]

---
*Created: [TIMESTAMP]*
*Status: Draft*
```

## Part 3: Technology Stack

Display:
```
╔══════════════════════════════════════════════════════════════════╗
║                      TECHNOLOGY STACK                             ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Let's document your technology choices.                          ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

Ask about each category (provide sensible defaults):
1. "Frontend framework?" (default: React + TypeScript)
2. "Styling approach?" (default: Tailwind CSS)
3. "Backend framework?" (default: Node.js + Express)
4. "Database?" (default: PostgreSQL)
5. "Authentication?" (default: JWT)
6. "Any other key technologies?"

Create `specs/product/tech-stack.md`:

```markdown
# Technology Stack

## Frontend
- **Framework:** [Answer]
- **Styling:** [Answer]
- **State Management:** [If mentioned]

## Backend
- **Framework:** [Answer]
- **Database:** [Answer]
- **Authentication:** [Answer]

## Infrastructure
[Any infrastructure choices]

## Other
[Any other technologies mentioned]

---
*Created: [TIMESTAMP]*
*Status: Draft*
```

## Update State

Update `.speckit/state.yml`:
- Set `current_phase: product_planning`
- Set `phases.product_planning.status: completed`
- Set `phases.product_planning.completed_at: [TIMESTAMP]`

Update `.speckit/registry.json` with new specs.

## Display Completion

```
╔══════════════════════════════════════════════════════════════════╗
║                    PRODUCT PLANNING COMPLETE                      ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Created:                                                         ║
║    ✓ specs/product/vision.md                                      ║
║    ✓ specs/product/roadmap.md                                     ║
║    ✓ specs/product/tech-stack.md                                  ║
║                                                                   ║
║  Sections identified: [N] sections                                ║
║  First section: [SECTION_NAME]                                    ║
║                                                                   ║
║  ─────────────────────────────────────────────────────────────── ║
║                                                                   ║
║  WHAT'S NEXT                                                      ║
║                                                                   ║
║  Step 2 of 8: Plan Product        ✓ COMPLETE                      ║
║  Step 3 of 8: Design System       ← YOU ARE HERE                  ║
║                                                                   ║
║  Run: /design-system                                              ║
║                                                                   ║
║  This will help you define:                                       ║
║    • Color palette                                                ║
║    • Typography scale                                             ║
║    • Component standards                                          ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```
