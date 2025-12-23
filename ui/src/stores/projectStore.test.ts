import { describe, it, expect, beforeEach } from 'vitest'
import { useProjectStore } from './projectStore'

describe('ProjectStore', () => {
  beforeEach(() => {
    // Reset store state before each test
    useProjectStore.getState().reset()
  })

  describe('Initial State', () => {
    it('should start with null workflow', () => {
      const state = useProjectStore.getState()
      expect(state.workflow).toBeNull()
    })

    it('should start in mock mode', () => {
      const state = useProjectStore.getState()
      expect(state.dataMode).toBe('mock')
    })

    it('should start with null project name', () => {
      const state = useProjectStore.getState()
      expect(state.projectName).toBeNull()
    })

    it('should start with empty current phase', () => {
      const state = useProjectStore.getState()
      expect(state.currentPhase).toBe('')
    })
  })

  describe('Workflow Actions', () => {
    it('should set workflow to new', () => {
      useProjectStore.getState().setWorkflow('new')
      expect(useProjectStore.getState().workflow).toBe('new')
    })

    it('should set workflow to existing', () => {
      useProjectStore.getState().setWorkflow('existing')
      expect(useProjectStore.getState().workflow).toBe('existing')
    })

    it('should set workflow to qa', () => {
      useProjectStore.getState().setWorkflow('qa')
      expect(useProjectStore.getState().workflow).toBe('qa')
    })

    it('should clear workflow', () => {
      useProjectStore.getState().setWorkflow('new')
      useProjectStore.getState().setWorkflow(null)
      expect(useProjectStore.getState().workflow).toBeNull()
    })
  })

  describe('Data Mode Actions', () => {
    it('should set data mode to live', () => {
      useProjectStore.getState().setDataMode('live')
      expect(useProjectStore.getState().dataMode).toBe('live')
    })

    it('should set data mode back to mock', () => {
      useProjectStore.getState().setDataMode('live')
      useProjectStore.getState().setDataMode('mock')
      expect(useProjectStore.getState().dataMode).toBe('mock')
    })
  })

  describe('Project Name Actions', () => {
    it('should set project name', () => {
      useProjectStore.getState().setProjectName('My Project')
      expect(useProjectStore.getState().projectName).toBe('My Project')
    })
  })

  describe('Current Phase Actions', () => {
    it('should set current phase', () => {
      useProjectStore.getState().setCurrentPhase('design')
      expect(useProjectStore.getState().currentPhase).toBe('design')
    })
  })

  describe('Reset Action', () => {
    it('should reset all state to initial values', () => {
      // Set various state values
      useProjectStore.getState().setWorkflow('new')
      useProjectStore.getState().setDataMode('live')
      useProjectStore.getState().setProjectName('Test')
      useProjectStore.getState().setCurrentPhase('implementation')

      // Reset
      useProjectStore.getState().reset()

      // Verify all reset
      const state = useProjectStore.getState()
      expect(state.workflow).toBeNull()
      expect(state.dataMode).toBe('mock')
      expect(state.projectName).toBeNull()
      expect(state.currentPhase).toBe('')
    })
  })
})
