import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type WorkflowType = 'new' | 'existing' | 'qa' | null
export type DataMode = 'mock' | 'live'

interface ProjectState {
  // Core state
  workflow: WorkflowType
  dataMode: DataMode
  projectName: string | null
  currentPhase: string

  // Actions
  setWorkflow: (workflow: WorkflowType) => void
  setDataMode: (mode: DataMode) => void
  setProjectName: (name: string) => void
  setCurrentPhase: (phase: string) => void
  reset: () => void
}

const initialState = {
  workflow: null as WorkflowType,
  dataMode: 'mock' as DataMode,
  projectName: null as string | null,
  currentPhase: '',
}

export const useProjectStore = create<ProjectState>()(
  persist(
    (set) => ({
      ...initialState,

      setWorkflow: (workflow) => set({ workflow }),
      setDataMode: (dataMode) => set({ dataMode }),
      setProjectName: (projectName) => set({ projectName }),
      setCurrentPhase: (currentPhase) => set({ currentPhase }),
      reset: () => set(initialState),
    }),
    {
      name: 'speckit-project',
    }
  )
)

// Helper hook to check if using mock data
export const useMockMode = () => {
  const dataMode = useProjectStore((state) => state.dataMode)
  return dataMode === 'mock'
}
