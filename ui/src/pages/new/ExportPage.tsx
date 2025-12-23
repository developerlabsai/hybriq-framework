import { useState } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/components/ui/toast'
import { useMockMode } from '@/stores/projectStore'
import {
  Download, FileCode, FileJson, FolderArchive, Check, Loader2,
  MessageSquareText, Settings, Sparkles
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface ExportOption {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  iconBg: string
  features: string[]
}

const exportOptions: ExportOption[] = [
  {
    id: 'json',
    name: 'JSON Export',
    description: 'Export specs as structured JSON',
    icon: <FileJson className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
    iconBg: 'bg-blue-100 dark:bg-blue-900/30',
    features: ['Machine-readable format', 'API integration ready', 'Full metadata']
  },
  {
    id: 'markdown',
    name: 'Markdown Export',
    description: 'Export specs as markdown files',
    icon: <FileCode className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
    iconBg: 'bg-purple-100 dark:bg-purple-900/30',
    features: ['Human-readable', 'Git-friendly', 'Documentation ready']
  }
]

export function ExportPage() {
  const isMock = useMockMode()
  const { success, info } = useToast()
  const [exporting, setExporting] = useState<string | null>(null)
  const [includeFeedback, setIncludeFeedback] = useState(true)
  const [feedbackConfig] = useState({
    position: 'bottom-right' as 'bottom-right' | 'bottom-left',
    primaryColor: '#1C1917',
    categories: ['UI', 'Bug', 'Feature', 'Performance', 'Other']
  })

  async function handleExport(format: string) {
    setExporting(format)
    // Simulate export
    await new Promise(resolve => setTimeout(resolve, 1500))
    setExporting(null)

    const message = includeFeedback
      ? `Project exported as ${format.toUpperCase()} with feedback widget included`
      : `Project exported as ${format.toUpperCase()}`
    success('Export Complete', message)
  }

  async function copyCommand(command: string) {
    try {
      await navigator.clipboard.writeText(command)
      success('Command Copied', `Run in Claude Code: ${command}`)
    } catch {
      info('Command', command)
    }
  }

  function handleConfigureFeedback() {
    if (isMock) {
      success('Mock Mode', 'Would open feedback configuration')
    } else {
      copyCommand('/configure-feedback')
    }
  }

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-stone-900 dark:text-stone-100">
              Export Project
            </h1>
            <p className="text-stone-600 dark:text-stone-400 mt-1">
              Export your specifications and project structure
            </p>
          </div>
          <Badge variant={isMock ? 'warning' : 'success'}>
            {isMock ? 'Mock Mode' : 'Live Mode'}
          </Badge>
        </div>

        {/* Feedback Widget Toggle */}
        <Card className={cn(
          "border-2 transition-colors",
          includeFeedback ? "border-lime-500 bg-lime-50/50 dark:bg-lime-950/20" : "border-stone-200 dark:border-stone-700"
        )}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-lime-500 to-teal-500 flex items-center justify-center">
                  <MessageSquareText className="w-5 h-5 text-white" />
                </div>
                <div>
                  <CardTitle className="flex items-center gap-2">
                    Feedback Widget
                    <Badge variant="default" className="text-xs">
                      <Sparkles className="w-3 h-3 mr-1" />
                      Recommended
                    </Badge>
                  </CardTitle>
                  <CardDescription>
                    Collect user feedback directly from your deployed application
                  </CardDescription>
                </div>
              </div>
              <button
                onClick={() => setIncludeFeedback(!includeFeedback)}
                className={cn(
                  "w-12 h-6 rounded-full transition-colors relative",
                  includeFeedback ? "bg-lime-500" : "bg-stone-300 dark:bg-stone-600"
                )}
              >
                <div className={cn(
                  "w-5 h-5 rounded-full bg-white shadow-sm transition-transform absolute top-0.5",
                  includeFeedback ? "translate-x-6" : "translate-x-0.5"
                )} />
              </button>
            </div>
          </CardHeader>
          {includeFeedback && (
            <CardContent className="pt-0">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-3">
                  <h4 className="text-sm font-medium text-stone-900 dark:text-stone-100">
                    What's Included
                  </h4>
                  <ul className="space-y-2 text-sm text-stone-600 dark:text-stone-400">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-lime-500" />
                      Floating feedback button widget
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-lime-500" />
                      Multi-step feedback form
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-lime-500" />
                      Screenshot capture support
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-lime-500" />
                      Automatic context collection
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-lime-500" />
                      Priority-based task generation
                    </li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="text-sm font-medium text-stone-900 dark:text-stone-100">
                    Feedback Flow
                  </h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-stone-600 dark:text-stone-400">
                      <div className="w-6 h-6 rounded-full bg-stone-200 dark:bg-stone-700 flex items-center justify-center text-xs font-medium">1</div>
                      User submits feedback via widget
                    </div>
                    <div className="flex items-center gap-2 text-sm text-stone-600 dark:text-stone-400">
                      <div className="w-6 h-6 rounded-full bg-stone-200 dark:bg-stone-700 flex items-center justify-center text-xs font-medium">2</div>
                      Feedback analyzed and prioritized
                    </div>
                    <div className="flex items-center gap-2 text-sm text-stone-600 dark:text-stone-400">
                      <div className="w-6 h-6 rounded-full bg-stone-200 dark:bg-stone-700 flex items-center justify-center text-xs font-medium">3</div>
                      Tasks created for review
                    </div>
                    <div className="flex items-center gap-2 text-sm text-stone-600 dark:text-stone-400">
                      <div className="w-6 h-6 rounded-full bg-stone-200 dark:bg-stone-700 flex items-center justify-center text-xs font-medium">4</div>
                      Fix with Claude Code using SpecKit
                    </div>
                  </div>
                </div>
              </div>

              {/* Configuration */}
              <div className="mt-4 pt-4 border-t border-stone-200 dark:border-stone-700">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-stone-600 dark:text-stone-400">
                    <span className="font-medium text-stone-900 dark:text-stone-100">Position:</span> {feedbackConfig.position}
                    <span className="mx-2">•</span>
                    <span className="font-medium text-stone-900 dark:text-stone-100">Categories:</span> {feedbackConfig.categories.length}
                  </div>
                  <Button variant="outline" size="sm" onClick={handleConfigureFeedback}>
                    <Settings className="w-4 h-4 mr-2" />
                    Configure
                  </Button>
                </div>
              </div>
            </CardContent>
          )}
        </Card>

        {/* Export Options */}
        <div className="grid gap-4 md:grid-cols-2">
          {exportOptions.map(option => (
            <Card key={option.id}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", option.iconBg)}>
                    {option.icon}
                  </div>
                  <div>
                    <CardTitle>{option.name}</CardTitle>
                    <CardDescription>{option.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-1">
                  {option.features.map(feature => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-stone-600 dark:text-stone-400">
                      <Check className="w-4 h-4 text-lime-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full"
                  onClick={() => handleExport(option.id)}
                  disabled={exporting === option.id}
                >
                  {exporting === option.id ? (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  ) : (
                    <Download className="w-4 h-4 mr-2" />
                  )}
                  Export {option.name.split(' ')[0]}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Full Archive */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-lime-100 dark:bg-lime-900/30 flex items-center justify-center">
                <FolderArchive className="w-5 h-5 text-lime-600 dark:text-lime-400" />
              </div>
              <div>
                <CardTitle>Full Project Archive</CardTitle>
                <CardDescription>
                  Export complete project structure with specs, standards, and configuration
                  {includeFeedback && ' + Feedback Widget'}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Button
              className="w-full"
              variant="default"
              onClick={() => handleExport('zip')}
              disabled={exporting === 'zip'}
            >
              {exporting === 'zip' ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : (
                <Download className="w-4 h-4 mr-2" />
              )}
              Export Full Archive (.zip)
            </Button>
          </CardContent>
        </Card>

        {/* What's Included */}
        <Card>
          <CardHeader>
            <CardTitle>What's Included</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <h4 className="font-medium text-stone-900 dark:text-stone-100">Specifications</h4>
                <ul className="space-y-1 text-sm text-stone-600 dark:text-stone-400">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-lime-500" /> Product vision & roadmap</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-lime-500" /> Design system tokens</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-lime-500" /> Section specifications</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-lime-500" /> Task breakdowns</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium text-stone-900 dark:text-stone-100">Configuration</h4>
                <ul className="space-y-1 text-sm text-stone-600 dark:text-stone-400">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-lime-500" /> Technology stack config</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-lime-500" /> Coding standards</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-lime-500" /> Project structure</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-lime-500" /> Claude integration files</li>
                </ul>
              </div>
              {includeFeedback && (
                <div className="space-y-2">
                  <h4 className="font-medium text-stone-900 dark:text-stone-100">Feedback System</h4>
                  <ul className="space-y-1 text-sm text-stone-600 dark:text-stone-400">
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-lime-500" /> FeedbackWidget component</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-lime-500" /> API routes for submission</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-lime-500" /> Database schema</li>
                    <li className="flex items-center gap-2"><Check className="w-4 h-4 text-lime-500" /> Integration guide</li>
                  </ul>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
