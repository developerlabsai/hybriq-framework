/**
 * Data Service Layer
 * Provides abstraction for data fetching in mock vs live mode
 */

import type { AuditReport, SecurityReport, TestReport, FixReport } from '@/types/qa'
import { mockAuditReport, mockSecurityReport, mockTestReport, mockFixReport } from '@/mock/qaData'

// Command server configuration - use environment variable with fallback
const COMMAND_SERVER_URL = import.meta.env.VITE_COMMAND_SERVER_URL || 'http://localhost:3002'

// Types for project data
export interface ProjectState {
  workflow: 'new-project' | 'existing-project' | null
  currentPhase: string
  projectName: string | null
  initialized: boolean
}

export interface ProductData {
  hasVision: boolean
  hasRoadmap: boolean
  hasTechStack: boolean
  vision: {
    name: string
    description: string
    problems: string[]
  } | null
  roadmap: Array<{ id: string; title: string; priority: number }>
  techStack: {
    frontend: string | null
    backend: string | null
    database: string | null
    styling: string | null
  } | null
}

export interface DesignSystemData {
  hasColors: boolean
  hasTypography: boolean
  hasComponents: boolean
  colors: Record<string, string> | null
  typography: {
    heading: string
    body: string
    mono: string
  } | null
  components: string[]
}

export interface Section {
  id: string
  title: string
  description: string
  status: 'pending' | 'shaping' | 'spec_written' | 'tasks_created' | 'implementing' | 'implemented' | 'verified'
  files?: string[]
  fileCount?: number
}

export interface SectionDetail {
  id: string
  title: string
  status: string
  steps: {
    shape: { complete: boolean; hasRequirements: boolean }
    spec: { complete: boolean; hasSpec: boolean }
    tasks: { complete: boolean; taskCount: number; completedTasks: number }
    implement: { complete: boolean; progress: number }
    verify: { complete: boolean }
  }
}

export interface AnalysisData {
  analyzed: boolean
  stats: {
    files: number
    lines: number
    components: number
    routes: number
  }
  techStack: Record<string, string>
}

export interface CommandResult {
  success: boolean
  commandId?: string
  exitCode?: number
  stdout?: string
  stderr?: string
  error?: string
}

// Mock data definitions
const mockProductData: ProductData = {
  hasVision: true,
  hasRoadmap: true,
  hasTechStack: false,
  vision: {
    name: 'StackGTM',
    description: 'AI-powered go-to-market platform for SaaS startups',
    problems: ['Manual GTM processes', 'Disconnected tools', 'No AI assistance'],
  },
  roadmap: [
    { id: 'auth', title: 'Authentication', priority: 1 },
    { id: 'dashboard', title: 'Dashboard', priority: 2 },
    { id: 'campaigns', title: 'Campaigns', priority: 3 },
  ],
  techStack: null,
}

const mockDesignSystemData: DesignSystemData = {
  hasColors: true,
  hasTypography: true,
  hasComponents: false,
  colors: {
    primary: '#1C1917',
    secondary: '#65A30D',
    accent: '#0D9488',
  },
  typography: {
    heading: 'DM Sans',
    body: 'DM Sans',
    mono: 'IBM Plex Mono',
  },
  components: [],
}

const mockSections: Section[] = [
  { id: 'auth', title: 'Authentication', description: 'User login, registration, password reset', status: 'verified' },
  { id: 'dashboard', title: 'Dashboard', description: 'Main overview with metrics and charts', status: 'implementing' },
  { id: 'campaigns', title: 'Campaigns', description: 'Create and manage marketing campaigns', status: 'spec_written' },
  { id: 'analytics', title: 'Analytics', description: 'Performance tracking and reporting', status: 'pending' },
]

const mockSectionDetail: SectionDetail = {
  id: 'auth',
  title: 'Authentication',
  status: 'implementing',
  steps: {
    shape: { complete: true, hasRequirements: true },
    spec: { complete: true, hasSpec: true },
    tasks: { complete: true, taskCount: 5, completedTasks: 3 },
    implement: { complete: false, progress: 60 },
    verify: { complete: false },
  },
}

const mockAnalysisData: AnalysisData = {
  analyzed: true,
  stats: {
    files: 127,
    lines: 15420,
    components: 34,
    routes: 12,
  },
  techStack: {
    frontend: 'React 18 + TypeScript',
    styling: 'Tailwind CSS',
    backend: 'Next.js API Routes',
    database: 'PostgreSQL + Prisma',
  },
}

const mockExistingSections: Section[] = [
  {
    id: 'auth',
    title: 'Authentication',
    description: 'User authentication system',
    status: 'pending',
    files: ['src/auth/*', 'src/pages/login.tsx', 'src/pages/register.tsx'],
    fileCount: 8,
  },
  {
    id: 'dashboard',
    title: 'Dashboard',
    description: 'Main dashboard views',
    status: 'pending',
    files: ['src/pages/dashboard/*', 'src/components/charts/*'],
    fileCount: 12,
  },
  {
    id: 'users',
    title: 'User Management',
    description: 'User CRUD operations',
    status: 'pending',
    files: ['src/pages/users/*', 'src/api/users/*'],
    fileCount: 6,
  },
]

