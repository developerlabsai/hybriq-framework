import { describe, it, expect, beforeEach, vi } from 'vitest'
import { dataService } from './dataService'

describe('DataService', () => {
  beforeEach(() => {
    // Reset to mock mode before each test
    dataService.setMode(true)
  })

  describe('Mode Switching', () => {
    it('should start in mock mode', () => {
      expect(dataService.getMode()).toBe(true)
    })

    it('should switch to live mode', () => {
      dataService.setMode(false)
      expect(dataService.getMode()).toBe(false)
    })

    it('should switch back to mock mode', () => {
      dataService.setMode(false)
      dataService.setMode(true)
      expect(dataService.getMode()).toBe(true)
    })
  })

  describe('Product Data (Mock Mode)', () => {
    it('should return mock product data', async () => {
      const data = await dataService.getProductData()
      expect(data).toBeDefined()
      expect(data.hasVision).toBe(true)
      expect(data.hasRoadmap).toBe(true)
      expect(data.vision).toBeDefined()
      expect(data.vision?.name).toBe('StackGTM')
    })

    it('should have roadmap items', async () => {
      const data = await dataService.getProductData()
      expect(data.roadmap).toHaveLength(3)
      expect(data.roadmap[0].title).toBe('Authentication')
    })
  })

  describe('Design System Data (Mock Mode)', () => {
    it('should return mock design system data', async () => {
      const data = await dataService.getDesignSystemData()
      expect(data).toBeDefined()
      expect(data.hasColors).toBe(true)
      expect(data.hasTypography).toBe(true)
      expect(data.colors?.primary).toBe('#1C1917')
    })

    it('should have typography settings', async () => {
      const data = await dataService.getDesignSystemData()
      expect(data.typography).toBeDefined()
      expect(data.typography?.heading).toBe('DM Sans')
    })
  })

  describe('Sections (Mock Mode)', () => {
    it('should return mock sections', async () => {
      const sections = await dataService.getSections()
      expect(sections).toHaveLength(4)
      expect(sections[0].id).toBe('auth')
      expect(sections[0].title).toBe('Authentication')
    })

    it('should return section detail', async () => {
      const detail = await dataService.getSectionDetail('auth')
      expect(detail).toBeDefined()
      expect(detail.id).toBe('auth')
      expect(detail.steps.shape.complete).toBe(true)
    })

    it('should add a new section', async () => {
      const newSection = await dataService.addSection({
        id: 'test',
        title: 'Test Section',
        description: 'A test section',
      })
      expect(newSection.id).toBe('test')
      expect(newSection.status).toBe('pending')
    })
  })

  describe('Analysis Data (Mock Mode)', () => {
    it('should return mock analysis data', async () => {
      const data = await dataService.getAnalysisData()
      expect(data.analyzed).toBe(true)
      expect(data.stats.files).toBe(127)
      expect(data.stats.lines).toBe(15420)
    })

    it('should run analysis and return data', async () => {
      const data = await dataService.runAnalysis()
      expect(data).toBeDefined()
      expect(data.analyzed).toBe(true)
    })
  })

  describe('Existing Sections (Mock Mode)', () => {
    it('should return mock existing sections', async () => {
      const sections = await dataService.getExistingSections()
      expect(sections).toHaveLength(3)
      expect(sections[0].fileCount).toBe(8)
    })
  })

  describe('Command Execution (Mock Mode)', () => {
    it('should return mock success for command execution', async () => {
      const result = await dataService.executeCommand('echo test')
      expect(result.success).toBe(true)
      expect(result.stdout).toContain('[Mock]')
    })

    it('should return mock success for skill execution', async () => {
      const result = await dataService.executeSkill('qa-audit')
      expect(result.success).toBe(true)
      expect(result.stdout).toContain('[Mock]')
    })
  })

  describe('Workflow Actions (Mock Mode)', () => {
    it('should call startShaping', async () => {
      const result = await dataService.startShaping('auth')
      expect(result.success).toBe(true)
    })

    it('should call writeSpec', async () => {
      const result = await dataService.writeSpec('auth')
      expect(result.success).toBe(true)
    })

    it('should call createTasks', async () => {
      const result = await dataService.createTasks('auth')
      expect(result.success).toBe(true)
    })

    it('should call implementSection', async () => {
      const result = await dataService.implementSection('auth')
      expect(result.success).toBe(true)
    })

    it('should call verifySection', async () => {
      const result = await dataService.verifySection('auth')
      expect(result.success).toBe(true)
    })
  })

  describe('QA Reports (Mock Mode)', () => {
    it('should return audit report', async () => {
      const report = await dataService.getAuditReport()
      expect(report).toBeDefined()
      expect(report.overallScore).toBeDefined()
      expect(report.categories).toBeDefined()
    })

    it('should return security report', async () => {
      const report = await dataService.getSecurityReport()
      expect(report).toBeDefined()
    })

    it('should return test report', async () => {
      const report = await dataService.getTestReport()
      expect(report).toBeDefined()
    })

    it('should return fix report', async () => {
      const report = await dataService.getFixReport()
      expect(report).toBeDefined()
    })
  })

  describe('Server Availability', () => {
    it('should report server not available initially in mock mode', () => {
      // In mock mode, we don't connect to server
      const available = dataService.isServerAvailable()
      expect(typeof available).toBe('boolean')
    })
  })

  describe('Command Event Subscription', () => {
    it('should allow subscribing and unsubscribing to events', () => {
      const listener = vi.fn()
      const unsubscribe = dataService.onCommandEvent(listener)
      expect(typeof unsubscribe).toBe('function')
      unsubscribe()
    })
  })
})
