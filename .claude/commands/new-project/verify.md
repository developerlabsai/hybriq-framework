---
description: Verify implementation against specification and standards
argument-hint: [section-name]
---

# Verify Implementation

Verify that implementation meets specification and standards.

## Prerequisites

1. Implementation must be complete for section
2. Section status should be `implemented`

## Section Name

Section: `$ARGUMENTS`

If not provided, use `active_section` from state.

## Display Header

```
╔══════════════════════════════════════════════════════════════════╗
║                      VERIFICATION                                 ║
║                      Step 8 of 8                                  ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Section: [SECTION_NAME]                                          ║
║                                                                   ║
║  Running verification:                                            ║
║    [1] Test execution                                             ║
║    [2] Acceptance criteria check                                  ║
║    [3] Standards compliance                                       ║
║    [4] UI verification (if applicable)                            ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 1: Run Tests

```
╔══════════════════════════════════════════════════════════════════╗
║  RUNNING TESTS                                                    ║
╠══════════════════════════════════════════════════════════════════╣
```

Execute test command based on tech stack:
- `npm test` / `npm run test`
- `pytest`
- `go test`
- etc.

Report results:
```
║                                                                   ║
║  Test Results:                                                    ║
║    ✓ Passed: [N]                                                  ║
║    ✗ Failed: [N]                                                  ║
║    ○ Skipped: [N]                                                 ║
║                                                                   ║
║  Status: [PASS/FAIL]                                              ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

If tests fail, stop and report failures.

## Step 2: Acceptance Criteria Check

Read `specs/sections/[section-name]/spec.md` and check each acceptance criterion:

```
╔══════════════════════════════════════════════════════════════════╗
║  ACCEPTANCE CRITERIA                                              ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Feature: [Feature Name]                                          ║
║    [✓] Criterion 1 - Verified                                     ║
║    [✓] Criterion 2 - Verified                                     ║
║    [✗] Criterion 3 - NOT MET                                      ║
║                                                                   ║
║  Feature: [Feature Name]                                          ║
║    [✓] Criterion 1 - Verified                                     ║
║    [✓] Criterion 2 - Verified                                     ║
║                                                                   ║
║  General:                                                         ║
║    [✓] All UI uses design system components                       ║
║    [✓] Responsive on mobile, tablet, desktop                      ║
║    [✓] Accessible (keyboard, screen reader)                       ║
║    [✓] Error states handled                                       ║
║    [✓] Loading states implemented                                 ║
║                                                                   ║
║  Status: [X]/[Y] criteria met                                     ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 3: Standards Compliance

Check code against relevant standards:

```
╔══════════════════════════════════════════════════════════════════╗
║  STANDARDS COMPLIANCE                                             ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Coding Style (standards/global/coding-style.md):                 ║
║    [✓] Naming conventions followed                                ║
║    [✓] Proper formatting                                          ║
║    [✓] No code duplication                                        ║
║                                                                   ║
║  Components (standards/frontend/components.md):                   ║
║    [✓] Single responsibility                                      ║
║    [✓] Props properly typed                                       ║
║    [✓] State management correct                                   ║
║                                                                   ║
║  Error Handling (standards/global/error-handling.md):             ║
║    [✓] All errors caught                                          ║
║    [✓] User-friendly messages                                     ║
║    [✓] Errors logged                                              ║
║                                                                   ║
║  Status: COMPLIANT                                                ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 4: UI Verification (if applicable)

If section has UI:

```
╔══════════════════════════════════════════════════════════════════╗
║  UI VERIFICATION                                                  ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Screenshots captured:                                            ║
║    • [screenshot-1.png] - Main view                               ║
║    • [screenshot-2.png] - Empty state                             ║
║    • [screenshot-3.png] - Error state                             ║
║                                                                   ║
║  Design System Compliance:                                        ║
║    [✓] Uses defined color tokens                                  ║
║    [✓] Uses typography scale                                      ║
║    [✓] Uses standard components                                   ║
║    [✓] Proper spacing (8px grid)                                  ║
║                                                                   ║
║  Responsive:                                                      ║
║    [✓] Mobile (< 640px)                                           ║
║    [✓] Tablet (640px - 1024px)                                    ║
║    [✓] Desktop (> 1024px)                                         ║
║                                                                   ║
║  Accessibility:                                                   ║
║    [✓] Keyboard navigable                                         ║
║    [✓] Focus indicators visible                                   ║
║    [✓] ARIA labels present                                        ║
║    [✓] Color contrast sufficient                                  ║
║                                                                   ║
║  Status: VERIFIED                                                 ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Generate Verification Report

Create `specs/sections/[section-name]/verification/reports/verification-report.md`:

```markdown
# Verification Report: [SECTION_NAME]

**Date:** [TIMESTAMP]
**Status:** [PASSED/FAILED]

## Summary

| Category | Status | Score |
|----------|--------|-------|
| Tests | [PASS/FAIL] | [X]/[Y] |
| Acceptance Criteria | [PASS/FAIL] | [X]/[Y] |
| Standards Compliance | [PASS/FAIL] | [X]/[Y] |
| UI Verification | [PASS/FAIL] | [X]/[Y] |

**Overall:** [PASSED/FAILED]

## Test Results

[Detailed test output]

## Acceptance Criteria

[List each criterion with status]

## Standards Compliance

[List each check with status]

## UI Verification

[Screenshots and findings]

## Issues Found

[List any issues that need attention]

## Recommendations

[Any recommendations for improvement]

---
*Generated: [TIMESTAMP]*
```

## Handle Failures

If verification fails:

```
╔══════════════════════════════════════════════════════════════════╗
║                    VERIFICATION FAILED                            ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Issues found:                                                    ║
║                                                                   ║
║    [1] [Issue description]                                        ║
║        Location: [file:line]                                      ║
║        Fix: [Suggested fix]                                       ║
║                                                                   ║
║    [2] [Issue description]                                        ║
║        Location: [file:line]                                      ║
║        Fix: [Suggested fix]                                       ║
║                                                                   ║
║  ─────────────────────────────────────────────────────────────── ║
║                                                                   ║
║  Options:                                                         ║
║    [1] Fix issues now                                             ║
║    [2] Create tasks for fixes and continue                        ║
║    [3] View detailed report                                       ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Update State

After successful verification:
- Set section status to `verified`
- Update roadmap with completion
- Close any remaining beads issues

## Display Completion

```
╔══════════════════════════════════════════════════════════════════╗
║                    SECTION COMPLETE                               ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Section: [SECTION_NAME]                                          ║
║  Status: VERIFIED ✓                                               ║
║                                                                   ║
║  All checks passed:                                               ║
║    ✓ Tests passing                                                ║
║    ✓ Acceptance criteria met                                      ║
║    ✓ Standards compliant                                          ║
║    ✓ UI verified                                                  ║
║                                                                   ║
║  Report: specs/sections/[name]/verification/reports/              ║
║                                                                   ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  SECTION WORKFLOW COMPLETE                                        ║
║                                                                   ║
║  [✓] Step 4: Shape Section                                        ║
║  [✓] Step 5: Write Spec                                           ║
║  [✓] Step 6: Create Tasks                                         ║
║  [✓] Step 7: Implement                                            ║
║  [✓] Step 8: Verify                                               ║
║                                                                   ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  WHAT'S NEXT                                                      ║
║                                                                   ║
║  Remaining sections from roadmap:                                 ║
║    [ ] [section-2]                                                ║
║    [ ] [section-3]                                                ║
║                                                                   ║
║  Run: /shape-section [next-section]                               ║
║                                                                   ║
║  Or: /status to see overall progress                              ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```
