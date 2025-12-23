import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select } from '@/components/ui/select'
import { Dialog, DialogContent, DialogFooter } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/components/ui/toast'
import { useMockMode } from '@/stores/projectStore'
import { dataService, type ProductData } from '@/services/dataService'
import { Target, Map, Cpu, ChevronRight, Check, Loader2, Plus, Trash2, GripVertical } from 'lucide-react'

// Tech stack options
const frontendOptions = [
  { value: 'react', label: 'React' },
  { value: 'react-ts', label: 'React + TypeScript' },
  { value: 'nextjs', label: 'Next.js' },
  { value: 'vue', label: 'Vue.js' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'angular', label: 'Angular' },
]

const backendOptions = [
  { value: 'nodejs', label: 'Node.js + Express' },
  { value: 'nextjs-api', label: 'Next.js API Routes' },
  { value: 'python', label: 'Python + FastAPI' },
  { value: 'django', label: 'Python + Django' },
  { value: 'go', label: 'Go' },
  { value: 'rust', label: 'Rust + Axum' },
]

const databaseOptions = [
  { value: 'postgresql', label: 'PostgreSQL' },
  { value: 'mysql', label: 'MySQL' },
  { value: 'mongodb', label: 'MongoDB' },
  { value: 'sqlite', label: 'SQLite' },
  { value: 'supabase', label: 'Supabase' },
  { value: 'firebase', label: 'Firebase' },
]

const stylingOptions = [
  { value: 'tailwind', label: 'Tailwind CSS' },
  { value: 'css-modules', label: 'CSS Modules' },
  { value: 'styled-components', label: 'Styled Components' },
  { value: 'scss', label: 'SCSS/Sass' },
  { value: 'chakra', label: 'Chakra UI' },
  { value: 'material', label: 'Material UI' },
]

