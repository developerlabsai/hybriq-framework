---
description: Gather requirements for a feature section through Q&A
argument-hint: [section-name]
---

# Shape Section

Gather detailed requirements for a section through structured Q&A.

## Prerequisites

1. Design system must be complete
2. Section must exist in roadmap
3. Argument `$ARGUMENTS` should contain section name

## Extract Section Name

Section name is: `$ARGUMENTS`

If no section name provided, read roadmap and suggest the next pending section.

## Create Section Directory

Create:
- `specs/sections/[section-name]/planning/`
- `specs/sections/[section-name]/planning/visuals/`
- `specs/sections/[section-name]/verification/`
- `specs/sections/[section-name]/verification/screenshots/`

## Display Header

```
╔══════════════════════════════════════════════════════════════════╗
║                      SHAPE SECTION                                ║
║                      Step 4 of 8                                  ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Section: [SECTION_NAME]                                          ║
║                                                                   ║
║  We'll gather requirements through a conversation:                ║
║    [1] Initial idea capture                                       ║
║    [2] Clarifying questions (4-8 questions)                       ║
║    [3] Visual references (optional)                               ║
║    [4] Existing code patterns (if any)                            ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 1: Initial Idea Capture

Ask: "Describe what the [section-name] section should do. What's the main purpose and what should users be able to accomplish?"

Save response to `specs/sections/[section-name]/planning/initialization.md`:

```markdown
# Section: [SECTION_NAME]

## Initial Idea
[User's response]

---
*Captured: [TIMESTAMP]*
```

## Step 2: Clarifying Questions

Based on the initial idea, generate 4-8 targeted questions. Examples:

For an "auth" section:
1. "What authentication methods should be supported? (email/password, social login, SSO)"
2. "Should there be a 'remember me' option?"
3. "What happens after successful login? (redirect where?)"
4. "Should users be able to reset their password?"
5. "Any special security requirements? (2FA, rate limiting)"

For a "dashboard" section:
1. "What key metrics/data should be displayed?"
2. "Should data refresh automatically or on demand?"
3. "What time ranges should be available? (today, week, month)"
4. "Are there quick actions users should access from here?"
5. "Should there be any charts or visualizations?"

After each answer, ask follow-ups if needed (max 1-2 follow-ups per question).

## Step 3: Visual References

Ask: "Do you have any visual references, mockups, or wireframes for this section? (yes/no)"

If yes:
1. Ask them to place files in `specs/sections/[section-name]/planning/visuals/`
2. Wait for confirmation
3. Read and analyze any images in that folder
4. Document visual insights

If no:
Continue to next step.

## Step 4: Existing Code Patterns

Search the codebase for similar patterns:

```bash
# Look for related files
find . -name "*.tsx" -o -name "*.ts" | xargs grep -l "[section-related-terms]"
```

If patterns found, document them. If not, note that this is new functionality.

## Create Requirements Document

Create `specs/sections/[section-name]/planning/requirements.md`:

```markdown
# Requirements: [SECTION_NAME]

## Initial Description
[From initialization.md]

## Requirements Discussion

### Question 1: [Question]
**Answer:** [User's answer]

### Question 2: [Question]
**Answer:** [User's answer]

[Continue for all questions]

## Visual Assets

### Files Provided
[List any files in visuals/ folder, or "None provided"]

### Visual Insights
[Analysis of any mockups, or "N/A"]

## Existing Code Patterns

### Related Code Found
[List any related files/patterns, or "None - new functionality"]

## Requirements Summary

### Functional Requirements
- [Requirement 1]
- [Requirement 2]
- [...]

### User Actions
- [Action 1]
- [Action 2]
- [...]

### Data Requirements
- [Data needed]
- [...]

### Scope Boundaries

**In Scope:**
- [What will be built]

**Out of Scope:**
- [What will NOT be built]

---
*Created: [TIMESTAMP]*
*Status: Ready for specification*
```

## Update State

Update `.speckit/state.yml`:
- Set `current_phase: section_shaping`
- Set `active_section: [section-name]`
- Add section to `phases.section_specification.sections.[section-name]`
- Set section status to `shaping_complete`

## Display Completion

```
╔══════════════════════════════════════════════════════════════════╗
║                    SECTION SHAPED                                 ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Section: [SECTION_NAME]                                          ║
║                                                                   ║
║  Created:                                                         ║
║    ✓ specs/sections/[name]/planning/initialization.md             ║
║    ✓ specs/sections/[name]/planning/requirements.md               ║
║                                                                   ║
║  Requirements gathered:                                           ║
║    • [N] functional requirements                                  ║
║    • [N] user actions identified                                  ║
║    • [N] items marked out of scope                                ║
║                                                                   ║
║  ─────────────────────────────────────────────────────────────── ║
║                                                                   ║
║  WHAT'S NEXT                                                      ║
║                                                                   ║
║  Step 4 of 8: Shape Section       ✓ COMPLETE                      ║
║  Step 5 of 8: Write Spec          ← YOU ARE HERE                  ║
║                                                                   ║
║  Run: /write-spec [section-name]                                  ║
║                                                                   ║
║  This will:                                                       ║
║    • Create a comprehensive specification                         ║
║    • Define acceptance criteria                                   ║
║    • Document technical approach                                  ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```
