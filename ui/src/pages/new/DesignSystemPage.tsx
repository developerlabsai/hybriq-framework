import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Dialog, DialogContent, DialogFooter } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/components/ui/toast'
import { useMockMode } from '@/stores/projectStore'
import { dataService, type DesignSystemData } from '@/services/dataService'
import { Palette, Type, Component, ChevronRight, Check, Loader2 } from 'lucide-react'

// Font options
const fontOptions = [
  { value: 'DM Sans', label: 'DM Sans' },
  { value: 'Inter', label: 'Inter' },
  { value: 'Roboto', label: 'Roboto' },
  { value: 'Open Sans', label: 'Open Sans' },
  { value: 'Lato', label: 'Lato' },
  { value: 'Poppins', label: 'Poppins' },
  { value: 'Montserrat', label: 'Montserrat' },
  { value: 'Source Sans Pro', label: 'Source Sans Pro' },
]

const monoFontOptions = [
  { value: 'IBM Plex Mono', label: 'IBM Plex Mono' },
  { value: 'Fira Code', label: 'Fira Code' },
  { value: 'JetBrains Mono', label: 'JetBrains Mono' },
  { value: 'Source Code Pro', label: 'Source Code Pro' },
  { value: 'Roboto Mono', label: 'Roboto Mono' },
]

// Component presets
const componentPresets = [
  'Button', 'Input', 'Textarea', 'Select', 'Checkbox', 'Radio',
  'Card', 'Modal', 'Dropdown', 'Tabs', 'Toast', 'Badge',
  'Avatar', 'Table', 'Pagination', 'Breadcrumb', 'Alert', 'Progress'
]

