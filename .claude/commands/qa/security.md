---
description: Deep security analysis based on OWASP Top 10 and best practices
---

# Security Audit

Comprehensive security analysis of the application.

## Display Header

```
╔══════════════════════════════════════════════════════════════════╗
║                      SECURITY AUDIT                               ║
║                      Deep Security Analysis                       ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  Analyzing against:                                               ║
║    • OWASP Top 10 (2021)                                          ║
║    • CWE/SANS Top 25                                              ║
║    • Security best practices                                      ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```

## Analysis Categories

### A01: Broken Access Control

Check for:
- Missing authorization checks
- IDOR vulnerabilities
- Privilege escalation paths
- CORS misconfigurations
- Direct object references

```
Scanning for access control issues...

Files to check:
- API routes and middleware
- Protected page components
- Role-based access logic
```

### A02: Cryptographic Failures

Check for:
- Weak encryption algorithms
- Hardcoded secrets
- Insecure password storage
- Missing HTTPS enforcement
- Sensitive data in logs

```
Scanning for cryptographic issues...

Files to check:
- Auth implementation
- Environment variables
- API keys and secrets
- Database connections
```

### A03: Injection

Check for:
- SQL injection
- NoSQL injection
- Command injection
- XSS vulnerabilities
- Template injection

```
Scanning for injection vulnerabilities...

Patterns to detect:
- String concatenation in queries
- Unescaped user input in HTML
- eval() or similar functions
- Dynamic command execution
```

### A04: Insecure Design

Check for:
- Missing rate limiting
- No account lockout
- Weak password requirements
- Missing CAPTCHA
- Insecure password recovery

### A05: Security Misconfiguration

Check for:
- Debug mode in production
- Default credentials
- Unnecessary features enabled
- Missing security headers
- Verbose error messages

### A06: Vulnerable Components

Check for:
- Known vulnerabilities in dependencies
- Outdated packages
- Unmaintained libraries

```bash
# Run npm audit or equivalent
npm audit --json
```

### A07: Authentication Failures

Check for:
- Weak password policies
- Missing MFA support
- Session fixation
- Insecure session management
- Credential stuffing protection

### A08: Data Integrity Failures

Check for:
- Missing integrity checks
- Insecure deserialization
- Untrusted data sources

### A09: Logging & Monitoring

Check for:
- Missing audit logs
- Sensitive data in logs
- No alerting mechanism
- Insufficient logging

### A10: SSRF

Check for:
- Unvalidated URLs
- Internal network access
- Cloud metadata access

## Generate Security Report

Create `qa-reports/security-[DATE].md`:

```markdown
# Security Audit Report

**Date:** [TIMESTAMP]
**Standard:** OWASP Top 10 (2021)

## Risk Summary

| Risk Level | Count |
|------------|-------|
| Critical | [N] |
| High | [N] |
| Medium | [N] |
| Low | [N] |
| Info | [N] |

## OWASP Top 10 Compliance

| Category | Status | Findings |
|----------|--------|----------|
| A01: Broken Access Control | [PASS/FAIL] | [N] |
| A02: Cryptographic Failures | [PASS/FAIL] | [N] |
| A03: Injection | [PASS/FAIL] | [N] |
| A04: Insecure Design | [PASS/FAIL] | [N] |
| A05: Security Misconfiguration | [PASS/FAIL] | [N] |
| A06: Vulnerable Components | [PASS/FAIL] | [N] |
| A07: Authentication Failures | [PASS/FAIL] | [N] |
| A08: Data Integrity Failures | [PASS/FAIL] | [N] |
| A09: Logging & Monitoring | [PASS/FAIL] | [N] |
| A10: SSRF | [PASS/FAIL] | [N] |

## Critical Findings

[Detailed findings with remediation steps]

## Remediation Priority

1. [Most critical first]
2. [...]
```

## Display Results

```
╔══════════════════════════════════════════════════════════════════╗
║                    SECURITY AUDIT COMPLETE                        ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                   ║
║  OWASP Top 10 Compliance:                                         ║
║                                                                   ║
║    A01: Broken Access Control      [✓/⚠/✗]                        ║
║    A02: Cryptographic Failures     [✓/⚠/✗]                        ║
║    A03: Injection                  [✓/⚠/✗]                        ║
║    A04: Insecure Design            [✓/⚠/✗]                        ║
║    A05: Security Misconfiguration  [✓/⚠/✗]                        ║
║    A06: Vulnerable Components      [✓/⚠/✗]                        ║
║    A07: Authentication Failures    [✓/⚠/✗]                        ║
║    A08: Data Integrity Failures    [✓/⚠/✗]                        ║
║    A09: Logging & Monitoring       [✓/⚠/✗]                        ║
║    A10: SSRF                       [✓/⚠/✗]                        ║
║                                                                   ║
║  Risk Summary:                                                    ║
║    [!] Critical:  [N]                                             ║
║    [▲] High:      [N]                                             ║
║    [●] Medium:    [N]                                             ║
║    [○] Low:       [N]                                             ║
║                                                                   ║
║  Report: qa-reports/security-[DATE].md                            ║
║                                                                   ║
╚══════════════════════════════════════════════════════════════════╝
```
