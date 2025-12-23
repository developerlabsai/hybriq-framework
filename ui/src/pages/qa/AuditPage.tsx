import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { ScoreCard } from '@/components/shared/ScoreCard'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/components/ui/toast'
import { useMockMode } from '@/stores/projectStore'
import { dataService } from '@/services/dataService'
import type { AuditReport } from '@/types/qa'
import { AlertTriangle, AlertCircle, Info, ChevronRight, Loader2, RefreshCw } from 'lucide-react'

export function AuditPage() {
  const navigate = useNavigate()
  const isMock = useMockMode()
  const { success } = useToast()
  const [report, setReport] = useState<AuditReport | null>(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    dataService.setMode(isMock)
    loadReport()
  }, [isMock])

  async function loadReport() {
    setLoading(true)
    try {
      const data = await dataService.getAuditReport()
      setReport(data)
    } finally {
      setLoading(false)
    }
  }

  async function handleRefresh() {
    setRefreshing(true)
    try {
      await dataService.runQAAudit()
      await loadReport()
      success('Audit Complete', 'Quality audit has been refreshed')
    } finally {
      setRefreshing(false)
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
          <div className="flex items-center gap-4">
            <Badge variant={isMock ? 'warning' : 'success'}>
              {isMock ? 'Mock Mode' : 'Live Mode'}
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              disabled={refreshing}
            >
              {refreshing ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : (
                <RefreshCw className="w-4 h-4 mr-2" />
              )}
              Run Audit
            </Button>
            <div className="text-right">
              <div className="text-4xl font-bold text-stone-900 dark:text-stone-100">
                {report.overallScore}/100
              </div>
              <div className="text-lg font-semibold text-lime-600 dark:text-lime-500">
                Grade: {report.overallGrade}
              </div>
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
