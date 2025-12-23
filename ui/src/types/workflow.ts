// Workflow types for HybrIQ Framework UI

export type WorkflowType = 'new' | 'existing' | 'qa'

export interface WorkflowConfig {
  id: WorkflowType
  title: string
  description: string
  phases: Phase[]
}

export interface Phase {
  id: string
  title: string
  path: string
  completed?: boolean
}

// New Project Workflow Phases
export const NEW_PROJECT_PHASES: Phase[] = [
  { id: 'product', title: 'Product', path: '/new/product' },
  { id: 'design', title: 'Design', path: '/new/design-system' },
  { id: 'sections', title: 'Sections', path: '/new/sections' },
  { id: 'export', title: 'Export', path: '/new/export' },
]

// Existing Project Workflow Phases
export const EXISTING_PROJECT_PHASES: Phase[] = [
  { id: 'analyze', title: 'Analyze', path: '/existing/analyze' },
  { id: 'map', title: 'Map', path: '/existing/sections' },
  { id: 'specs', title: 'Specs', path: '/existing/specs' },
  { id: 'gaps', title: 'Gaps', path: '/existing/gaps' },
  { id: 'remediate', title: 'Remediate', path: '/existing/remediate' },
  { id: 'validate', title: 'Validate', path: '/existing/validate' },
]

// QA Workflow Phases
export const QA_PHASES: Phase[] = [
  { id: 'audit', title: 'Audit', path: '/qa/audit' },
  { id: 'security', title: 'Security', path: '/qa/security' },
  { id: 'tests', title: 'Tests', path: '/qa/tests' },
  { id: 'fix', title: 'Fix', path: '/qa/fix' },
  { id: 'feedback', title: 'Feedback', path: '/qa/feedback' },
]

export const WORKFLOW_CONFIGS: Record<WorkflowType, WorkflowConfig> = {
  new: {
    id: 'new',
    title: 'New Project',
    description: 'Build from scratch with specs',
    phases: NEW_PROJECT_PHASES,
  },
  existing: {
    id: 'existing',
    title: 'Existing Project',
    description: 'Bring under spec control',
    phases: EXISTING_PROJECT_PHASES,
  },
  qa: {
    id: 'qa',
    title: 'QA Audit',
    description: 'Quality check completed apps',
    phases: QA_PHASES,
  },
}
