import { Database, Cloud } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useProjectStore } from '@/stores/projectStore'

export function DataModeToggle() {
  const dataMode = useProjectStore((state) => state.dataMode)
  const setDataMode = useProjectStore((state) => state.setDataMode)

  const isMock = dataMode === 'mock'

  const toggle = () => {
    setDataMode(isMock ? 'live' : 'mock')
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggle}
      className={`gap-2 text-xs ${
        isMock
          ? 'text-amber-600 dark:text-amber-500'
          : 'text-lime-600 dark:text-lime-500'
      }`}
      title={isMock ? 'Using mock data - click to switch to live' : 'Using live data - click to switch to mock'}
    >
      {isMock ? (
        <>
          <Database className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span className="hidden sm:inline">Mock</span>
        </>
      ) : (
        <>
          <Cloud className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span className="hidden sm:inline">Live</span>
        </>
      )}
    </Button>
  )
}
