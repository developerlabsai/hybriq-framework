---
description: Fix identified gaps and issues
argument-hint: [section-name] [--priority level]
---

# Remediate

Fix identified gaps and issues from gap analysis.

## Prerequisites

1. Gap analysis must exist for section
2. Read `specs/sections/[section-name]/gap-analysis.md`

## Arguments

- `$1` = section-name
- Optional: `--priority critical|high|medium|all`

## Display Header

```
╔══════════════════════════════════════════════════════════════════╗
║                      REMEDIATION                                  ║
║                      Step 5 of 6                                  ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Section: [SECTION_NAME]                                          ║
║  Priority: [all | high+ | critical only]                          ║
║                                                                   ║
║  Issues to fix: [N]                                               ║
║    Critical: [N]                                                  ║
║    High: [N]                                                      ║
║    Medium: [N]                                                    ║
║    Low: [N]                                                       ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Load Gap Analysis

Read and parse `gap-analysis.md` to get list of issues.

## Remediation Process

For each issue (in priority order):

### Step 1: Announce Issue
```
╔══════════════════════════════════════════════════════════════════╗
║  FIXING: Issue [N] of [Total]                                     ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Title: [Issue Title]                                             ║
║  Severity: [CRITICAL/HIGH/MEDIUM/LOW]                             ║
║  Category: [Category]                                             ║
║  Location: [file:line]                                            ║
║                                                                   ║
║  Problem:                                                         ║
║    [Description of the issue]                                     ║
║                                                                   ║
║  Fix:                                                             ║
║    [Description of the fix to be applied]                         ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

### Step 2: Apply Fix

- Read the relevant file(s)
- Apply the recommended fix
- Follow standards
- Add comments if needed

### Step 3: Write Tests (if applicable)

For each fix that involves functionality:
- Write unit test(s) for the fix
- Ensure the fix doesn't break existing functionality

### Step 4: Verify Fix

- Run related tests
- Check that the issue is resolved
- No new issues introduced

### Step 5: Progress Update
```
╔══════════════════════════════════════════════════════════════════╗
║  FIXED: Issue [N]                                                 ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Changes made:                                                    ║
║    ~ [file] - [description of change]                             ║
║    + [test file] - Added test for [X]                             ║
║                                                                   ║
║  Progress: [X] of [Y] issues fixed                                ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Issue Categories and Fixes

### Spec Alignment Issues
- Add missing functionality
- Remove/refactor extra code
- Fix incorrect behavior

### Standards Violations
- Apply coding style fixes
- Restructure components
- Add error handling
- Fix accessibility issues

### Missing Tests
- Write unit tests
- Write integration tests
- Improve coverage

### Security Issues
- Add input validation
- Fix authentication gaps
- Prevent data exposure
- Fix injection vulnerabilities

### Performance Issues
- Optimize queries
- Add memoization
- Implement lazy loading
- Reduce bundle size

### Code Quality
- Extract duplicated code
- Simplify complex functions
- Add documentation
- Fix TypeScript issues

## Update Gap Analysis

After all fixes, update `gap-analysis.md`:
- Mark fixed issues as resolved
- Update overall score
- Note remaining issues (if any)

## Generate Remediation Report

Create `specs/sections/[section-name]/verification/reports/remediation-report.md`:

```markdown
# Remediation Report: [SECTION_NAME]

**Date:** [TIMESTAMP]
**Issues Addressed:** [N] of [Total]

## Summary

| Category | Fixed | Remaining |
|----------|-------|-----------|
| Spec Alignment | [N] | [N] |
| Standards | [N] | [N] |
| Testing | [N] | [N] |
| Security | [N] | [N] |
| Performance | [N] | [N] |
| Code Quality | [N] | [N] |

## Fixes Applied

### Fix 1: [Issue Title]
**Severity:** [Level]
**Files Changed:**
- `[file]` - [Description]

**Tests Added:**
- `[test file]` - [Description]

### Fix 2: [Issue Title]
[Similar structure]

## Tests Added

| Test File | Coverage |
|-----------|----------|
| [file] | [Components/functions tested] |

## Remaining Issues

[List any issues not addressed and why]

## Before/After Score

| Metric | Before | After |
|--------|--------|-------|
| Overall Score | [X]/100 | [Y]/100 |
| Critical Issues | [N] | [N] |
| Test Coverage | [X]% | [Y]% |

---
*Generated by SpecKit Framework*
```

## Display Completion

```
╔══════════════════════════════════════════════════════════════════╗
║                    REMEDIATION COMPLETE                           ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Section: [SECTION_NAME]                                          ║
║                                                                   ║
║  Results:                                                         ║
║    Issues Fixed:     [N] of [Total]                               ║
║    Tests Added:      [N]                                          ║
║    Files Modified:   [N]                                          ║
║                                                                   ║
║  Score Improvement:  [Before] → [After]                           ║
║                                                                   ║
║  Report: specs/sections/[name]/verification/reports/              ║
║                                                                   ║
║  ─────────────────────────────────────────────────────────────── ║
║                                                                   ║
║  WHAT'S NEXT                                                      ║
║                                                                   ║
║  Step 5 of 6: Remediate           ✓ COMPLETE                      ║
║  Step 6 of 6: Validate            ← YOU ARE HERE                  ║
║                                                                   ║
║  Run: /validate [section-name]                                    ║
║                                                                   ║
║  This will:                                                       ║
║    • Run all tests                                                ║
║    • Verify spec compliance                                       ║
║    • Check standards adherence                                    ║
║    • Generate final compliance report                             ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```
