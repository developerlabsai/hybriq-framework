---
description: Validate code against specifications and standards
argument-hint: [section-name]
---

# Validate

Final validation of section against spec and standards.

## Prerequisites

1. Remediation should be complete (or skipped)
2. Section has spec.md

## Section Name

Section: `$ARGUMENTS`

If not provided, validate all sections or prompt for selection.

## Display Header

```
╔══════════════════════════════════════════════════════════════════╗
║                      VALIDATION                                   ║
║                      Step 6 of 6                                  ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Section: [SECTION_NAME]                                          ║
║                                                                   ║
║  Running final validation:                                        ║
║    [1] Test suite                                                 ║
║    [2] Spec compliance                                            ║
║    [3] Standards compliance                                       ║
║    [4] Final score                                                ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 1: Run All Tests

```
╔══════════════════════════════════════════════════════════════════╗
║  TEST SUITE                                                       ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Running tests...                                                 ║
║                                                                   ║
║  Results:                                                         ║
║    ✓ Passed:  [N]                                                 ║
║    ✗ Failed:  [N]                                                 ║
║    ○ Skipped: [N]                                                 ║
║                                                                   ║
║  Coverage: [X]%                                                   ║
║                                                                   ║
║  Status: [PASS/FAIL]                                              ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 2: Spec Compliance

Check each requirement from spec.md:

```
╔══════════════════════════════════════════════════════════════════╗
║  SPEC COMPLIANCE                                                  ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Functional Requirements:                                         ║
║    [✓] [Requirement 1]                                            ║
║    [✓] [Requirement 2]                                            ║
║    [✗] [Requirement 3] - Not implemented                          ║
║                                                                   ║
║  Acceptance Criteria:                                             ║
║    [✓] [Criterion 1]                                              ║
║    [✓] [Criterion 2]                                              ║
║                                                                   ║
║  Score: [X]/[Y] requirements met ([Z]%)                           ║
║                                                                   ║
║  Status: [PASS/FAIL]                                              ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 3: Standards Compliance

```
╔══════════════════════════════════════════════════════════════════╗
║  STANDARDS COMPLIANCE                                             ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Global Standards:                                                ║
║    [✓] Coding style                                               ║
║    [✓] Error handling                                             ║
║    [✓] Validation                                                 ║
║                                                                   ║
║  Frontend Standards:                                              ║
║    [✓] Component structure                                        ║
║    [✓] CSS/styling                                                ║
║    [✓] Accessibility                                              ║
║                                                                   ║
║  Backend Standards:                                               ║
║    [✓] API design                                                 ║
║    [✓] Database queries                                           ║
║                                                                   ║
║  Testing Standards:                                               ║
║    [✓] Test coverage adequate                                     ║
║    [✓] Test quality                                               ║
║                                                                   ║
║  Status: [PASS/FAIL]                                              ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 4: Calculate Final Score

```
╔══════════════════════════════════════════════════════════════════╗
║  FINAL SCORE                                                      ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Category          Weight    Score    Weighted                    ║
║  ─────────────────────────────────────────────────────────────── ║
║  Tests             30%       [X]/100  [Y]                         ║
║  Spec Compliance   30%       [X]/100  [Y]                         ║
║  Standards         25%       [X]/100  [Y]                         ║
║  Code Quality      15%       [X]/100  [Y]                         ║
║  ─────────────────────────────────────────────────────────────── ║
║  TOTAL                                [Z]/100                     ║
║                                                                   ║
║  Grade: [A/B/C/D/F]                                               ║
║                                                                   ║
║  Grading Scale:                                                   ║
║    A: 90-100  Excellent                                           ║
║    B: 80-89   Good                                                ║
║    C: 70-79   Acceptable                                          ║
║    D: 60-69   Needs Improvement                                   ║
║    F: <60     Failing                                             ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Generate Compliance Report

Create `specs/sections/[section-name]/verification/reports/compliance-report.md`:

```markdown
# Compliance Report: [SECTION_NAME]

**Date:** [TIMESTAMP]
**Final Score:** [X]/100 ([GRADE])
**Status:** [PASS/FAIL]

## Executive Summary

[Brief summary of compliance status]

## Test Results

| Metric | Value |
|--------|-------|
| Total Tests | [N] |
| Passed | [N] |
| Failed | [N] |
| Coverage | [X]% |