export function ProductPage() {
  const navigate = useNavigate()
  const isMock = useMockMode()
  const { success, error: showError } = useToast()
  const [data, setData] = useState<ProductData | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  // Dialog states
  const [visionDialogOpen, setVisionDialogOpen] = useState(false)
  const [roadmapDialogOpen, setRoadmapDialogOpen] = useState(false)
  const [techStackDialogOpen, setTechStackDialogOpen] = useState(false)

  // Form states
  const [visionForm, setVisionForm] = useState({
    name: '',
    description: '',
    problems: ['', '', ''],
  })

  const [roadmapForm, setRoadmapForm] = useState<Array<{ id: string; title: string; priority: number }>>([])

  const [techStackForm, setTechStackForm] = useState({
    frontend: '',
    backend: '',
    database: '',
    styling: '',
  })

  useEffect(() => {
    dataService.setMode(isMock)
    loadData()
  }, [isMock])

  async function loadData() {
    setLoading(true)
    try {
      const productData = await dataService.getProductData()
      setData(productData)

      // Initialize forms with existing data
      if (productData.vision) {
        setVisionForm({
          name: productData.vision.name,
          description: productData.vision.description,
          problems: [...productData.vision.problems, '', ''].slice(0, 3),
        })
      }
      if (productData.roadmap) {
        setRoadmapForm(productData.roadmap)
      }
      if (productData.techStack) {
        setTechStackForm({
          frontend: productData.techStack.frontend || '',
          backend: productData.techStack.backend || '',
          database: productData.techStack.database || '',
          styling: productData.techStack.styling || '',
        })
      }
    } finally {
      setLoading(false)
    }
  }

  // Vision handlers
  async function handleSaveVision() {
    if (!visionForm.name.trim()) {
      showError('Validation Error', 'Product name is required')
      return
    }
    if (!visionForm.description.trim()) {
      showError('Validation Error', 'Description is required')
      return
    }

    setSaving(true)
    try {
      const visionData = {
        name: visionForm.name.trim(),
        description: visionForm.description.trim(),
        problems: visionForm.problems.filter(p => p.trim()),
      }
      await dataService.updateVision(visionData)

      // Update local state
      setData(prev => prev ? {
        ...prev,
        hasVision: true,
        vision: visionData,
      } : null)

      setVisionDialogOpen(false)
      success('Vision Saved', 'Product vision has been updated successfully')
    } catch (err) {
      showError('Save Failed', 'Failed to save vision. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  // Roadmap handlers
  function addRoadmapSection() {
    const newSection = {
      id: `section-${Date.now()}`,
      title: '',
      priority: roadmapForm.length + 1,
    }
    setRoadmapForm([...roadmapForm, newSection])
  }

  function updateRoadmapSection(index: number, title: string) {
    const updated = [...roadmapForm]
    updated[index].title = title
    setRoadmapForm(updated)
  }

  function removeRoadmapSection(index: number) {
    const updated = roadmapForm.filter((_, i) => i !== index)
    // Re-calculate priorities
    updated.forEach((s, i) => s.priority = i + 1)
    setRoadmapForm(updated)
  }

  async function handleSaveRoadmap() {
    const validSections = roadmapForm.filter(s => s.title.trim())
    if (validSections.length === 0) {
      showError('Validation Error', 'Add at least one section to the roadmap')
      return
    }

    setSaving(true)
    try {
      await dataService.updateRoadmap(validSections)

      setData(prev => prev ? {
        ...prev,
        hasRoadmap: true,
        roadmap: validSections,
      } : null)

      setRoadmapDialogOpen(false)
      success('Roadmap Saved', `${validSections.length} sections added to roadmap`)
    } catch (err) {
      showError('Save Failed', 'Failed to save roadmap. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  // Tech Stack handlers
  async function handleSaveTechStack() {
    if (!techStackForm.frontend && !techStackForm.backend) {
      showError('Validation Error', 'Select at least frontend or backend technology')
      return
    }

    setSaving(true)
    try {
      const techData = {
        frontend: techStackForm.frontend || null,
        backend: techStackForm.backend || null,
        database: techStackForm.database || null,
        styling: techStackForm.styling || null,
      }
      await dataService.updateTechStack(techData)

      setData(prev => prev ? {
        ...prev,
        hasTechStack: true,
        techStack: techData,
      } : null)

      setTechStackDialogOpen(false)
      success('Tech Stack Saved', 'Technology stack has been configured')
    } catch (err) {
      showError('Save Failed', 'Failed to save tech stack. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  if (loading || !data) {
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
              Product Planning
            </h1>
            <p className="text-stone-600 dark:text-stone-400 mt-1">
              Define your product vision, roadmap, and technology stack
            </p>
          </div>
          <Badge variant={isMock ? 'warning' : 'success'}>
            {isMock ? 'Mock Mode' : 'Live Mode'}
          </Badge>
        </div>

        {/* Steps */}
        <div className="space-y-4">
          {/* Vision Card */}
          <Card className={data.hasVision ? 'border-lime-500 dark:border-lime-600' : ''}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    data.hasVision
                      ? 'bg-lime-100 dark:bg-lime-900/30'
                      : 'bg-stone-100 dark:bg-stone-800'
                  }`}>
                    <Target className={`w-5 h-5 ${
                      data.hasVision
                        ? 'text-lime-600 dark:text-lime-400'
                        : 'text-stone-600 dark:text-stone-400'
                    }`} />
                  </div>
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      Product Vision
                      {data.hasVision && <Check className="w-4 h-4 text-lime-600" />}
                    </CardTitle>
                    <CardDescription>Problem, users, unique value proposition</CardDescription>
                  </div>
                </div>
                <Button
                  variant={data.hasVision ? 'outline' : 'default'}
                  size="sm"
                  onClick={() => setVisionDialogOpen(true)}
                >
                  {data.hasVision ? 'Edit' : 'Define'}
                </Button>
              </div>
            </CardHeader>
            {data.hasVision && data.vision && (
              <CardContent className="pt-0">
                <div className="ml-13 space-y-2 text-sm border-l-2 border-lime-200 dark:border-lime-800 pl-4">
                  <p>
                    <strong className="text-stone-900 dark:text-stone-100">{data.vision.name}</strong>
                    <span className="text-stone-600 dark:text-stone-400"> — {data.vision.description}</span>
                  </p>
                  {data.vision.problems.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {data.vision.problems.map((problem, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {problem}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            )}
          </Card>

          {/* Roadmap Card */}
          <Card className={data.hasRoadmap ? 'border-lime-500 dark:border-lime-600' : ''}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    data.hasRoadmap
                      ? 'bg-lime-100 dark:bg-lime-900/30'
                      : 'bg-stone-100 dark:bg-stone-800'
                  }`}>
                    <Map className={`w-5 h-5 ${
                      data.hasRoadmap
                        ? 'text-lime-600 dark:text-lime-400'
                        : 'text-stone-600 dark:text-stone-400'
                    }`} />
                  </div>
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      Product Roadmap
                      {data.hasRoadmap && <Check className="w-4 h-4 text-lime-600" />}
                    </CardTitle>
                    <CardDescription>Feature sections and priorities</CardDescription>
                  </div>
                </div>
                <Button
                  variant={data.hasRoadmap ? 'outline' : 'default'}
                  size="sm"
                  onClick={() => {
                    if (roadmapForm.length === 0) {
                      setRoadmapForm([
                        { id: 'section-1', title: '', priority: 1 },
                        { id: 'section-2', title: '', priority: 2 },
                        { id: 'section-3', title: '', priority: 3 },
                      ])
                    }
                    setRoadmapDialogOpen(true)
                  }}
                >
                  {data.hasRoadmap ? 'Edit' : 'Define'}
                </Button>
              </div>
            </CardHeader>
            {data.hasRoadmap && data.roadmap.length > 0 && (
              <CardContent className="pt-0">
                <div className="ml-13 border-l-2 border-lime-200 dark:border-lime-800 pl-4">
                  <div className="space-y-1.5">
                    {data.roadmap.map((section, i) => (
                      <div key={section.id} className="flex items-center gap-2 text-sm">
                        <span className="w-5 h-5 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center text-xs font-medium text-stone-500">
                          {i + 1}
                        </span>
                        <span className="text-stone-900 dark:text-stone-100">{section.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            )}
          </Card>

          {/* Tech Stack Card */}
          <Card className={data.hasTechStack ? 'border-lime-500 dark:border-lime-600' : ''}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    data.hasTechStack
                      ? 'bg-lime-100 dark:bg-lime-900/30'
                      : 'bg-stone-100 dark:bg-stone-800'
                  }`}>
                    <Cpu className={`w-5 h-5 ${
                      data.hasTechStack
                        ? 'text-lime-600 dark:text-lime-400'
                        : 'text-stone-600 dark:text-stone-400'
                    }`} />
                  </div>
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      Technology Stack
                      {data.hasTechStack && <Check className="w-4 h-4 text-lime-600" />}
                    </CardTitle>
                    <CardDescription>Frontend, backend, database, styling</CardDescription>
                  </div>
                </div>
                <Button
                  variant={data.hasTechStack ? 'outline' : 'default'}
                  size="sm"
                  onClick={() => setTechStackDialogOpen(true)}
                >
                  {data.hasTechStack ? 'Edit' : 'Define'}
                </Button>
              </div>
            </CardHeader>
            {data.hasTechStack && data.techStack && (
              <CardContent className="pt-0">
                <div className="ml-13 border-l-2 border-lime-200 dark:border-lime-800 pl-4">
                  <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-sm">
                    {data.techStack.frontend && (
                      <div className="flex justify-between">
                        <span className="text-stone-500">Frontend</span>
                        <span className="text-stone-900 dark:text-stone-100 font-medium">{data.techStack.frontend}</span>
                      </div>
                    )}
                    {data.techStack.backend && (
                      <div className="flex justify-between">
                        <span className="text-stone-500">Backend</span>
                        <span className="text-stone-900 dark:text-stone-100 font-medium">{data.techStack.backend}</span>
                      </div>
                    )}
                    {data.techStack.database && (
                      <div className="flex justify-between">
                        <span className="text-stone-500">Database</span>
                        <span className="text-stone-900 dark:text-stone-100 font-medium">{data.techStack.database}</span>
                      </div>
                    )}
                    {data.techStack.styling && (
                      <div className="flex justify-between">
                        <span className="text-stone-500">Styling</span>
                        <span className="text-stone-900 dark:text-stone-100 font-medium">{data.techStack.styling}</span>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            )}
          </Card>
        </div>

        {/* Next phase button */}
        <Button
          className="w-full gap-2"
          size="lg"
          onClick={() => navigate('/new/design-system')}
          disabled={!data.hasVision || !data.hasRoadmap}
        >
          Continue to Design System
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>

      {/* Vision Dialog */}
      <Dialog open={visionDialogOpen} onOpenChange={setVisionDialogOpen}>
        <DialogContent title="Product Vision" description="Define your product's core identity and value proposition">
          <div className="space-y-4">
            <Input
              label="Product Name"
              placeholder="e.g., TaskFlow, MetricsDash"
              value={visionForm.name}
              onChange={(e) => setVisionForm({ ...visionForm, name: e.target.value })}
            />
            <Textarea
              label="Description"
              placeholder="Briefly describe what your product does and who it's for..."
              value={visionForm.description}
              onChange={(e) => setVisionForm({ ...visionForm, description: e.target.value })}
            />
            <div className="space-y-2">
              <label className="text-sm font-medium text-stone-700 dark:text-stone-300">
                Problems Solved (up to 3)
              </label>
              {visionForm.problems.map((problem, i) => (
                <Input
                  key={i}
                  placeholder={`Problem ${i + 1}...`}
                  value={problem}
                  onChange={(e) => {
                    const updated = [...visionForm.problems]
                    updated[i] = e.target.value
                    setVisionForm({ ...visionForm, problems: updated })
                  }}
                />
              ))}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setVisionDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveVision} disabled={saving}>
              {saving && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
              Save Vision
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Roadmap Dialog */}
      <Dialog open={roadmapDialogOpen} onOpenChange={setRoadmapDialogOpen}>
        <DialogContent title="Product Roadmap" description="Define your feature sections in priority order">
          <div className="space-y-3">
            {roadmapForm.map((section, i) => (
              <div key={section.id} className="flex items-center gap-2">
                <GripVertical className="w-4 h-4 text-stone-400 cursor-grab" />
                <span className="w-6 h-6 rounded-full bg-stone-100 dark:bg-stone-800 flex items-center justify-center text-xs font-medium text-stone-500">
                  {i + 1}
                </span>
                <Input
                  placeholder="Section name (e.g., Authentication, Dashboard)"
                  value={section.title}
                  onChange={(e) => updateRoadmapSection(i, e.target.value)}
                  className="flex-1"
                />
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => removeRoadmapSection(i)}
                  className="text-stone-400 hover:text-rose-500"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
            <Button
              variant="outline"
              size="sm"
              onClick={addRoadmapSection}
              className="w-full mt-2"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Section
            </Button>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRoadmapDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveRoadmap} disabled={saving}>
              {saving && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
              Save Roadmap
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Tech Stack Dialog */}
      <Dialog open={techStackDialogOpen} onOpenChange={setTechStackDialogOpen}>
        <DialogContent title="Technology Stack" description="Choose your development technologies">
          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Frontend"
              options={frontendOptions}
              placeholder="Select framework..."
              value={techStackForm.frontend}
              onChange={(v) => setTechStackForm({ ...techStackForm, frontend: v })}
            />
            <Select
              label="Backend"
              options={backendOptions}
              placeholder="Select technology..."
              value={techStackForm.backend}
              onChange={(v) => setTechStackForm({ ...techStackForm, backend: v })}
            />
            <Select
              label="Database"
              options={databaseOptions}
              placeholder="Select database..."
              value={techStackForm.database}
              onChange={(v) => setTechStackForm({ ...techStackForm, database: v })}
            />
            <Select
              label="Styling"
              options={stylingOptions}
              placeholder="Select styling..."
              value={techStackForm.styling}
              onChange={(v) => setTechStackForm({ ...techStackForm, styling: v })}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setTechStackDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveTechStack} disabled={saving}>
              {saving && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
              Save Tech Stack
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  )
}
