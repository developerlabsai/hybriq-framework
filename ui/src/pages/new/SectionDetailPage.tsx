import { useState, useEffect, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/components/ui/toast'
import { useMockMode } from '@/stores/projectStore'
import { dataService, type SectionDetail } from '@/services/dataService'
import { getSectionScreenDesigns } from '@/lib/section-loader'
import { MessageSquare, FileText, ListTodo, Code, CheckCircle, Check, Loader2, ExternalLink, RefreshCw, Copy, Layout, ChevronRight, Monitor } from 'lucide-react'
// Note: Loader2 kept for loading state in AppLayout

export function SectionDetailPage() {
  const { sectionId } = useParams()
  const isMock = useMockMode()
  const { success, info } = useToast()
  const [data, setData] = useState<SectionDetail | null>(null)
  const [loading, setLoading] = useState(true)

  // Load screen designs for this section
  const screenDesigns = useMemo(() => {
    if (!sectionId) return []
    return getSectionScreenDesigns(sectionId)
  }, [sectionId])

  useEffect(() => {
    dataService.setMode(isMock)
    if (sectionId) {
      loadSectionDetail()
    }
  }, [isMock, sectionId])

  async function loadSectionDetail() {
    if (!sectionId) return
    setLoading(true)
    try {
      const detail = await dataService.getSectionDetail(sectionId)
      setData(detail)
    } finally {
      setLoading(false)
    }
  }

  // Copy command to clipboard with feedback
  async function copyCommand(command: string) {
    try {
      await navigator.clipboard.writeText(command)
      success('Command Copied', `Run in Claude Code: ${command}`)
    } catch {
      info('Command', command)
    }
  }

  function handleStartShaping() {
    if (!sectionId) return
    if (isMock) {
      success('Mock Mode', `Would run: /shape-section ${sectionId}`)
    } else {
      copyCommand(`/shape-section ${sectionId}`)
    }
  }

  function handleWriteSpec() {
    if (!sectionId) return
    if (isMock) {
      success('Mock Mode', `Would run: /write-spec ${sectionId}`)
    } else {
      copyCommand(`/write-spec ${sectionId}`)
    }
  }

  function handleViewSpec() {
    if (!sectionId) return
    const specPath = `specs/sections/${sectionId}/spec.md`
    if (isMock) {
      info('Mock Mode', `Would open: ${specPath}`)
    } else {
      copyCommand(specPath)
    }
  }

  function handleCreateTasks() {
    if (!sectionId) return
    if (isMock) {
      success('Mock Mode', `Would run: /create-tasks ${sectionId}`)
    } else {
      copyCommand(`/create-tasks ${sectionId}`)
    }
  }

  function handleContinueBuilding() {
    if (!sectionId) return
    if (isMock) {
      success('Mock Mode', `Would run: /implement ${sectionId}`)
    } else {
      copyCommand(`/implement ${sectionId}`)
    }
  }

  function handleRunVerification() {
    if (!sectionId) return
    if (isMock) {
      success('Mock Mode', `Would run: /verify ${sectionId}`)
    } else {
      copyCommand(`/verify ${sectionId}`)
    }
  }

  if (loading || !data) {
    return (
      <AppLayout
        title="Loading..."
        backTo="/new/sections"
        backLabel="Sections"
      >
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-stone-400" />
        </div>
      </AppLayout>
    )
  }

  const hasScreenDesigns = screenDesigns.length > 0

  return (
    <AppLayout
      title={data.title}
      backTo="/new/sections"
      backLabel="Sections"
    >
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-stone-900 dark:text-stone-100">
              {data.title}
            </h1>
            <p className="text-stone-600 dark:text-stone-400 mt-1">
              Section ID: {sectionId}
            </p>
          </div>
          <Badge variant={isMock ? 'warning' : 'success'}>
            {isMock ? 'Mock Mode' : 'Live Mode'}
          </Badge>
        </div>

        {/* Live mode info */}
        {!isMock && (
          <div className="p-4 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              <strong>Live Mode:</strong> Commands are copied to clipboard. Paste and run them in Claude Code for full interactivity.
            </p>
          </div>
        )}

        {/* Tabs for workflow steps */}
        <Tabs defaultValue="shape">
          <TabsList className="grid grid-cols-6 w-full">
            <TabsTrigger value="shape" className="gap-1">
              <MessageSquare className="w-4 h-4" />
              <span className="hidden sm:inline">Shape</span>
              {data.steps.shape.complete && <Check className="w-3 h-3 text-lime-600" />}
            </TabsTrigger>
            <TabsTrigger value="spec" className="gap-1">
              <FileText className="w-4 h-4" />
              <span className="hidden sm:inline">Spec</span>
              {data.steps.spec.complete && <Check className="w-3 h-3 text-lime-600" />}
            </TabsTrigger>
            <TabsTrigger value="designs" className="gap-1">
              <Monitor className="w-4 h-4" />
              <span className="hidden sm:inline">Designs</span>
              {hasScreenDesigns && <Check className="w-3 h-3 text-lime-600" />}
            </TabsTrigger>
            <TabsTrigger value="tasks" className="gap-1">
              <ListTodo className="w-4 h-4" />
              <span className="hidden sm:inline">Tasks</span>
              {data.steps.tasks.complete && <Check className="w-3 h-3 text-lime-600" />}
            </TabsTrigger>
            <TabsTrigger value="implement" className="gap-1">
              <Code className="w-4 h-4" />
              <span className="hidden sm:inline">Build</span>
              {data.steps.implement.complete && <Check className="w-3 h-3 text-lime-600" />}
            </TabsTrigger>
            <TabsTrigger value="verify" className="gap-1">
              <CheckCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Verify</span>
              {data.steps.verify.complete && <Check className="w-3 h-3 text-lime-600" />}
            </TabsTrigger>
          </TabsList>

          {/* Shape tab */}
          <TabsContent value="shape" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Shape Section</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-stone-600 dark:text-stone-400">
                  Gather requirements through guided Q&A to understand the section's scope.
                </p>
                {data.steps.shape.hasRequirements ? (
                  <div className="space-y-4">
                    <div className="p-4 bg-lime-50 dark:bg-lime-950 rounded-lg border border-lime-200 dark:border-lime-800">
                      <p className="text-sm text-lime-700 dark:text-lime-300">
                        Requirements gathered successfully. Ready to write spec.
                      </p>
                    </div>
                    <Button variant="outline" onClick={handleStartShaping}>
                      {isMock ? <RefreshCw className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
                      Reshape Requirements
                    </Button>
                  </div>
                ) : (
                  <Button onClick={handleStartShaping}>
                    {isMock ? null : <Copy className="w-4 h-4 mr-2" />}
                    Start Shaping
                  </Button>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Spec tab */}
          <TabsContent value="spec" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Specification</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-stone-600 dark:text-stone-400">
                  Formal specification with goals, user stories, requirements, and acceptance criteria.
                </p>
                {data.steps.spec.hasSpec ? (
                  <div className="space-y-4">
                    <div className="p-4 bg-stone-50 dark:bg-stone-800 rounded-lg">
                      <h4 className="font-medium text-stone-900 dark:text-stone-100 mb-2">Goal</h4>
                      <p className="text-sm text-stone-600 dark:text-stone-400">
                        Enable users to securely access their accounts and manage authentication.
                      </p>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      <Button variant="outline" onClick={handleViewSpec}>
                        {isMock ? <ExternalLink className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
                        {isMock ? 'View Full Spec' : 'Copy Spec Path'}
                      </Button>
                      <Button variant="outline" onClick={handleWriteSpec}>
                        {isMock ? <RefreshCw className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
                        Regenerate Spec
                      </Button>
                    </div>
                  </div>
                ) : (
                  <Button onClick={handleWriteSpec} disabled={!data.steps.shape.complete}>
                    {isMock ? null : <Copy className="w-4 h-4 mr-2" />}
                    Write Spec
                  </Button>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Screen Designs tab */}
          <TabsContent value="designs" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  Screen Designs
                  {hasScreenDesigns && (
                    <span className="text-sm font-normal text-stone-500 dark:text-stone-400">
                      ({screenDesigns.length})
                    </span>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {hasScreenDesigns ? (
                  <div className="space-y-2">
                    {screenDesigns.map((design) => (
                      <Link
                        key={design.name}
                        to={`/new/sections/${sectionId}/screen-designs/${design.name}`}
                        className="flex items-center justify-between gap-4 p-4 bg-stone-50 dark:bg-stone-800 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-700 transition-colors group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 rounded-lg bg-stone-200 dark:bg-stone-700 flex items-center justify-center shrink-0">
                            <Layout className="w-5 h-5 text-stone-600 dark:text-stone-300" strokeWidth={1.5} />
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium text-stone-900 dark:text-stone-100 truncate">
                              {design.name}
                            </p>
                            <p className="text-xs text-stone-500 dark:text-stone-400 truncate">
                              {design.componentName}.tsx
                            </p>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-stone-400 dark:text-stone-500 shrink-0 group-hover:translate-x-1 transition-transform" strokeWidth={1.5} />
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center mx-auto mb-4">
                      <Monitor className="w-8 h-8 text-stone-400" />
                    </div>
                    <h3 className="text-lg font-medium text-stone-600 dark:text-stone-400 mb-2">
                      No Screen Designs Yet
                    </h3>
                    <p className="text-sm text-stone-500 dark:text-stone-500 max-w-sm mx-auto mb-4">
                      Create React components to design your UI screens. Place them in:
                    </p>
                    <div className="bg-stone-100 dark:bg-stone-800 rounded-lg px-4 py-3 max-w-md mx-auto">
                      <code className="text-sm font-mono text-stone-700 dark:text-stone-300">
                        ui/src/sections/{sectionId}/[ScreenName].tsx
                      </code>
                    </div>
                    <p className="text-xs text-stone-500 dark:text-stone-500 mt-3">
                      Component names should start with uppercase (e.g., LoginPage.tsx)
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tasks tab */}
          <TabsContent value="tasks" className="mt-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>
                    Tasks ({data.steps.tasks.completedTasks}/{data.steps.tasks.taskCount})
                  </CardTitle>
                  {!data.steps.tasks.complete && data.steps.spec.complete && (
                    <Button variant="outline" size="sm" onClick={handleCreateTasks}>
                      {isMock ? null : <Copy className="w-4 h-4 mr-2" />}
                      Create Tasks
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-stone-600 dark:text-stone-400">
                  Task groups broken down from the specification.
                </p>
                <div className="space-y-2">
                  {['Database Models', 'API Endpoints', 'UI Components', 'Integration', 'Testing'].map((task, i) => (
                    <div
                      key={task}
                      className="flex items-center gap-3 p-3 bg-stone-50 dark:bg-stone-800 rounded-lg"
                    >
                      <div
                        className={`w-5 h-5 rounded border flex items-center justify-center ${
                          i < (data.steps.tasks.completedTasks || 0)
                            ? 'bg-lime-500 border-lime-500 text-white'
                            : 'border-stone-300 dark:border-stone-600'
                        }`}
                      >
                        {i < (data.steps.tasks.completedTasks || 0) && <Check className="w-3 h-3" />}
                      </div>
                      <span className="text-sm text-stone-900 dark:text-stone-100">{task}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Implement tab */}
          <TabsContent value="implement" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Implementation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-stone-600 dark:text-stone-400">
                  Build the section following the specification and tasks.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-stone-600 dark:text-stone-400">Progress</span>
                    <span className="font-medium text-stone-900 dark:text-stone-100">
                      {data.steps.implement.progress}%
                    </span>
                  </div>
                  <div className="h-2 bg-stone-200 dark:bg-stone-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-lime-500 transition-all"
                      style={{ width: `${data.steps.implement.progress}%` }}
                    />
                  </div>
                </div>
                <Button onClick={handleContinueBuilding} disabled={!data.steps.tasks.complete}>
                  {isMock ? null : <Copy className="w-4 h-4 mr-2" />}
                  {data.steps.implement.progress > 0 ? 'Continue Building' : 'Start Building'}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Verify tab */}
          <TabsContent value="verify" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Verification</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-stone-600 dark:text-stone-400">
                  Verify the implementation against acceptance criteria.
                </p>
                {data.steps.verify.complete ? (
                  <div className="p-4 bg-lime-50 dark:bg-lime-950 rounded-lg border border-lime-200 dark:border-lime-800">
                    <p className="text-sm text-lime-700 dark:text-lime-300">
                      Section verified successfully! All acceptance criteria passed.
                    </p>
                  </div>
                ) : (
                  <Button onClick={handleRunVerification} disabled={!data.steps.implement.complete}>
                    {isMock ? null : <Copy className="w-4 h-4 mr-2" />}
                    Run Verification
                  </Button>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  )
}
