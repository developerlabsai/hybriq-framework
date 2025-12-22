---
description: Automatically fix QA issues where possible
argument-hint: [--category category] [--priority level]
---

# QA Fix

Automatically fix identified QA issues where safe to do so.

## Display Header

```
╔══════════════════════════════════════════════════════════════════╗
║                      QA AUTO-FIX                                  ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  This will automatically fix issues that are safe to resolve:     ║
║                                                                   ║
║    [✓] Code style violations                                      ║
║    [✓] Missing TypeScript types (where inferable)                 ║
║    [✓] Accessibility attributes                                   ║
║    [✓] Import organization                                        ║
║    [✓] Missing error handling (basic)                             ║
║                                                                   ║
║  Manual review required for:                                      ║
║    [!] Security vulnerabilities                                   ║
║    [!] Logic changes                                              ║
║    [!] Architecture changes                                       ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Arguments

- `--category`: code-quality | security | accessibility | performance | all
- `--priority`: critical | high | medium | low | all

## Step 1: Load QA Report

Read from latest `qa-reports/audit-*.md` or run `/qa-audit` first.

## Step 2: Categorize Fixable Issues

```
╔══════════════════════════════════════════════════════════════════╗
║  ISSUE CLASSIFICATION                                             ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Auto-Fixable:                                                    ║
║    [✓] 12 code style issues                                       ║
║    [✓] 5 missing TypeScript types                                 ║
║    [✓] 8 accessibility attributes                                 ║
║    [✓] 3 import organization issues                               ║
║    Total: 28 issues                                               ║
║                                                                   ║
║  Requires Review:                                                 ║
║    [!] 3 security issues                                          ║
║    [!] 2 performance optimizations                                ║
║    [!] 1 architecture concern                                     ║
║    Total: 6 issues                                                ║
║                                                                   ║
║  Proceed with auto-fix? (yes/no)                                  ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 3: Apply Fixes

### Code Style Fixes
- Run prettier/eslint --fix
- Fix naming conventions
- Organize imports
- Add missing semicolons

### TypeScript Fixes
- Add explicit return types where inferable
- Replace `any` with proper types where obvious
- Add missing interface properties

### Accessibility Fixes
- Add missing alt attributes
- Add aria-labels to interactive elements
- Fix button elements (div → button)
- Add form labels

### Error Handling Fixes
- Wrap async operations in try-catch
- Add basic error boundaries
- Add null checks

## Step 4: Show Progress

```
╔══════════════════════════════════════════════════════════════════╗
║  APPLYING FIXES                                                   ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  [████████████████████░░░░░░░░░░] 65%                             ║
║                                                                   ║
║  Fixed:                                                           ║
║    [✓] src/components/Button.tsx - Added aria-label               ║
║    [✓] src/hooks/useApi.ts - Added return type                    ║
║    [✓] src/pages/Dashboard.tsx - Fixed import order               ║
║    [>] src/components/Form.tsx - Adding error handling...         ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 5: Verify Fixes

After applying fixes:
1. Run linter to verify no new issues
2. Run tests to verify nothing broke
3. Generate diff for review

```
╔══════════════════════════════════════════════════════════════════╗
║  VERIFICATION                                                     ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Linter:  [✓] No new issues                                       ║
║  Tests:   [✓] All passing                                         ║
║  Build:   [✓] Successful                                          ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 6: Generate Fix Report

Create `qa-reports/fixes-[DATE].md`:

```markdown
# QA Fix Report

**Date:** [TIMESTAMP]

## Summary

| Category | Fixed | Remaining |
|----------|-------|-----------|
| Code Style | [N] | [N] |
| TypeScript | [N] | [N] |
| Accessibility | [N] | [N] |
| Error Handling | [N] | [N] |
| **Total** | **[N]** | **[N]** |

## Files Modified

| File | Changes |
|------|---------|
| [file] | [description] |

## Remaining Manual Fixes

[List issues that require manual attention]

## Verification

- [✓] Linter passed
- [✓] Tests passed
- [✓] Build successful
```

## Display Results

```
╔══════════════════════════════════════════════════════════════════╗
║                    QA FIX COMPLETE                                ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Issues Fixed:     [N]                                            ║
║  Files Modified:   [N]                                            ║
║  Remaining:        [N] (require manual review)                    ║
║                                                                   ║
║  Verification:                                                    ║
║    [✓] Linter passed                                              ║
║    [✓] Tests passed                                               ║
║    [✓] Build successful                                           ║
║                                                                   ║
║  Report: qa-reports/fixes-[DATE].md                               ║
║                                                                   ║
║  ─────────────────────────────────────────────────────────────── ║
║                                                                   ║
║  Next Steps:                                                      ║
║    1. Review changes: git diff                                    ║
║    2. Run tests: npm test                                         ║
║    3. Address remaining manual issues                             ║
║    4. Commit fixes: git commit -m "QA fixes"                      ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```
