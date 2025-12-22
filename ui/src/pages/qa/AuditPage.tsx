import { useNavigate } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { ScoreCard } from '@/components/shared/ScoreCard'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { mockAuditReport } from '@/mock/qaData'
import { useMockMode } from '@/stores/projectStore'
import { AlertTriangle, AlertCircle, Info, ChevronRight } from 'lucide-react'

export function AuditPage() {
  const navigate = useNavigate()
  const isMock = useMockMode()

  // Use mock data or real data based on mode
  const report = isMock ? mockAuditReport : mockAuditReport // TODO: Replace with real data loader

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-stone-900 dark:text-stone-100">
              QA Audit
            </h1>
            <p className="text-stone-600 dark:text-stone-400 mt-1">
              Comprehensive quality assessment of your codebase
            </p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-stone-900 dark:text-stone-100">
              {report.overallScore}/100
            </div>
            <div className="text-lg font-semibold text-lime-600 dark:text-lime-500">
              Grade: {report.overallGrade}
            </div>
          </div>
        </div>

        {/* Score cards grid */}
        <div className="grid gap-4 md:grid-cols-3">
          {report.categories.map((category) => (
            <ScoreCard
              key={category.id}
              title={category.name}
              score={category.score}
              grade={category.grade}
              issueCount={category.issueCount}
              status={category.status}
              onClick={() => {
                if (category.id === 'security') navigate('/qa/security')
                if (category.id === 'tests') navigate('/qa/tests')
              }}
            />
          ))}
        </div>

        {/* Issue summary */}
        <Card>
          <CardHeader>
            <CardTitle>Issue Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600" />
                <span className="text-sm font-medium text-stone-900 dark:text-stone-100">
                  Critical: {report.criticalCount}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-orange-600" />
                <span className="text-sm font-medium text-stone-900 dark:text-stone-100">
                  High: {report.highCount}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <span className="text-sm font-medium text-stone-900 dark:text-stone-100">
                  Medium: {report.mediumCount}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4 text-stone-500" />
                <span className="text-sm font-medium text-stone-900 dark:text-stone-100">
                  Low: {report.lowCount}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Next steps */}
        <Card>
          <CardHeader>
            <CardTitle>Next Steps</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              variant="outline"
              className="w-full justify-between"
              onClick={() => navigate('/qa/security')}
            >
              <span>Deep-dive Security Analysis</span>
              <ChevronRight className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              className="w-full justify-between"
              onClick={() => navigate('/qa/tests')}
            >
              <span>Analyze Test Coverage</span>
              <ChevronRight className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              className="w-full justify-between"
              onClick={() => navigate('/qa/fix')}
            >
              <span>Auto-fix Issues</span>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
