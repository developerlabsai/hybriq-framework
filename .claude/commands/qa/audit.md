---
description: Run a comprehensive QA audit on a completed application
---

# QA Audit

Run a full quality assurance audit on a completed application.

## Display Header

```
╔══════════════════════════════════════════════════════════════════╗
║                      QA AUDIT                                     ║
║                      Comprehensive Quality Assessment             ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  This audit will analyze:                                         ║
║                                                                   ║
║    [1] Code Quality      - Standards, patterns, maintainability   ║
║    [2] Security          - Vulnerabilities, auth, data exposure   ║
║    [3] Test Coverage     - Missing tests, coverage gaps           ║
║    [4] Performance       - Bottlenecks, optimization needs        ║
║    [5] Accessibility     - WCAG compliance, keyboard nav          ║
║    [6] Documentation     - Code comments, API docs                ║
║                                                                   ║
║  Estimated time: 5-15 minutes depending on codebase size          ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 1: Codebase Scan

Scan the entire codebase to understand:
- Technology stack
- File structure
- Dependencies
- Size metrics

```
╔══════════════════════════════════════════════════════════════════╗
║  SCANNING CODEBASE                                                ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Files scanned:     [N]                                           ║
║  Lines of code:     [N]                                           ║
║  Test files:        [N]                                           ║
║  Dependencies:      [N]                                           ║
║                                                                   ║
║  Tech Stack:                                                      ║
║    Frontend:  [Detected]                                          ║
║    Backend:   [Detected]                                          ║
║    Database:  [Detected]                                          ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 2: Code Quality Analysis

Check against coding standards:

```
╔══════════════════════════════════════════════════════════════════╗
║  CODE QUALITY ANALYSIS                                            ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Naming Conventions:                                              ║
║    [✓] File naming consistent                                     ║
║    [✓] Component naming follows pattern                           ║
║    [⚠] 3 functions with unclear names                             ║
║                                                                   ║
║  Code Organization:                                               ║
║    [✓] Clear directory structure                                  ║
║    [⚠] 2 files exceed 300 lines                                   ║
║    [✗] Duplicate code in 3 locations                              ║
║                                                                   ║
║  TypeScript:                                                      ║
║    [✓] Strict mode enabled                                        ║
║    [⚠] 5 uses of 'any' type                                       ║
║    [✓] Interfaces properly defined                                ║
║                                                                   ║
║  Error Handling:                                                  ║
║    [✓] Try-catch blocks present                                   ║
║    [⚠] 2 unhandled promise rejections                             ║
║    [✗] Generic error messages in 4 places                         ║
║                                                                   ║
║  Score: [X]/100                                                   ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 3: Security Analysis

Check for security vulnerabilities:

```
╔══════════════════════════════════════════════════════════════════╗
║  SECURITY ANALYSIS                                                ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Authentication:                                                  ║
║    [✓] Password hashing implemented                               ║
║    [✓] JWT tokens used correctly                                  ║
║    [⚠] Token expiry set to 7 days (consider shorter)              ║
║                                                                   ║
║  Input Validation:                                                ║
║    [✓] Form validation present                                    ║
║    [⚠] 2 API endpoints missing validation                         ║
║    [✗] SQL query uses string concatenation                        ║
║                                                                   ║
║  Data Exposure:                                                   ║
║    [✓] Passwords not logged                                       ║
║    [⚠] User IDs exposed in URLs                                   ║
║    [✗] API returns sensitive fields                               ║
║                                                                   ║
║  Dependencies:                                                    ║
║    [✓] No critical vulnerabilities                                ║
║    [⚠] 3 packages have minor vulnerabilities                      ║
║    [⚠] 5 packages are outdated                                    ║
║                                                                   ║
║  OWASP Top 10:                                                    ║
║    [✓] A01: Broken Access Control - OK                            ║
║    [⚠] A02: Cryptographic Failures - Review needed                ║
║    [✓] A03: Injection - Protected                                 ║
║    [✓] A04: Insecure Design - OK                                  ║
║    [⚠] A05: Security Misconfiguration - Minor issues              ║
║                                                                   ║
║  Score: [X]/100                                                   ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 4: Test Coverage Analysis

Analyze test coverage:

