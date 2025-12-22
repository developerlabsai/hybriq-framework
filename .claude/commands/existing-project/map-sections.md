---
description: Map existing code to logical feature sections
---

# Map Sections

Identify and confirm logical feature sections in the existing codebase.

## Prerequisites

1. Analysis must be complete
2. Read `specs/architecture/analysis-report.md`
3. Read `.speckit/state.yml` for potential sections

## Display Header

```
╔══════════════════════════════════════════════════════════════════╗
║                      MAP SECTIONS                                 ║
║                      Step 2 of 6                                  ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  We'll identify logical feature sections in your codebase.        ║
║                                                                   ║
║  A "section" is a user-facing feature area, like:                 ║
║    • Authentication (login, register, password reset)             ║
║    • Dashboard (overview, metrics)                                ║
║    • Settings (profile, preferences)                              ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 1: Review Detected Sections

Display sections found during analysis:

```
╔══════════════════════════════════════════════════════════════════╗
║  DETECTED SECTIONS                                                ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Based on your codebase, these sections were identified:          ║
║                                                                   ║
║  [1] auth                                                         ║
║      Files: src/auth/*, src/components/Login.tsx, ...             ║
║      Confidence: High                                             ║
║                                                                   ║
║  [2] dashboard                                                    ║
║      Files: src/pages/dashboard/*, src/components/Dashboard/*     ║
║      Confidence: High                                             ║
║                                                                   ║
║  [3] settings                                                     ║
║      Files: src/pages/settings.tsx, src/api/settings.ts           ║
║      Confidence: Medium                                           ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

Ask: "Are these sections correct? Would you like to add, remove, or rename any?"

## Step 2: Refine Sections

If user wants changes:
- Add new sections
- Remove incorrect sections
- Rename sections
- Adjust file mappings

## Step 3: Map Files to Sections

For each confirmed section, map related files:

```
╔══════════════════════════════════════════════════════════════════╗
║  FILE MAPPING: auth                                               ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Frontend:                                                        ║
║    • src/components/Login.tsx                                     ║
║    • src/components/Register.tsx                                  ║
║    • src/components/ForgotPassword.tsx                            ║
║    • src/pages/auth/login.tsx                                     ║
║    • src/pages/auth/register.tsx                                  ║
║                                                                   ║
║  Backend/API:                                                     ║
║    • src/api/auth.ts                                              ║
║    • src/services/auth.service.ts                                 ║
║                                                                   ║
║  Types:                                                           ║
║    • src/types/auth.ts                                            ║
║                                                                   ║
║  Tests:                                                           ║
║    • src/__tests__/auth.test.ts                                   ║
║                                                                   ║
║  Is this mapping correct? (yes/no/adjust)                         ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 4: Identify Dependencies

Analyze imports to find section dependencies:

```
╔══════════════════════════════════════════════════════════════════╗
║  SECTION DEPENDENCIES                                             ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  auth                                                             ║
║    └── No dependencies (foundational)                             ║
║                                                                   ║
║  dashboard                                                        ║
║    └── Depends on: auth (user context)                            ║
║                                                                   ║
║  settings                                                         ║
║    └── Depends on: auth (user profile)                            ║
║                                                                   ║
║  Recommended order for specification:                             ║
║    1. auth (no dependencies)                                      ║
║    2. dashboard                                                   ║
║    3. settings                                                    ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 5: Create Section Map

Create `specs/architecture/section-map.md`:

```markdown
# Section Map

**Project:** [PROJECT_NAME]
**Created:** [TIMESTAMP]

## Sections Overview

| Section | Files | Dependencies | Priority |
|---------|-------|--------------|----------|
| auth | 10 | None | 1 |
| dashboard | 15 | auth | 2 |
| settings | 8 | auth | 3 |

## Detailed Mappings

### auth
**Description:** User authentication and authorization
**Dependencies:** None

**Files:**
| File | Type | Purpose |
|------|------|---------|
| src/components/Login.tsx | Component | Login form UI |
| src/api/auth.ts | API | Auth API calls |
| ... | ... | ... |

### dashboard
**Description:** Main dashboard and metrics display
**Dependencies:** auth

**Files:**
[Similar table]

### settings
**Description:** User settings and preferences
**Dependencies:** auth

**Files:**
[Similar table]

## Dependency Graph

```
auth (foundational)
  ├── dashboard
  └── settings
```

---
*Generated by SpecKit Framework*
```

## Step 6: Create Section Directories

For each section, create:
- `specs/sections/[section-name]/`
- `specs/sections/[section-name]/planning/`
- `specs/sections/[section-name]/verification/`

## Update State

Update `.speckit/state.yml`:
- Set `current_phase: sections_mapped`
- Update section list with confirmed sections

Update `.speckit/registry.json`:
- Add file mappings for each section
- Add dependency information

## Display Completion

```
╔══════════════════════════════════════════════════════════════════╗
║                    SECTIONS MAPPED                                ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Sections identified: [N]                                         ║
║                                                                   ║
║  Section          Files    Dependencies    Ready                  ║
║  ─────────────────────────────────────────────────────────────── ║
║  auth             10       None            ✓                      ║
║  dashboard        15       auth            ✓                      ║
║  settings         8        auth            ✓                      ║
║                                                                   ║
║  Map: specs/architecture/section-map.md                           ║
║                                                                   ║
║  ─────────────────────────────────────────────────────────────── ║
║                                                                   ║
║  WHAT'S NEXT                                                      ║
║                                                                   ║
║  Step 2 of 6: Map Sections        ✓ COMPLETE                      ║
║  Step 3 of 6: Reverse Spec        ← YOU ARE HERE                  ║
║                                                                   ║
║  First section to specify: auth                                   ║
║                                                                   ║
║  Run: /reverse-spec auth                                          ║
║                                                                   ║
║  This will:                                                       ║
║    • Read all code in the auth section                            ║
║    • Generate a specification from the code                       ║
║    • Document current behavior                                    ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```