## Spec Compliance

| Requirement | Status |
|-------------|--------|
| [Requirement 1] | ✓ Compliant |
| [Requirement 2] | ✓ Compliant |
| [Requirement 3] | ✗ Non-compliant |

**Compliance Rate:** [X]%

## Standards Compliance

| Standard | Status | Notes |
|----------|--------|-------|
| Coding Style | ✓ | |
| Components | ✓ | |
| Error Handling | ✓ | |
| Accessibility | ⚠ | Minor issues |

## Issues Found

[List any issues discovered during validation]

## Recommendations

[Recommendations for improvement]

## Certification

This section has been validated against:
- [ ] Specification: specs/sections/[name]/spec.md
- [ ] Standards: standards/
- [ ] Acceptance Criteria

**Validator:** SpecKit Framework
**Date:** [TIMESTAMP]

---
*Generated by SpecKit Framework*
```

## Update State

- Set section status to `validated`
- Update overall project status
- Close remaining beads issues

## Display Results

### If PASSED:

```
╔══════════════════════════════════════════════════════════════════╗
║                    VALIDATION PASSED                              ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Section: [SECTION_NAME]                                          ║
║  Final Score: [X]/100 (Grade: [A/B])                              ║
║                                                                   ║
║  ✓ All tests passing                                              ║
║  ✓ Spec requirements met                                          ║
║  ✓ Standards compliant                                            ║
║                                                                   ║
║  Report: specs/sections/[name]/verification/reports/              ║
║                                                                   ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  SECTION COMPLETE                                                 ║
║                                                                   ║
║  [✓] Step 1: Analyze                                              ║
║  [✓] Step 2: Map Sections                                         ║
║  [✓] Step 3: Reverse Spec                                         ║
║  [✓] Step 4: Identify Gaps                                        ║
║  [✓] Step 5: Remediate                                            ║
║  [✓] Step 6: Validate                                             ║
║                                                                   ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  WHAT'S NEXT                                                      ║
║                                                                   ║
║  Remaining sections:                                              ║
║    [ ] [section-2] - Not started                                  ║
║    [ ] [section-3] - Not started                                  ║
║                                                                   ║
║  Run: /reverse-spec [next-section]                                ║
║                                                                   ║
║  Or: /status to see overall progress                              ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

### If FAILED:

```
╔══════════════════════════════════════════════════════════════════╗
║                    VALIDATION FAILED                              ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Section: [SECTION_NAME]                                          ║
║  Final Score: [X]/100 (Grade: [D/F])                              ║
║                                                                   ║
║  Issues:                                                          ║
║    ✗ [N] tests failing                                            ║
║    ✗ [N] requirements not met                                     ║
║    ✗ [N] standards violations                                     ║
║                                                                   ║
║  ─────────────────────────────────────────────────────────────── ║
║                                                                   ║
║  Options:                                                         ║
║                                                                   ║
║    [1] Fix issues and re-validate                                 ║
║        Run: /remediate [section-name]                             ║
║        Then: /validate [section-name]                             ║
║                                                                   ║
║    [2] View detailed report                                       ║
║        File: specs/sections/[name]/verification/reports/          ║
║                                                                   ║
║    [3] Accept current state (not recommended)                     ║
║        Mark as complete with known issues                         ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Project Completion Check

If all sections are validated:

```
╔══════════════════════════════════════════════════════════════════╗
║                    PROJECT COMPLETE                               ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  All sections have been validated!                                ║
║                                                                   ║
║  Section          Score    Grade                                  ║
║  ─────────────────────────────────────────────────────────────── ║
║  auth             95/100   A                                      ║
║  dashboard        88/100   B                                      ║
║  settings         92/100   A                                      ║
║  ─────────────────────────────────────────────────────────────── ║
║  AVERAGE          91/100   A                                      ║
║                                                                   ║
║  The project is now fully under specification control.            ║
║                                                                   ║
║  Artifacts:                                                       ║
║    • specs/ - All specifications                                  ║
║    • standards/ - Coding standards                                ║
║    • .speckit/ - Framework state                                  ║
║                                                                   ║
║  Next steps:                                                      ║
║    • Continue development using /shape-section for new features   ║
║    • Run /validate periodically to maintain compliance            ║
║    • Update specs when requirements change                        ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```