```
╔══════════════════════════════════════════════════════════════════╗
║  TEST COVERAGE ANALYSIS                                           ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Overall Coverage: [X]%                                           ║
║                                                                   ║
║  By Category:                                                     ║
║    Unit Tests:        [N] tests, [X]% coverage                    ║
║    Integration Tests: [N] tests, [X]% coverage                    ║
║    E2E Tests:         [N] tests                                   ║
║                                                                   ║
║  Coverage by Area:                                                ║
║    ──────────────────────────────────────────────────────────    ║
║    auth/              ████████████████████░░░░  80%               ║
║    dashboard/         ████████████░░░░░░░░░░░░  50%               ║
║    api/               ██████████████████████░░  90%               ║
║    utils/             ████████████████████████  100%              ║
║    components/        ████████░░░░░░░░░░░░░░░░  35%  [!]          ║
║                                                                   ║
║  Missing Test Coverage:                                           ║
║    [!] LoginForm.tsx - No tests                                   ║
║    [!] useAuth hook - No tests                                    ║
║    [!] /api/users endpoint - No integration test                  ║
║    [⚠] Dashboard.tsx - Only snapshot test                         ║
║                                                                   ║
║  Test Quality:                                                    ║
║    [✓] Meaningful assertions                                      ║
║    [⚠] 3 tests only check for "truthy"                            ║
║    [⚠] 2 tests have no assertions                                 ║
║                                                                   ║
║  Score: [X]/100                                                   ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 5: Performance Analysis

Check for performance issues:

```
╔══════════════════════════════════════════════════════════════════╗
║  PERFORMANCE ANALYSIS                                             ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Bundle Size:                                                     ║
║    Main bundle:     [X] KB (target: <250 KB)                      ║
║    Vendor bundle:   [X] KB                                        ║
║    Total:           [X] KB                                        ║
║                                                                   ║
║  Code Splitting:                                                  ║
║    [✓] Route-based splitting enabled                              ║
║    [⚠] 3 large components not lazy-loaded                         ║
║                                                                   ║
║  React Performance:                                               ║
║    [⚠] 5 components missing React.memo                            ║
║    [⚠] useCallback missing in 3 event handlers                    ║
║    [✗] Context provider causes unnecessary re-renders             ║
║                                                                   ║
║  Database Queries:                                                ║
║    [✓] Indexes defined                                            ║
║    [⚠] 2 N+1 query patterns detected                              ║
║    [⚠] Missing pagination on /api/users                           ║
║                                                                   ║
║  API Performance:                                                 ║
║    [✓] Response compression enabled                               ║
║    [⚠] No caching headers on static assets                        ║
║                                                                   ║
║  Score: [X]/100                                                   ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 6: Accessibility Analysis

Check WCAG compliance:

```
╔══════════════════════════════════════════════════════════════════╗
║  ACCESSIBILITY ANALYSIS                                           ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Semantic HTML:                                                   ║
║    [✓] Proper heading hierarchy                                   ║
║    [⚠] 3 buttons using <div> instead of <button>                  ║
║    [✓] Landmarks present (nav, main, footer)                      ║
║                                                                   ║
║  ARIA:                                                            ║
║    [✓] Form labels linked to inputs                               ║
║    [⚠] 5 images missing alt text                                  ║
║    [⚠] Modal missing aria-modal attribute                         ║
║                                                                   ║
║  Keyboard Navigation:                                             ║
║    [✓] All interactive elements focusable                         ║
║    [⚠] Focus trap not implemented in modal                        ║
║    [✗] Dropdown menu not keyboard accessible                      ║
║                                                                   ║
║  Color Contrast:                                                  ║
║    [✓] Text meets AA standard                                     ║
║    [⚠] 2 buttons have low contrast                                ║
║                                                                   ║
║  Screen Reader:                                                   ║
║    [✓] Live regions for notifications                             ║
║    [⚠] Table missing caption/summary                              ║
║                                                                   ║
║  Score: [X]/100                                                   ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Step 7: Generate QA Report

Create `qa-reports/audit-[DATE].md`:

```markdown
# QA Audit Report

**Project:** [PROJECT_NAME]
**Date:** [TIMESTAMP]
**Auditor:** SpecKit QA

## Executive Summary

| Category | Score | Grade | Issues |
|----------|-------|-------|--------|
| Code Quality | [X]/100 | [A-F] | [N] |
| Security | [X]/100 | [A-F] | [N] |
| Test Coverage | [X]/100 | [A-F] | [N] |
| Performance | [X]/100 | [A-F] | [N] |
| Accessibility | [X]/100 | [A-F] | [N] |
| **OVERALL** | **[X]/100** | **[A-F]** | **[N]** |

## Critical Issues (Must Fix)

[List critical issues]

## High Priority Issues

[List high priority issues]

## Recommendations

[Prioritized recommendations]

## Detailed Findings

[Full details from each category]
```

## Display Summary

```
╔══════════════════════════════════════════════════════════════════╗
║                    QA AUDIT COMPLETE                              ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  OVERALL SCORE: [X]/100 (Grade: [A-F])                            ║
║                                                                   ║
║  Category          Score    Grade    Issues                       ║
║  ─────────────────────────────────────────────────────────────── ║
║  Code Quality      [X]/100   [A-F]    [N] issues                  ║
║  Security          [X]/100   [A-F]    [N] issues                  ║
║  Test Coverage     [X]/100   [A-F]    [N] issues                  ║
║  Performance       [X]/100   [A-F]    [N] issues                  ║
║  Accessibility     [X]/100   [A-F]    [N] issues                  ║
║                                                                   ║
║  Critical Issues:  [N]                                            ║
║  High Priority:    [N]                                            ║
║  Medium Priority:  [N]                                            ║
║  Low Priority:     [N]                                            ║
║                                                                   ║
║  Report: qa-reports/audit-[DATE].md                               ║
║                                                                   ║
║  ─────────────────────────────────────────────────────────────── ║
║                                                                   ║
║  NEXT STEPS                                                       ║
║                                                                   ║
║    /qa-fix              Fix issues automatically where possible   ║
║    /qa-report           View detailed report                      ║
║    /qa-security         Deep-dive security analysis               ║
║    /qa-tests            Generate missing tests                    ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```
