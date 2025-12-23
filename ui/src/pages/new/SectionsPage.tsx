import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Dialog, DialogContent, DialogFooter } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/components/ui/toast'
import { useMockMode } from '@/stores/projectStore'
import { dataService, type Section } from '@/services/dataService'
import { ChevronRight, FileText, Code, CheckCircle, Clock, Plus, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

type SectionStatus = Section['status']

export function SectionsPage() {
  const navigate = useNavigate()
  const isMock = useMockMode()
  const { success, error: showError } = useToast()
  const [sections, setSections] = useState<Section[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
  })

  useEffect(() => {
    dataService.setMode(isMock)
    loadSections()
  }, [isMock])

  async function loadSections() {
    setLoading(true)
    try {
      const data = await dataService.getSections()
      setSections(data)
    } finally {
      setLoading(false)
    }
  }

  async function handleAddSection() {
    if (!formData.title.trim()) {
      showError('Validation Error', 'Section title is required')
      return
    }

    setSaving(true)
    try {
      const newSection = await dataService.addSection({
        id: formData.title.toLowerCase().replace(/\s+/g, '-'),
        title: formData.title.trim(),
        description: formData.description.trim() || `${formData.title} feature section`,
      })

      setSections([...sections, newSection])
      setDialogOpen(false)
      setFormData({ title: '', description: '' })
      success('Section Created', `"${newSection.title}" has been added to your roadmap`)
    } catch (err) {
      showError('Error', 'Failed to create section')
    } finally {
      setSaving(false)
    }
  }

  const getStatusInfo = (status: SectionStatus) => {
    switch (status) {
      case 'verified':
        return { label: 'Verified', icon: CheckCircle, color: 'text-lime-600', bg: 'bg-lime-100 dark:bg-lime-900/30' }
      case 'implemented':
        return { label: 'Implemented', icon: CheckCircle, color: 'text-lime-500', bg: 'bg-lime-100 dark:bg-lime-900/30' }
      case 'implementing':
        return { label: 'Implementing', icon: Code, color: 'text-blue-600', bg: 'bg-blue-100 dark:bg-blue-900/30' }
      case 'tasks_created':
        return { label: 'Tasks Ready', icon: FileText, color: 'text-amber-500', bg: 'bg-amber-100 dark:bg-amber-900/30' }
      case 'spec_written':
        return { label: 'Spec Ready', icon: FileText, color: 'text-amber-600', bg: 'bg-amber-100 dark:bg-amber-900/30' }
      case 'shaping':
        return { label: 'Shaping', icon: Clock, color: 'text-purple-600', bg: 'bg-purple-100 dark:bg-purple-900/30' }
      case 'pending':
      default:
        return { label: 'Pending', icon: Clock, color: 'text-stone-400', bg: 'bg-stone-100 dark:bg-stone-800' }
    }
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
              Sections
            </h1>
            <p className="text-stone-600 dark:text-stone-400 mt-1">
              Build your product section by section
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant={isMock ? 'warning' : 'success'}>
              {isMock ? 'Mock Mode' : 'Live Mode'}
            </Badge>
            <Button onClick={() => setDialogOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Section
            </Button>
          </div>
        </div>

        {/* Section list */}
        <div className="space-y-3">
          {sections.length === 0 ? (
            <Card className="border-dashed border-2">
              <CardHeader className="text-center py-16">
                <div className="w-16 h-16 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center mx-auto mb-4">
                  <Plus className="w-8 h-8 text-stone-400" />
                </div>
                <CardTitle className="text-stone-500">No sections yet</CardTitle>
                <CardDescription className="max-w-sm mx-auto">
                  Sections are the building blocks of your product. Click "Add Section" to define your first feature.
                </CardDescription>
                <Button className="mt-4" onClick={() => setDialogOpen(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Your First Section
                </Button>
              </CardHeader>
            </Card>
          ) : (
            sections.map((section, index) => {
              const statusInfo = getStatusInfo(section.status)
              const StatusIcon = statusInfo.icon

              return (
                <Card
                  key={section.id}
                  className="cursor-pointer hover:shadow-md hover:border-stone-300 dark:hover:border-stone-600 transition-all"
                  onClick={() => navigate(`/new/sections/${section.id}`)}
                >
                  <CardHeader className="py-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <span className="w-8 h-8 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center text-sm font-medium text-stone-500">
                          {index + 1}
                        </span>
                        <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', statusInfo.bg)}>
                          <StatusIcon className={cn('w-5 h-5', statusInfo.color)} />
                        </div>
                        <div>
                          <CardTitle className="text-base">{section.title}</CardTitle>
                          <CardDescription className="text-sm">{section.description}</CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge
                          variant={section.status === 'verified' || section.status === 'implemented' ? 'success' : 'default'}
                        >
                          {statusInfo.label}
                        </Badge>
                        <ChevronRight className="w-5 h-5 text-stone-400" />
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              )
            })
          )}
        </div>

        {/* Progress summary */}
        {sections.length > 0 && (
          <div className="flex items-center justify-between p-4 bg-stone-50 dark:bg-stone-800/50 rounded-lg">
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-lime-500" />
                <span className="text-stone-600 dark:text-stone-400">
                  {sections.filter(s => s.status === 'verified' || s.status === 'implemented').length} Complete
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <span className="text-stone-600 dark:text-stone-400">
                  {sections.filter(s => s.status === 'implementing').length} In Progress
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-stone-300 dark:bg-stone-600" />
                <span className="text-stone-600 dark:text-stone-400">
                  {sections.filter(s => s.status === 'pending' || s.status === 'shaping').length} Pending
                </span>
              </div>
            </div>
            <p className="text-sm text-stone-500">
              {sections.length} total sections
            </p>
          </div>
        )}
      </div>

      {/* Add Section Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent title="Add New Section" description="Define a new feature section for your product">
          <div className="space-y-4">
            <Input
              label="Section Title"
              placeholder="e.g., User Authentication, Dashboard, Settings"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
            <Textarea
              label="Description"
              placeholder="Briefly describe what this section will include..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddSection} disabled={saving}>
              {saving && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
              Add Section
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  )
}
