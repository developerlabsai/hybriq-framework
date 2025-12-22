import { AppLayout } from '@/components/layout/AppLayout'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ProgressBar } from '@/components/shared/ProgressBar'
import { mockTestReport } from '@/mock/qaData'
import { useMockMode } from '@/stores/projectStore'
import { FileX, Wand2 } from 'lucide-react'

export function TestsPage() {
  const isMock = useMockMode()
  const report = isMock ? mockTestReport : mockTestReport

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
            <CardTitle>Coverage by Directory</CardTitle>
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
        <Button className="w-full gap-2" size="lg">
          <Wand2 className="w-4 h-4" />
          Generate Missing Tests
        </Button>
      </div>
    </AppLayout>
  )
}
