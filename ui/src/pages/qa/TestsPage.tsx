import { useState, useEffect } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ProgressBar } from '@/components/shared/ProgressBar'
import { useMockMode } from '@/stores/projectStore'
import { dataService } from '@/services/dataService'
import type { TestReport } from '@/types/qa'
import { FileX, Wand2, Loader2, RefreshCw } from 'lucide-react'

export function TestsPage() {
  const isMock = useMockMode()
  const [report, setReport] = useState<TestReport | null>(null)
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)

  useEffect(() => {
    dataService.setMode(isMock)
    loadReport()
  }, [isMock])

  async function loadReport() {
    setLoading(true)
    try {
      const data = await dataService.getTestReport()
      setReport(data)
    } finally {
      setLoading(false)
    }
  }

  async function handleGenerateTests() {
    setGenerating(true)
    try {
      await dataService.generateTests()
      await loadReport()
    } finally {
      setGenerating(false)
    }
  }

  if (loading || !report) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-stone-400" />
        </div>
      </AppLayout>
    )
  }

  const coverageGap = report.targetCoverage - report.overallCoverage

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-stone-900 dark:text-stone-100">
              Test Coverage
            </h1>
            <p className="text-stone-600 dark:text-stone-400 mt-1">
              Analyze test coverage and identify gaps
            </p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-stone-900 dark:text-stone-100">
              {report.overallCoverage}%
            </div>
            <div className="text-sm text-stone-500 dark:text-stone-400">
              Target: {report.targetCoverage}% ({coverageGap > 0 ? `-${coverageGap}%` : 'Met!'})
            </div>
          </div>
        </div>

        {/* Coverage by area */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Coverage by Directory</CardTitle>
              <Button
                variant="outline"
                size="sm"
                onClick={loadReport}
                disabled={loading}
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {report.coverageByArea.map((area) => (
              <ProgressBar
                key={area.path}
                label={area.path}
                value={area.coverage}
                status={area.status}
              />
            ))}
          </CardContent>
        </Card>

        {/* Untested files */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileX className="w-5 h-5 text-rose-500" />
              Untested Files ({report.untestedFiles.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {report.untestedFiles.length === 0 ? (
              <p className="text-sm text-stone-500 text-center py-4">
                All files have test coverage!
              </p>
            ) : (
              <ul className="space-y-2">
                {report.untestedFiles.map((file) => (
                  <li
                    key={file}
                    className="flex items-center gap-2 text-sm font-mono text-stone-600 dark:text-stone-400"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                    {file}
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        {/* Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Test Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-stone-50 dark:bg-stone-800 rounded-lg">
                <div className="text-3xl font-bold text-stone-900 dark:text-stone-100">
                  {report.testCount}
                </div>
                <div className="text-sm text-stone-500">Total Tests</div>
              </div>
              <div className="text-center p-4 bg-stone-50 dark:bg-stone-800 rounded-lg">
                <div className="text-3xl font-bold text-stone-900 dark:text-stone-100">
                  {report.fileCount}
                </div>
                <div className="text-sm text-stone-500">Test Files</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Generate tests button */}
        <Button
          className="w-full gap-2"
          size="lg"
          onClick={handleGenerateTests}
          disabled={generating || report.untestedFiles.length === 0}
        >
          {generating ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Wand2 className="w-4 h-4" />
          )}
          {generating ? 'Generating Tests...' : 'Generate Missing Tests'}
        </Button>
      </div>
    </AppLayout>
  )
}
