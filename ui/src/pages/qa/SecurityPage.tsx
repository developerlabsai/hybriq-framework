import { useState, useEffect } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useMockMode } from '@/stores/projectStore'
import { dataService } from '@/services/dataService'
import type { SecurityReport } from '@/types/qa'
import { Check, AlertTriangle, X, Loader2, RefreshCw } from 'lucide-react'
import { cn } from '@/lib/utils'

export function SecurityPage() {
  const isMock = useMockMode()
  const [report, setReport] = useState<SecurityReport | null>(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    dataService.setMode(isMock)
    loadReport()
  }, [isMock])

  async function loadReport() {
    setLoading(true)
    try {
      const data = await dataService.getSecurityReport()
      setReport(data)
    } finally {
      setLoading(false)
    }
  }

  async function handleRefresh() {
    setRefreshing(true)
    try {
      await dataService.runSecurityAudit()
      await loadReport()
    } finally {
      setRefreshing(false)
    }
  }

  const getStatusIcon = (status: 'pass' | 'warning' | 'fail') => {
    switch (status) {
      case 'pass':
        return <Check className="w-4 h-4 text-lime-600" />
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-amber-600" />
      case 'fail':
        return <X className="w-4 h-4 text-rose-600" />
    }
  }

  const getStatusLabel = (status: 'pass' | 'warning' | 'fail', findings: number) => {
    switch (status) {
      case 'pass':
        return 'PASS'
      case 'warning':
        return `WARNING (${findings} issues)`
      case 'fail':
        return `FAIL (${findings} issues)`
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
              Security Audit
            </h1>
            <p className="text-stone-600 dark:text-stone-400 mt-1">
              OWASP Top 10 (2021) compliance analysis
            </p>
          </div>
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
        </div>

        {/* Risk summary */}
        <Card>
          <CardHeader>
            <CardTitle>Risk Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-rose-600">{report.riskSummary.critical}</div>
                <div className="text-xs text-stone-500">Critical</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">{report.riskSummary.high}</div>
                <div className="text-xs text-stone-500">High</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-600">{report.riskSummary.medium}</div>
                <div className="text-xs text-stone-500">Medium</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-stone-500">{report.riskSummary.low}</div>
                <div className="text-xs text-stone-500">Low</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-stone-400">{report.riskSummary.info}</div>
                <div className="text-xs text-stone-500">Info</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* OWASP checklist */}
        <Card>
          <CardHeader>
            <CardTitle>OWASP Top 10 Compliance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {report.owaspCompliance.map((check) => (
                <div
                  key={check.id}
                  className={cn(
                    'flex items-start gap-4 p-4 rounded-lg border',
                    check.status === 'pass' && 'bg-lime-50 border-lime-200 dark:bg-lime-950 dark:border-lime-800',
                    check.status === 'warning' && 'bg-amber-50 border-amber-200 dark:bg-amber-950 dark:border-amber-800',
                    check.status === 'fail' && 'bg-rose-50 border-rose-200 dark:bg-rose-950 dark:border-rose-800'
                  )}
                >
                  <div className="flex-shrink-0 pt-0.5">
                    {getStatusIcon(check.status)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm text-stone-500 dark:text-stone-400">
                        {check.code}:
                      </span>
                      <span className="font-medium text-stone-900 dark:text-stone-100">
                        {check.name}
                      </span>
                    </div>
                    <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
                      {check.description}
                    </p>
                  </div>
                  <div
                    className={cn(
                      'text-xs font-medium px-2 py-1 rounded',
                      check.status === 'pass' && 'bg-lime-100 text-lime-700 dark:bg-lime-900 dark:text-lime-300',
                      check.status === 'warning' && 'bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300',
                      check.status === 'fail' && 'bg-rose-100 text-rose-700 dark:bg-rose-900 dark:text-rose-300'
                    )}
                  >
                    {getStatusLabel(check.status, check.findings)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