// Command execution listeners
type CommandListener = (event: CommandEvent) => void

interface CommandEvent {
  type: 'start' | 'output' | 'end' | 'error'
  commandId: string
  data?: string
  exitCode?: number
  error?: string
}

/**
 * Data Service class that handles mock vs live data fetching
 */
class DataService {
  private isMockMode: boolean = true
  private ws: WebSocket | null = null
  private listeners: Set<CommandListener> = new Set()
  private serverAvailable: boolean = false

  constructor() {
    // Check if command server is available
    this.checkServerHealth()
  }

  private async checkServerHealth(): Promise<boolean> {
    try {
      const response = await fetch(`${COMMAND_SERVER_URL}/health`, {
        method: 'GET',
        signal: AbortSignal.timeout(2000)
      })
      this.serverAvailable = response.ok
      if (this.serverAvailable) {
        this.connectWebSocket()
      }
      return this.serverAvailable
    } catch {
      this.serverAvailable = false
      return false
    }
  }

  private connectWebSocket() {
    if (this.ws?.readyState === WebSocket.OPEN) return

    try {
      this.ws = new WebSocket(`ws://localhost:3002`)

      this.ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data)
          const commandEvent: CommandEvent = {
            type: data.type?.includes('start') ? 'start' :
                  data.type?.includes('end') ? 'end' :
                  data.type?.includes('error') ? 'error' : 'output',
            commandId: data.commandId,
            data: data.data,
            exitCode: data.exitCode,
            error: data.error,
          }
          this.listeners.forEach(listener => listener(commandEvent))
        } catch (e) {
          console.error('Failed to parse WebSocket message:', e)
        }
      }

      this.ws.onclose = () => {
        this.ws = null
        // Try to reconnect after 5 seconds
        setTimeout(() => this.checkServerHealth(), 5000)
      }

      this.ws.onerror = () => {
        this.ws?.close()
      }
    } catch (e) {
      console.error('Failed to connect WebSocket:', e)
    }
  }

  // Subscribe to command events
  onCommandEvent(listener: CommandListener): () => void {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  setMode(mock: boolean) {
    this.isMockMode = mock
    if (!mock) {
      this.checkServerHealth()
    }
  }

  getMode(): boolean {
    return this.isMockMode
  }

  isServerAvailable(): boolean {
    return this.serverAvailable
  }

  // Product Planning
  async getProductData(): Promise<ProductData> {
    if (this.isMockMode) {
      return mockProductData
    }
    // TODO: Live mode - read from specs/product/
    return mockProductData
  }

  async updateVision(data: ProductData['vision']): Promise<void> {
    if (this.isMockMode) {
      console.log('[Mock] Would update vision:', data)
      return
    }
    // TODO: Live mode - write to specs/product/vision.md
  }

  async updateRoadmap(data: ProductData['roadmap']): Promise<void> {
    if (this.isMockMode) {
      console.log('[Mock] Would update roadmap:', data)
      return
    }
    // TODO: Live mode - write to specs/product/roadmap.md
  }

  async updateTechStack(data: ProductData['techStack']): Promise<void> {
    if (this.isMockMode) {
      console.log('[Mock] Would update tech stack:', data)
      return
    }
    // TODO: Live mode - write to specs/product/tech-stack.md
  }

  // Design System
  async getDesignSystemData(): Promise<DesignSystemData> {
    if (this.isMockMode) {
      return mockDesignSystemData
    }
    // TODO: Live mode - read from specs/design-system/
    return mockDesignSystemData
  }

  async updateColors(data: DesignSystemData['colors']): Promise<void> {
    if (this.isMockMode) {
      console.log('[Mock] Would update colors:', data)
      return
    }
    // TODO: Live mode - write to specs/design-system/tokens.md
  }

  async updateTypography(data: DesignSystemData['typography']): Promise<void> {
    if (this.isMockMode) {
      console.log('[Mock] Would update typography:', data)
      return
    }
    // TODO: Live mode - write to specs/design-system/tokens.md
  }

  async updateComponents(data: string[]): Promise<void> {
    if (this.isMockMode) {
      console.log('[Mock] Would update components:', data)
      return
    }
    // TODO: Live mode - write to specs/design-system/components.md
  }

  // Sections (New Project)
  async getSections(): Promise<Section[]> {
    if (this.isMockMode) {
      return mockSections
    }
    // TODO: Live mode - read from .speckit/state.yml
    return mockSections
  }

  async getSectionDetail(sectionId: string): Promise<SectionDetail> {
    if (this.isMockMode) {
      return { ...mockSectionDetail, id: sectionId, title: sectionId.charAt(0).toUpperCase() + sectionId.slice(1) }
    }
    // TODO: Live mode - read from specs/sections/[sectionId]/
    return { ...mockSectionDetail, id: sectionId }
  }

  async addSection(section: Omit<Section, 'status'>): Promise<Section> {
    if (this.isMockMode) {
      console.log('[Mock] Would add section:', section)
      return { ...section, status: 'pending' }
    }
    // TODO: Live mode - update .speckit/state.yml and create section directory
    return { ...section, status: 'pending' }
  }

  // Existing Project Analysis
  async getAnalysisData(): Promise<AnalysisData> {
    if (this.isMockMode) {
      return mockAnalysisData
    }
    // TODO: Live mode - read from specs/sections/[section]/analysis-report.md
    return mockAnalysisData
  }

  async runAnalysis(): Promise<AnalysisData> {
    if (this.isMockMode) {
      console.log('[Mock] Would run codebase analysis')
      return mockAnalysisData
    }
    // TODO: Live mode - trigger /analyze-project command
    return mockAnalysisData
  }

  // Existing Project Sections
  async getExistingSections(): Promise<Section[]> {
    if (this.isMockMode) {
      return mockExistingSections
    }
    // TODO: Live mode - read from .speckit/state.yml
    return mockExistingSections
  }

  // QA Reports
  async getAuditReport(): Promise<AuditReport> {
    if (this.isMockMode) {
      return mockAuditReport
    }
    // TODO: Live mode - read from .speckit/reports/audit.json
    return mockAuditReport
  }

  async getSecurityReport(): Promise<SecurityReport> {
    if (this.isMockMode) {
      return mockSecurityReport
    }
    // TODO: Live mode - read from .speckit/reports/security.json
    return mockSecurityReport
  }

  async getTestReport(): Promise<TestReport> {
    if (this.isMockMode) {
      return mockTestReport
    }
    // TODO: Live mode - read from .speckit/reports/tests.json
    return mockTestReport
  }

  async getFixReport(): Promise<FixReport> {
    if (this.isMockMode) {
      return mockFixReport
    }
    // TODO: Live mode - read from .speckit/reports/fix.json
    return mockFixReport
  }

  // Command execution (for triggering CLI commands)
  async executeCommand(command: string): Promise<CommandResult> {
    if (this.isMockMode) {
      console.log('[Mock] Would execute command:', command)
      return { success: true, stdout: `[Mock] Executed: ${command}` }
    }

    // Check server availability first
    const isAvailable = await this.checkServerHealth()
    if (!isAvailable) {
      return {
        success: false,
        error: 'Command server is not running. Start it with: npm run server'
      }
    }

    try {
      const response = await fetch(`${COMMAND_SERVER_URL}/execute`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command }),
      })

      const result = await response.json()
      return result as CommandResult
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to execute command'
      }
    }
  }

  // Execute a Claude Code skill directly
  async executeSkill(skill: string, args?: string): Promise<CommandResult> {
    if (this.isMockMode) {
      console.log('[Mock] Would run skill:', skill, args)
      return { success: true, stdout: `[Mock] Ran skill: /${skill} ${args || ''}` }
    }

    // Check server availability first
    const isAvailable = await this.checkServerHealth()
    if (!isAvailable) {
      return {
        success: false,
        error: 'Command server is not running. Start it with: npm run server'
      }
    }

    try {
      const response = await fetch(`${COMMAND_SERVER_URL}/skill`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ skill, args }),
      })

      const result = await response.json()
      return result as CommandResult
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to execute skill'
      }
    }
  }

  // Workflow actions - now return CommandResult for better feedback
  async startShaping(sectionId: string): Promise<CommandResult> {
    return this.executeSkill('shape-section', sectionId)
  }

  async writeSpec(sectionId: string): Promise<CommandResult> {
    return this.executeSkill('write-spec', sectionId)
  }

  async createTasks(sectionId: string): Promise<CommandResult> {
    return this.executeSkill('create-tasks', sectionId)
  }

  async implementSection(sectionId: string): Promise<CommandResult> {
    return this.executeSkill('implement', sectionId)
  }

  async verifySection(sectionId: string): Promise<CommandResult> {
    return this.executeSkill('verify', sectionId)
  }

  async runQAAudit(): Promise<CommandResult> {
    return this.executeSkill('qa-audit')
  }

  async runSecurityAudit(): Promise<CommandResult> {
    return this.executeSkill('qa-security')
  }

  async generateTests(): Promise<CommandResult> {
    return this.executeSkill('qa-tests')
  }

  async runAutoFix(): Promise<CommandResult> {
    return this.executeSkill('qa-fix')
  }
}

// Singleton instance
export const dataService = new DataService()

// Hook for React components
export function useDataService() {
  return dataService
}
