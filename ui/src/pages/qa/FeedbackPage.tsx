import { useState, useEffect } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useMockMode } from '@/stores/projectStore'
import { useToast } from '@/components/ui/toast'
import {
  MessageSquareText, Bug, Lightbulb, HelpCircle, Star, Copy,
  ChevronRight, Clock, CheckCircle2, AlertCircle, Loader2,
  Image, Monitor, Smartphone, ArrowUpRight
} from 'lucide-react'
import { cn } from '@/lib/utils'

type FeedbackType = 'feature' | 'bug' | 'improvement' | 'question'
type FeedbackStatus = 'pending' | 'reviewed' | 'in_progress' | 'resolved' | 'wont_fix'
type FeedbackPriority = 'critical' | 'high' | 'medium' | 'low'

interface FeedbackItem {
  id: string
  type: FeedbackType
  category: string
  title: string
  description: string
  priority: FeedbackPriority
  status: FeedbackStatus
  screenshot?: string
  context: {
    page: string
    device: string
    timestamp: string
  }
  command: string
}

// Mock feedback data
const mockFeedback: FeedbackItem[] = [
  {
    id: 'fb-001',
    type: 'bug',
    category: 'UI',
    title: 'Button alignment broken on mobile',
    description: 'The submit button overlaps with the form fields on iPhone screens.',
    priority: 'high',
    status: 'pending',
    screenshot: '/screenshots/fb-001.png',
    context: {
      page: '/checkout',
      device: 'mobile',
      timestamp: '2024-01-15T10:30:00Z'
    },
    command: '/qa:fix --feedback fb-001'
  },
  {
    id: 'fb-002',
    type: 'feature',
    category: 'Analytics',
    title: 'Add export to CSV option',
    description: 'Would be great to export analytics data to CSV for offline analysis.',
    priority: 'medium',
    status: 'pending',
    context: {
      page: '/analytics',
      device: 'desktop',
      timestamp: '2024-01-14T15:45:00Z'
    },
    command: '/implement analytics-csv-export'
  },
  {
    id: 'fb-003',
    type: 'bug',
    category: 'Performance',
    title: 'Dashboard loads slowly with many items',
    description: 'When there are 100+ items, the dashboard takes 5+ seconds to load.',
    priority: 'critical',
    status: 'in_progress',
    context: {
      page: '/dashboard',
      device: 'desktop',
      timestamp: '2024-01-13T09:15:00Z'
    },
    command: '/qa:fix --feedback fb-003'
  },
  {
    id: 'fb-004',
    type: 'improvement',
    category: 'UI',
    title: 'Dark mode contrast could be better',
    description: 'Some text is hard to read in dark mode, especially in the sidebar.',
    priority: 'low',
    status: 'reviewed',
    context: {
      page: '/settings',
      device: 'desktop',
      timestamp: '2024-01-12T18:20:00Z'
    },
    command: '/qa:fix --feedback fb-004'
  },
  {
    id: 'fb-005',
    type: 'question',
    category: 'Documentation',
    title: 'How to integrate with Slack?',
    description: 'Is there a way to send notifications to Slack when events happen?',
    priority: 'low',
    status: 'resolved',
    context: {
      page: '/integrations',
      device: 'desktop',
      timestamp: '2024-01-11T11:00:00Z'
    },
    command: '/docs slack-integration'
  }
]

function getTypeIcon(type: FeedbackType) {
  switch (type) {
    case 'bug': return <Bug className="w-4 h-4" />
    case 'feature': return <Lightbulb className="w-4 h-4" />
    case 'improvement': return <Star className="w-4 h-4" />
    case 'question': return <HelpCircle className="w-4 h-4" />
  }
}

function getTypeColor(type: FeedbackType): string {
  switch (type) {
    case 'bug': return 'text-rose-600 bg-rose-50 dark:bg-rose-950/30'
    case 'feature': return 'text-purple-600 bg-purple-50 dark:bg-purple-950/30'
    case 'improvement': return 'text-amber-600 bg-amber-50 dark:bg-amber-950/30'
    case 'question': return 'text-blue-600 bg-blue-50 dark:bg-blue-950/30'
  }
}