export function DesignSystemPage() {
  const navigate = useNavigate()
  const isMock = useMockMode()
  const { success, error: showError } = useToast()
  const [data, setData] = useState<DesignSystemData | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  // Dialog states
  const [colorsDialogOpen, setColorsDialogOpen] = useState(false)
  const [typographyDialogOpen, setTypographyDialogOpen] = useState(false)
  const [componentsDialogOpen, setComponentsDialogOpen] = useState(false)

  // Form states
  const [colorsForm, setColorsForm] = useState({
    primary: '#1C1917',
    secondary: '#65A30D',
    accent: '#0D9488',
    background: '#FAFAF9',
    foreground: '#1C1917',
  })

  const [typographyForm, setTypographyForm] = useState({
    heading: 'DM Sans',
    body: 'DM Sans',
    mono: 'IBM Plex Mono',
  })

  const [componentsForm, setComponentsForm] = useState<string[]>([])

  useEffect(() => {
    dataService.setMode(isMock)
    loadData()
  }, [isMock])

  async function loadData() {
    setLoading(true)
    try {
      const designData = await dataService.getDesignSystemData()
      setData(designData)

      // Initialize forms with existing data
      if (designData.colors) {
        setColorsForm({
          primary: designData.colors.primary || '#1C1917',
          secondary: designData.colors.secondary || '#65A30D',
          accent: designData.colors.accent || '#0D9488',
          background: designData.colors.background || '#FAFAF9',
          foreground: designData.colors.foreground || '#1C1917',
        })
      }
      if (designData.typography) {
        setTypographyForm({
          heading: designData.typography.heading,
          body: designData.typography.body,
          mono: designData.typography.mono,
        })
      }
      if (designData.components) {
        setComponentsForm(designData.components)
      }
    } finally {
      setLoading(false)
    }
  }

  // Hex color validation
  function isValidHexColor(color: string): boolean {
    return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color)
  }

  // Colors handlers
  async function handleSaveColors() {
    if (!colorsForm.primary) {
      showError('Validation Error', 'Primary color is required')
      return
    }

    // Validate all color formats
    const colorEntries = Object.entries(colorsForm) as [string, string][]
    for (const [name, value] of colorEntries) {
      if (value && !isValidHexColor(value)) {
        showError('Validation Error', `Invalid ${name} color format. Use hex format (e.g., #1C1917)`)
        return
      }
    }

    setSaving(true)
    try {
      await dataService.updateColors(colorsForm)

      setData(prev => prev ? {
        ...prev,
        hasColors: true,
        colors: colorsForm,
      } : null)

      setColorsDialogOpen(false)
      success('Colors Saved', 'Color tokens have been updated')
    } catch (err) {
      showError('Save Failed', 'Failed to save colors. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  // Typography handlers
  async function handleSaveTypography() {
    if (!typographyForm.heading || !typographyForm.body) {
      showError('Validation Error', 'Heading and body fonts are required')
      return
    }

    setSaving(true)
    try {
      await dataService.updateTypography(typographyForm)

      setData(prev => prev ? {
        ...prev,
        hasTypography: true,
        typography: typographyForm,
      } : null)

      setTypographyDialogOpen(false)
      success('Typography Saved', 'Font settings have been updated')
    } catch (err) {
      showError('Save Failed', 'Failed to save typography. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  // Components handlers
  function toggleComponent(comp: string) {
    if (componentsForm.includes(comp)) {
      setComponentsForm(componentsForm.filter(c => c !== comp))
    } else {
      setComponentsForm([...componentsForm, comp])
    }
  }

  async function handleSaveComponents() {
    if (componentsForm.length === 0) {
      showError('Validation Error', 'Select at least one component')
      return
    }

    setSaving(true)
    try {
      await dataService.updateComponents(componentsForm)

      setData(prev => prev ? {
        ...prev,
        hasComponents: true,
        components: componentsForm,
      } : null)

      setComponentsDialogOpen(false)
      success('Components Saved', `${componentsForm.length} components selected`)
    } catch (err) {
      showError('Save Failed', 'Failed to save components. Please try again.')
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
              Design System
            </h1>
            <p className="text-stone-600 dark:text-stone-400 mt-1">
              Define colors, typography, and component specifications
            </p>
          </div>
          <Badge variant={isMock ? 'warning' : 'success'}>
            {isMock ? 'Mock Mode' : 'Live Mode'}
          </Badge>
        </div>

        {/* Steps */}
        <div className="space-y-4">
          {/* Colors */}
          <Card className={data.hasColors ? 'border-lime-500 dark:border-lime-600' : ''}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    data.hasColors
                      ? 'bg-lime-100 dark:bg-lime-900/30'
                      : 'bg-stone-100 dark:bg-stone-800'
                  }`}>
                    <Palette className={`w-5 h-5 ${
                      data.hasColors
                        ? 'text-lime-600 dark:text-lime-400'
                        : 'text-stone-600 dark:text-stone-400'
                    }`} />
                  </div>
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      Color Tokens
                      {data.hasColors && <Check className="w-4 h-4 text-lime-600" />}
                    </CardTitle>
                    <CardDescription>Primary, secondary, accent, and semantic colors</CardDescription>
                  </div>
                </div>
                <Button
                  variant={data.hasColors ? 'outline' : 'default'}
                  size="sm"
                  onClick={() => setColorsDialogOpen(true)}
                >
                  {data.hasColors ? 'Edit' : 'Define'}
                </Button>
              </div>
            </CardHeader>
            {data.hasColors && data.colors && (
              <CardContent className="pt-0">
                <div className="ml-13 border-l-2 border-lime-200 dark:border-lime-800 pl-4">
                  <div className="flex gap-4">
                    {Object.entries(data.colors).slice(0, 5).map(([name, color]) => (
                      <div key={name} className="flex flex-col items-center gap-1.5">
                        <div
                          className="w-10 h-10 rounded-lg border border-stone-200 dark:border-stone-700 shadow-sm"
                          style={{ backgroundColor: color }}
                        />
                        <span className="text-xs text-stone-500 capitalize">{name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            )}
          </Card>

          {/* Typography */}
          <Card className={data.hasTypography ? 'border-lime-500 dark:border-lime-600' : ''}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    data.hasTypography
                      ? 'bg-lime-100 dark:bg-lime-900/30'
                      : 'bg-stone-100 dark:bg-stone-800'
                  }`}>
                    <Type className={`w-5 h-5 ${
                      data.hasTypography
                        ? 'text-lime-600 dark:text-lime-400'
                        : 'text-stone-600 dark:text-stone-400'
                    }`} />
                  </div>
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      Typography
                      {data.hasTypography && <Check className="w-4 h-4 text-lime-600" />}
                    </CardTitle>
                    <CardDescription>Fonts, sizes, weights, line heights</CardDescription>
                  </div>
                </div>
                <Button
                  variant={data.hasTypography ? 'outline' : 'default'}
                  size="sm"
                  onClick={() => setTypographyDialogOpen(true)}
                >
                  {data.hasTypography ? 'Edit' : 'Define'}
                </Button>
              </div>
            </CardHeader>
            {data.hasTypography && data.typography && (
              <CardContent className="pt-0">
                <div className="ml-13 border-l-2 border-lime-200 dark:border-lime-800 pl-4">
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-stone-500 text-xs mb-1">Heading</p>
                      <p className="font-semibold text-stone-900 dark:text-stone-100">{data.typography.heading}</p>
                    </div>
                    <div>
                      <p className="text-stone-500 text-xs mb-1">Body</p>
                      <p className="font-semibold text-stone-900 dark:text-stone-100">{data.typography.body}</p>
                    </div>
                    <div>
                      <p className="text-stone-500 text-xs mb-1">Monospace</p>
                      <p className="font-semibold text-stone-900 dark:text-stone-100 font-mono">{data.typography.mono}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            )}
          </Card>

          {/* Components */}
          <Card className={data.hasComponents ? 'border-lime-500 dark:border-lime-600' : ''}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    data.hasComponents
                      ? 'bg-lime-100 dark:bg-lime-900/30'
                      : 'bg-stone-100 dark:bg-stone-800'
                  }`}>
                    <Component className={`w-5 h-5 ${
                      data.hasComponents
                        ? 'text-lime-600 dark:text-lime-400'
                        : 'text-stone-600 dark:text-stone-400'
                    }`} />
                  </div>
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      Components
                      {data.hasComponents && <Check className="w-4 h-4 text-lime-600" />}
                    </CardTitle>
                    <CardDescription>Button, Input, Card, Modal specifications</CardDescription>
                  </div>
                </div>
                <Button
                  variant={data.hasComponents ? 'outline' : 'default'}
                  size="sm"
                  onClick={() => setComponentsDialogOpen(true)}
                >
                  {data.hasComponents ? 'Edit' : 'Define'}
                </Button>
              </div>
            </CardHeader>
            {data.hasComponents && data.components.length > 0 && (
              <CardContent className="pt-0">
                <div className="ml-13 border-l-2 border-lime-200 dark:border-lime-800 pl-4">
                  <div className="flex flex-wrap gap-2">
                    {data.components.map((comp) => (
                      <Badge key={comp} variant="default">
                        {comp}
                      </Badge>
                    ))}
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
          onClick={() => navigate('/new/sections')}
          disabled={!data.hasColors}
        >
          Continue to Sections
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>

      {/* Colors Dialog */}
      <Dialog open={colorsDialogOpen} onOpenChange={setColorsDialogOpen}>
        <DialogContent title="Color Tokens" description="Define your brand and UI colors">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-stone-700 dark:text-stone-300">Primary</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={colorsForm.primary}
                  onChange={(e) => setColorsForm({ ...colorsForm, primary: e.target.value })}
                  className="w-10 h-10 rounded border border-stone-200 dark:border-stone-700 cursor-pointer"
                />
                <Input
                  value={colorsForm.primary}
                  onChange={(e) => setColorsForm({ ...colorsForm, primary: e.target.value })}
                  className="flex-1 font-mono text-sm"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-stone-700 dark:text-stone-300">Secondary</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={colorsForm.secondary}
                  onChange={(e) => setColorsForm({ ...colorsForm, secondary: e.target.value })}
                  className="w-10 h-10 rounded border border-stone-200 dark:border-stone-700 cursor-pointer"
                />
                <Input
                  value={colorsForm.secondary}
                  onChange={(e) => setColorsForm({ ...colorsForm, secondary: e.target.value })}
                  className="flex-1 font-mono text-sm"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-stone-700 dark:text-stone-300">Accent</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={colorsForm.accent}
                  onChange={(e) => setColorsForm({ ...colorsForm, accent: e.target.value })}
                  className="w-10 h-10 rounded border border-stone-200 dark:border-stone-700 cursor-pointer"
                />
                <Input
                  value={colorsForm.accent}
                  onChange={(e) => setColorsForm({ ...colorsForm, accent: e.target.value })}
                  className="flex-1 font-mono text-sm"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-stone-700 dark:text-stone-300">Background</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={colorsForm.background}
                  onChange={(e) => setColorsForm({ ...colorsForm, background: e.target.value })}
                  className="w-10 h-10 rounded border border-stone-200 dark:border-stone-700 cursor-pointer"
                />
                <Input
                  value={colorsForm.background}
                  onChange={(e) => setColorsForm({ ...colorsForm, background: e.target.value })}
                  className="flex-1 font-mono text-sm"
                />
              </div>
            </div>
          </div>

          {/* Color Preview */}
          <div className="mt-4 p-4 rounded-lg border border-stone-200 dark:border-stone-700" style={{ backgroundColor: colorsForm.background }}>
            <p className="text-sm font-medium mb-2" style={{ color: colorsForm.primary }}>Preview</p>
            <div className="flex gap-2">
              <div className="px-3 py-1.5 rounded text-white text-sm" style={{ backgroundColor: colorsForm.primary }}>Primary</div>
              <div className="px-3 py-1.5 rounded text-white text-sm" style={{ backgroundColor: colorsForm.secondary }}>Secondary</div>
              <div className="px-3 py-1.5 rounded text-white text-sm" style={{ backgroundColor: colorsForm.accent }}>Accent</div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setColorsDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveColors} disabled={saving}>
              {saving && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
              Save Colors
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Typography Dialog */}
      <Dialog open={typographyDialogOpen} onOpenChange={setTypographyDialogOpen}>
        <DialogContent title="Typography" description="Choose your font families">
          <div className="space-y-4">
            <Select
              label="Heading Font"
              options={fontOptions}
              value={typographyForm.heading}
              onChange={(v) => setTypographyForm({ ...typographyForm, heading: v })}
              placeholder="Select heading font..."
            />
            <Select
              label="Body Font"
              options={fontOptions}
              value={typographyForm.body}
              onChange={(v) => setTypographyForm({ ...typographyForm, body: v })}
              placeholder="Select body font..."
            />
            <Select
              label="Monospace Font"
              options={monoFontOptions}
              value={typographyForm.mono}
              onChange={(v) => setTypographyForm({ ...typographyForm, mono: v })}
              placeholder="Select monospace font..."
            />

            {/* Typography Preview */}
            <div className="p-4 rounded-lg border border-stone-200 dark:border-stone-700 space-y-2">
              <h3 className="text-lg font-semibold" style={{ fontFamily: typographyForm.heading }}>
                Heading Preview
              </h3>
              <p className="text-sm text-stone-600 dark:text-stone-400" style={{ fontFamily: typographyForm.body }}>
                This is body text. It should be easy to read and comfortable for long-form content.
              </p>
              <code className="text-xs bg-stone-100 dark:bg-stone-800 px-2 py-1 rounded" style={{ fontFamily: typographyForm.mono }}>
                const code = "monospace preview";
              </code>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setTypographyDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveTypography} disabled={saving}>
              {saving && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
              Save Typography
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Components Dialog */}
      <Dialog open={componentsDialogOpen} onOpenChange={setComponentsDialogOpen}>
        <DialogContent title="UI Components" description="Select the components you need for your design system">
          <div className="grid grid-cols-3 gap-2">
            {componentPresets.map((comp) => (
              <button
                key={comp}
                onClick={() => toggleComponent(comp)}
                className={`px-3 py-2 rounded-lg border text-sm font-medium transition-colors ${
                  componentsForm.includes(comp)
                    ? 'bg-lime-100 border-lime-500 text-lime-700 dark:bg-lime-900/30 dark:border-lime-600 dark:text-lime-400'
                    : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100 dark:bg-stone-800 dark:border-stone-700 dark:text-stone-400 dark:hover:bg-stone-700'
                }`}
              >
                {comp}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-stone-200 dark:border-stone-700">
            <p className="text-sm text-stone-500">
              {componentsForm.length} components selected
            </p>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setComponentsForm(componentPresets)}
              >
                Select All
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setComponentsForm([])}
              >
                Clear
              </Button>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setComponentsDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveComponents} disabled={saving}>
              {saving && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
              Save Components
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  )
}
