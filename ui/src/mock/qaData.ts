import type { AuditReport, SecurityReport, TestReport, FixReport } from '@/types/qa'

// Mock audit data
export const mockAuditReport: AuditReport = {
  overallScore: 72,
  overallGrade: 'B',
  categories: [
    { id: 'code-quality', name: 'Code Quality', score: 85, grade: 'A', issueCount: 3, status: 'pass' },
    { id: 'security', name: 'Security', score: 65, grade: 'C', issueCount: 8, status: 'warning' },
    { id: 'tests', name: 'Tests', score: 58, grade: 'D', issueCount: 12, status: 'fail' },
    { id: 'performance', name: 'Performance', score: 78, grade: 'B', issueCount: 5, status: 'pass' },
    { id: 'accessibility', name: 'A11y', score: 70, grade: 'B', issueCount: 7, status: 'warning' },
    { id: 'docs', name: 'Docs', score: 80, grade: 'A', issueCount: 2, status: 'pass' },
  ],
  criticalCount: 3,
  highCount: 8,
  mediumCount: 15,
  lowCount: 12,
  timestamp: new Date().toISOString(),
}

// Mock security data
export const mockSecurityReport: SecurityReport = {
  owaspCompliance: [
    { id: 'a01', code: 'A01', name: 'Broken Access Control', status: 'pass', findings: 0, description: 'Access control mechanisms are properly implemented' },
    { id: 'a02', code: 'A02', name: 'Cryptographic Failures', status: 'warning', findings: 2, description: 'Minor encryption configuration issues' },
    { id: 'a03', code: 'A03', name: 'Injection', status: 'pass', findings: 0, description: 'No injection vulnerabilities detected' },
    { id: 'a04', code: 'A04', name: 'Insecure Design', status: 'warning', findings: 1, description: 'Consider adding rate limiting' },
    { id: 'a05', code: 'A05', name: 'Security Misconfiguration', status: 'fail', findings: 3, description: 'Debug mode enabled, missing security headers' },
    { id: 'a06', code: 'A06', name: 'Vulnerable Components', status: 'warning', findings: 5, description: '5 outdated dependencies with known vulnerabilities' },
    { id: 'a07', code: 'A07', name: 'Authentication Failures', status: 'pass', findings: 0, description: 'Authentication properly implemented' },
    { id: 'a08', code: 'A08', name: 'Data Integrity Failures', status: 'pass', findings: 0, description: 'Data integrity checks in place' },
    { id: 'a09', code: 'A09', name: 'Logging & Monitoring', status: 'warning', findings: 1, description: 'Consider adding more audit logging' },
    { id: 'a10', code: 'A10', name: 'SSRF', status: 'pass', findings: 0, description: 'No SSRF vulnerabilities detected' },
  ],
  riskSummary: {
    critical: 1,
    high: 3,
    medium: 5,
    low: 3,
    info: 2,
  },
  timestamp: new Date().toISOString(),
}

// Mock test coverage data
export const mockTestReport: TestReport = {
  overallCoverage: 58,
  targetCoverage: 80,
  coverageByArea: [
    { path: 'src/components/', statements: 450, coverage: 45, status: 'fail' },
    { path: 'src/hooks/', statements: 120, coverage: 30, status: 'fail' },
    { path: 'src/api/', statements: 200, coverage: 85, status: 'pass' },
    { path: 'src/utils/', statements: 80, coverage: 100, status: 'pass' },
    { path: 'src/pages/', statements: 300, coverage: 55, status: 'warning' },
    { path: 'src/services/', statements: 150, coverage: 70, status: 'warning' },
  ],
  untestedFiles: [
    'src/components/LoginForm.tsx',
    'src/hooks/useAuth.ts',
    'src/components/Dashboard/Charts.tsx',
    'src/hooks/useApi.ts',
  ],
  testCount: 87,
  fileCount: 24,
  timestamp: new Date().toISOString(),
}

// Mock fix report data
export const mockFixReport: FixReport = {
  totalFixed: 28,
  totalRemaining: 6,
  filesModified: 15,
  results: [
    { category: 'Code Style', fixed: 12, remaining: 0 },
    { category: 'TypeScript', fixed: 5, remaining: 2 },
    { category: 'Accessibility', fixed: 8, remaining: 1 },
    { category: 'Error Handling', fixed: 3, remaining: 3 },
  ],
  linterPassed: true,
  testsPassed: true,
  buildPassed: true,
  timestamp: new Date().toISOString(),
}