function getStatusBadge(status: FeedbackStatus) {
  switch (status) {
    case 'pending':
      return <Badge variant="default"><Clock className="w-3 h-3 mr-1" />Pending</Badge>
    case 'reviewed':
      return <Badge variant="warning"><CheckCircle2 className="w-3 h-3 mr-1" />Reviewed</Badge>
    case 'in_progress':
      return <Badge variant="info"><Loader2 className="w-3 h-3 mr-1 animate-spin" />In Progress</Badge>
    case 'resolved':
      return <Badge variant="success"><CheckCircle2 className="w-3 h-3 mr-1" />Resolved</Badge>
    case 'wont_fix':
      return <Badge variant="error"><AlertCircle className="w-3 h-3 mr-1" />Won't Fix</Badge>
  }
}

function getPriorityBadge(priority: FeedbackPriority) {
  switch (priority) {
    case 'critical': return <Badge variant="error">Critical</Badge>
    case 'high': return <Badge variant="warning">High</Badge>
    case 'medium': return <Badge variant="default">Medium</Badge>
    case 'low': return <Badge variant="default" className="opacity-60">Low</Badge>
  }
}

export function FeedbackPage() {
  const isMock = useMockMode()
  const { success, info } = useToast()
  const [feedback, setFeedback] = useState<FeedbackItem[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedItem, setSelectedItem] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState('all')

  useEffect(() => {
    loadFeedback()
  }, [isMock])

  async function loadFeedback() {
    setLoading(true)
    // Simulate loading
    await new Promise(resolve => setTimeout(resolve, 500))
    setFeedback(mockFeedback)
    setLoading(false)
  }

  async function copyCommand(command: string) {
    try {
      await navigator.clipboard.writeText(command)
      success('Command Copied', `Run in Claude Code: ${command}`)
    } catch {
      info('Command', command)
    }
  }

  function handleFixFeedback(item: FeedbackItem) {
    if (isMock) {
      success('Mock Mode', `Would run: ${item.command}`)
    } else {
      copyCommand(item.command)
    }
  }

  function handleFixAll() {
    const command = '/qa:fix --all-feedback'
    if (isMock) {
      success('Mock Mode', `Would run: ${command}`)
    } else {
      copyCommand(command)
    }
  }

  const filteredFeedback = feedback.filter(item => {
    if (activeTab === 'all') return true
    if (activeTab === 'pending') return item.status === 'pending'
    if (activeTab === 'in_progress') return item.status === 'in_progress'
    if (activeTab === 'resolved') return item.status === 'resolved' || item.status === 'wont_fix'
    return true
  })

  const pendingCount = feedback.filter(f => f.status === 'pending').length
  const inProgressCount = feedback.filter(f => f.status === 'in_progress').length
  const criticalCount = feedback.filter(f => f.priority === 'critical' && f.status !== 'resolved').length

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
              User Feedback
            </h1>
            <p className="text-stone-600 dark:text-stone-400 mt-1">
              Review and address feedback from your deployed application
            </p>
          </div>
          <Badge variant={isMock ? 'warning' : 'success'}>
            {isMock ? 'Mock Mode' : 'Live Mode'}
          </Badge>
        </div>

        {/* Info banner */}
        {!isMock && (
          <div className="p-4 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              <strong>Review Flow:</strong> Click on feedback to copy the fix command.
              Run it in Claude Code to review, create a spec, and implement the fix.
            </p>
          </div>
        )}

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="py-4 text-center">
              <div className="text-3xl font-bold text-stone-900 dark:text-stone-100">
                {feedback.length}
              </div>
              <div className="text-sm text-stone-500 flex items-center justify-center gap-1 mt-1">
                <MessageSquareText className="w-4 h-4" />
                Total Feedback
              </div>
            </CardContent>
          </Card>
          <Card className={pendingCount > 0 ? 'border-amber-200 dark:border-amber-800' : ''}>
            <CardContent className="py-4 text-center">
              <div className={cn("text-3xl font-bold", pendingCount > 0 ? "text-amber-600" : "text-stone-400")}>
                {pendingCount}
              </div>
              <div className="text-sm text-stone-500 flex items-center justify-center gap-1 mt-1">
                <Clock className="w-4 h-4" />
                Pending Review
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="py-4 text-center">
              <div className={cn("text-3xl font-bold", inProgressCount > 0 ? "text-blue-600" : "text-stone-400")}>
                {inProgressCount}
              </div>
              <div className="text-sm text-stone-500 flex items-center justify-center gap-1 mt-1">
                <Loader2 className="w-4 h-4" />
                In Progress
              </div>
            </CardContent>
          </Card>
          <Card className={criticalCount > 0 ? 'border-rose-200 dark:border-rose-800' : ''}>
            <CardContent className="py-4 text-center">
              <div className={cn("text-3xl font-bold", criticalCount > 0 ? "text-rose-600" : "text-stone-400")}>
                {criticalCount}
              </div>
              <div className="text-sm text-stone-500 flex items-center justify-center gap-1 mt-1">
                <AlertCircle className="w-4 h-4" />
                Critical
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        {pendingCount > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Process multiple feedback items at once</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                <Button onClick={handleFixAll}>
                  {isMock ? null : <Copy className="w-4 h-4 mr-2" />}
                  Process All Pending ({pendingCount})
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Feedback List */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Feedback Items</CardTitle>
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList>
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="pending">Pending</TabsTrigger>
                  <TabsTrigger value="in_progress">In Progress</TabsTrigger>
                  <TabsTrigger value="resolved">Resolved</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </CardHeader>
          <CardContent>
            {filteredFeedback.length === 0 ? (
              <div className="text-center py-8">
                <CheckCircle2 className="w-12 h-12 text-lime-500 mx-auto mb-3" />
                <h3 className="text-lg font-medium text-stone-900 dark:text-stone-100">
                  No Feedback Here
                </h3>
                <p className="text-stone-500 dark:text-stone-400 mt-1">
                  {activeTab === 'pending' ? 'All feedback has been reviewed!' : 'No feedback items match this filter.'}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredFeedback.map(item => (
                  <div
                    key={item.id}
                    onClick={() => {
                      setSelectedItem(item.id)
                      handleFixFeedback(item)
                    }}
                    className={cn(
                      "flex items-start gap-4 p-4 rounded-lg border cursor-pointer transition-all",
                      "hover:shadow-md hover:scale-[1.005]",
                      selectedItem === item.id
                        ? "ring-2 ring-lime-500 border-lime-500"
                        : "border-stone-200 dark:border-stone-700",
                      item.status === 'resolved' && "opacity-60"
                    )}
                  >
                    {/* Type Icon */}
                    <div className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
                      getTypeColor(item.type)
                    )}>
                      {getTypeIcon(item.type)}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-stone-900 dark:text-stone-100">
                          {item.title}
                        </span>
                        <Badge variant="default" className="text-xs capitalize">
                          {item.type}
                        </Badge>
                        <Badge variant="default" className="text-xs">
                          {item.category}
                        </Badge>
                      </div>
                      <p className="text-sm text-stone-600 dark:text-stone-400 mt-1 line-clamp-2">
                        {item.description}
                      </p>
                      <div className="flex items-center gap-3 mt-2 text-xs text-stone-500">
                        <span className="flex items-center gap-1">
                          {item.context.device === 'mobile' ? (
                            <Smartphone className="w-3 h-3" />
                          ) : (
                            <Monitor className="w-3 h-3" />
                          )}
                          {item.context.page}
                        </span>
                        {item.screenshot && (
                          <span className="flex items-center gap-1">
                            <Image className="w-3 h-3" />
                            Screenshot attached
                          </span>
                        )}
                        <span>
                          {new Date(item.context.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    {/* Right side */}
                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <div className="flex items-center gap-2">
                        {getPriorityBadge(item.priority)}
                        {getStatusBadge(item.status)}
                      </div>
                      <div className="flex items-center gap-1 text-stone-400">
                        {isMock ? (
                          <ArrowUpRight className="w-4 h-4" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
