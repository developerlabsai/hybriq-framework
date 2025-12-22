import { AppLayout } from '@/components/layout/AppLayout'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useMockMode } from '@/stores/projectStore'
import { FolderOpen, ChevronRight, Plus } from 'lucide-react'

export function MappingPage() {
  const isMock = useMockMode()

  const mockSections = [
    {
      id: 'auth',
      title: 'Authentication',
      files: ['src/auth/*', 'src/pages/login.tsx', 'src/pages/register.tsx'],
      fileCount: 8,
    },
    {
      id: 'dashboard',
      title: 'Dashboard',
      files: ['src/pages/dashboard/*', 'src/components/charts/*'],
      fileCount: 12,
    },
    {
      id: 'users',
      title: 'User Management',
      files: ['src/pages/users/*', 'src/api/users/*'],
      fileCount: 6,
    },
  ]

  const sections = isMock ? mockSections : mockSections

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-stone-900 dark:text-stone-100">
              Section Mapping
            </h1>
            <p className="text-stone-600 dark:text-stone-400 mt-1">
              Map your existing code into logical feature sections
            </p>
          </div>
          <Button variant="outline" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Section
          </Button>
        </div>

        {/* Mapped sections */}
        <div className="space-y-4">
          {sections.map((section) => (
            <Card key={section.id} className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-stone-100 dark:bg-stone-800 flex items-center justify-center">
                      <FolderOpen className="w-5 h-5 text-stone-600 dark:text-stone-400" />
                    </div>
                    <div>
                      <CardTitle>{section.title}</CardTitle>
                      <CardDescription>{section.fileCount} files mapped</CardDescription>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-stone-400" />
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="pl-13 space-y-1">
                  {section.files.slice(0, 3).map((file) => (
                    <div key={file} className="text-xs font-mono text-stone-500 dark:text-stone-400">
                      {file}
                    </div>
                  ))}
                  {section.files.length > 3 && (
                    <div className="text-xs text-stone-400">
                      +{section.files.length - 3} more...
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Info card */}
        <Card className="bg-stone-50 dark:bg-stone-800 border-dashed">
          <CardContent className="py-4 text-center">
            <p className="text-sm text-stone-600 dark:text-stone-400">
              After mapping, you can generate specs for each section and identify gaps.
            </p>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
