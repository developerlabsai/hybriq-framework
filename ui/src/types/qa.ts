// QA Types for HybrIQ Framework UI

export type Grade = 'A' | 'B' | 'C' | 'D' | 'F'
export type Severity = 'critical' | 'high' | 'medium' | 'low' | 'info'
export type Status = 'pass' | 'warning' | 'fail'

export interface AuditCategory {
  id: string
  name: string
  score: number
  grade: Grade
  issueCount: number
  status: Status
}

export interface AuditReport {
  overallScore: number
  overallGrade: Grade
  categories: AuditCategory[]
  criticalCount: number
  highCount: number
  mediumCount: number
  lowCount: number
  timestamp: string
}

export interface SecurityCheck {
  id: string
  name: string
  code: string // e.g., "A01", "A02"
  status: Status
  findings: number
  description: string
}

export interface SecurityReport {
  owaspCompliance: SecurityCheck[]
  riskSummary: {
    critical: number
    high: number
    medium: number
    low: number
    info: number
  }
  timestamp: string
}

export interface CoverageArea {
  path: string
  statements: number
  coverage: number
  status: Status
}

export interface TestReport {
  overallCoverage: number
  targetCoverage: number
  coverageByArea: CoverageArea[]
  untestedFiles: string[]
  testCount: number
  fileCount: number
  timestamp: string
}

export interface FixResult {
  category: string
  fixed: number
  remaining: number
}

export interface FixReport {
  totalFixed: number
  totalRemaining: number
  filesModified: number
  results: FixResult[]
  linterPassed: boolean
  testsPassed: boolean
  buildPassed: boolean
  timestamp: string
}

// Helper to calculate grade from score
export function getGrade(score: number): Grade {
  if (score >= 90) return 'A'
  if (score >= 80) return 'B'
  if (score >= 70) return 'C'
  if (score >= 60) return 'D'
  return 'F'
}

// Helper to get status from score
export function getStatus(score: number): Status {
  if (score >= 80) return 'pass'
  if (score >= 50) return 'warning'
  return 'fail'
}
