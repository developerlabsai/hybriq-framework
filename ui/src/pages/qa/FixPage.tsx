import { AppLayout } from '@/components/layout/AppLayout'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { mockFixReport } from '@/mock/qaData'
import { useMockMode } from '@/stores/projectStore'
import { Check, FileEdit, Wrench } from 'lucide-react'
import { cn } from '@/lib/utils'

export function FixPage() {
  const isMock = useMockMode()
  const report = isMock ? mockFixReport : mockFixReport

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-stone-900 dark:text-stone-100">
              QA Auto-Fix
            </h1>
            <p className="text-stone-600 dark:text-stone-400 mt-1">
              Automatically fix identified issues
            </p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-lime-600 dark:text-lime-500">
              {report.totalFixed}
            </div>
            <div className="text-sm text-stone-500 dark:text-stone-400">
              issues fixed
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="py-4 text-center">
              <Wrench className="w-8 h-8 mx-auto text-lime-600 mb-2" />
              <div className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                {report.totalFixed}
              </div>
              <div className="text-sm text-stone-500">Fixed</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="py-4 text-center">
              <FileEdit className="w-8 h-8 mx-auto text-amber-600 mb-2" />
              <div className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                {report.totalRemaining}
              </div>
              <div className="text-sm text-stone-500">Remaining</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="py-4 text-center">
              <FileEdit className="w-8 h-8 mx-auto text-stone-500 mb-2" />
              <div className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                {report.filesModified}
              </div>
              <div className="text-sm text-stone-500">Files Modified</div>
            </CardContent>
          </Card>
        </div>

        {/* Fix results by category */}
        <Card>
          <CardHeader>
            <CardTitle>Fix Results by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {report.results.map((result) => (
                <div key={result.category} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-stone-900 dark:text-stone-100">
                    {result.category}
                  </span>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-lime-600 dark:text-lime-500">
                      {result.fixed} fixed
                    </span>
                    <span className="text-sm text-stone-500 dark:text-stone-400">
                      {result.remaining} remaining
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Verification status */}
        <Card>
          <CardHeader>
            <CardTitle>Verification</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-stone-600 dark:text-stone-400">Linter</span>
              <div
                className={cn(
                  'flex items-center gap-1 text-sm font-medium',
                  report.linterPassed ? 'text-lime-600' : 'text-rose-600'
                )}
              >
                <Check className="w-4 h-4" />
                {report.linterPassed ? 'Passed' : 'Failed'}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-stone-600 dark:text-stone-400">Tests</span>
              <div
                className={cn(
                  'flex items-center gap-1 text-sm font-medium',
                  report.testsPassed ? 'text-lime-600' : 'text-rose-600'
                )}
              >
                <Check className="w-4 h-4" />
                {report.testsPassed ? 'Passed' : 'Failed'}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-stone-600 dark:text-stone-400">Build</span>
              <div
                className={cn(
                  'flex items-center gap-1 text-sm font-medium',
                  report.buildPassed ? 'text-lime-600' : 'text-rose-600'
                )}
              >
                <Check className="w-4 h-4" />
                {report.buildPassed ? 'Passed' : 'Failed'}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex gap-4">
          <Button variant="outline" className="flex-1">
            Review Changes (git diff)
          </Button>
          <Button className="flex-1">
            Commit Fixes
          </Button>
        </div>
      </div>
    </AppLayout>
  )
}
