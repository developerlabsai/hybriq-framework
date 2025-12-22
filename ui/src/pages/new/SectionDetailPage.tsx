import { useParams } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useMockMode } from '@/stores/projectStore'
import { MessageSquare, FileText, ListTodo, Code, CheckCircle, Check } from 'lucide-react'

export function SectionDetailPage() {
  const { sectionId } = useParams()
  const isMock = useMockMode()

  const mockData = {
    id: sectionId,
    title: sectionId ? sectionId.charAt(0).toUpperCase() + sectionId.slice(1) : 'Section',
    status: 'implementing',
    steps: {
      shape: { complete: true, hasRequirements: true },
      spec: { complete: true, hasSpec: true },
      tasks: { complete: true, taskCount: 5, completedTasks: 3 },
      implement: { complete: false, progress: 60 },
      verify: { complete: false },
    },
  }

  const data = isMock ? mockData : mockData

  return (
    <AppLayout
      title={data.title}
      backTo="/new/sections"
      backLabel="Sections"
    >
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-semibold text-stone-900 dark:text-stone-100">
            {data.title}
          </h1>
          <p className="text-stone-600 dark:text-stone-400 mt-1">
            Section ID: {sectionId}
          </p>
        </div>

        {/* Tabs for workflow steps */}
        <Tabs defaultValue="shape">
          <TabsList className="grid grid-cols-5 w-full">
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
                  <div className="p-4 bg-lime-50 dark:bg-lime-950 rounded-lg border border-lime-200 dark:border-lime-800">
                    <p className="text-sm text-lime-700 dark:text-lime-300">
                      Requirements gathered successfully. Ready to write spec.
                    </p>
                  </div>
                ) : (
                  <Button>Start Shaping</Button>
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
                    <Button variant="outline">View Full Spec</Button>
                  </div>
                ) : (
                  <Button disabled={!data.steps.shape.complete}>Write Spec</Button>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tasks tab */}
          <TabsContent value="tasks" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>
                  Tasks ({data.steps.tasks.completedTasks}/{data.steps.tasks.taskCount})
                </CardTitle>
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
                <Button>Continue Building</Button>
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
                <Button disabled={!data.steps.implement.complete}>Run Verification</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  )
}
