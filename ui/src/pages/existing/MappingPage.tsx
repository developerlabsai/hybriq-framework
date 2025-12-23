import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useMockMode } from '@/stores/projectStore'
import { dataService, type Section } from '@/services/dataService'
import { FolderOpen, ChevronRight, Plus, Loader2 } from 'lucide-react'

export function MappingPage() {
  const navigate = useNavigate()
  const isMock = useMockMode()
  const [sections, setSections] = useState<Section[]>([])
  const [loading, setLoading] = useState(true)
  const [addingSection, setAddingSection] = useState(false)

  useEffect(() => {
    dataService.setMode(isMock)
    loadSections()
  }, [isMock])

  async function loadSections() {
    setLoading(true)
    try {
      const data = await dataService.getExistingSections()
      setSections(data)
    } finally {
      setLoading(false)
    }
  }

  async function handleAddSection() {
    setAddingSection(true)
    try {
      await dataService.executeCommand('/map-sections --add')
      await loadSections()
    } finally {
      setAddingSection(false)
    }
  }

  function handleSectionClick(sectionId: string) {
    navigate(`/existing/sections/${sectionId}`)
  }

  if (loading) {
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
              Section Mapping
            </h1>
            <p className="text-stone-600 dark:text-stone-400 mt-1">
              Map your existing code into logical feature sections
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleAddSection}
            disabled={addingSection}
          >
            {addingSection ? (
              <Loader2 className="w-4 h-4 animate-spin mr-2" />
            ) : (
              <Plus className="w-4 h-4 mr-2" />
            )}
            Add Section
          </Button>
        </div>

        {/* Mapped sections */}
        <div className="space-y-4">
          {sections.length === 0 ? (
            <Card className="border-dashed">
              <CardHeader className="text-center py-12">
                <CardTitle className="text-stone-500">No sections mapped</CardTitle>
                <CardDescription>
                  Click "Add Section" to start mapping your codebase
                </CardDescription>
              </CardHeader>
            </Card>
          ) : (
            sections.map((section) => (
              <Card
                key={section.id}
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => handleSectionClick(section.id)}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-stone-100 dark:bg-stone-800 flex items-center justify-center">
                        <FolderOpen className="w-5 h-5 text-stone-600 dark:text-stone-400" />
                      </div>
                      <div>
                        <CardTitle>{section.title}</CardTitle>
                        <CardDescription>{section.fileCount || 0} files mapped</CardDescription>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-stone-400" />
                  </div>
                </CardHeader>
                {section.files && section.files.length > 0 && (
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
                )}
              </Card>
            ))
          )}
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
