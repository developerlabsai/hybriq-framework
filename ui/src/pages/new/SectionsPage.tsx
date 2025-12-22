import { useNavigate } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useMockMode } from '@/stores/projectStore'
import { ChevronRight, FileText, Code, CheckCircle, Clock } from 'lucide-react'
import { cn } from '@/lib/utils'

type SectionStatus = 'pending' | 'shaping' | 'spec_written' | 'implementing' | 'verified'

interface Section {
  id: string
  title: string
  description: string
  status: SectionStatus
}

export function SectionsPage() {
  const navigate = useNavigate()
  const isMock = useMockMode()

  const mockSections: Section[] = [
    { id: 'auth', title: 'Authentication', description: 'User login, registration, password reset', status: 'verified' },
    { id: 'dashboard', title: 'Dashboard', description: 'Main overview with metrics and charts', status: 'implementing' },
    { id: 'campaigns', title: 'Campaigns', description: 'Create and manage marketing campaigns', status: 'spec_written' },
    { id: 'analytics', title: 'Analytics', description: 'Performance tracking and reporting', status: 'pending' },
  ]

  const sections = isMock ? mockSections : mockSections

  const getStatusInfo = (status: SectionStatus) => {
    switch (status) {
      case 'verified':
        return { label: 'Verified', icon: CheckCircle, color: 'text-lime-600' }
      case 'implementing':
        return { label: 'Implementing', icon: Code, color: 'text-blue-600' }
      case 'spec_written':
        return { label: 'Spec Ready', icon: FileText, color: 'text-amber-600' }
      case 'shaping':
        return { label: 'Shaping', icon: Clock, color: 'text-purple-600' }
      case 'pending':
      default:
        return { label: 'Pending', icon: Clock, color: 'text-stone-400' }
    }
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
          <Button variant="outline" size="sm">
            Add Section
          </Button>
        </div>

        {/* Section list */}
        <div className="space-y-4">
          {sections.map((section) => {
            const statusInfo = getStatusInfo(section.status)
            const StatusIcon = statusInfo.icon

            return (
              <Card
                key={section.id}
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => navigate(`/new/sections/${section.id}`)}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          'w-10 h-10 rounded-lg flex items-center justify-center',
                          section.status === 'verified' && 'bg-lime-100 dark:bg-lime-900',
                          section.status === 'implementing' && 'bg-blue-100 dark:bg-blue-900',
                          section.status === 'spec_written' && 'bg-amber-100 dark:bg-amber-900',
                          (section.status === 'pending' || section.status === 'shaping') && 'bg-stone-100 dark:bg-stone-800'
                        )}
                      >
                        <StatusIcon className={cn('w-5 h-5', statusInfo.color)} />
                      </div>
                      <div>
                        <CardTitle>{section.title}</CardTitle>
                        <CardDescription>{section.description}</CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={cn('text-sm font-medium', statusInfo.color)}>
                        {statusInfo.label}
                      </span>
                      <ChevronRight className="w-5 h-5 text-stone-400" />
                    </div>
                  </div>
                </CardHeader>
              </Card>
            )
          })}
        </div>
      </div>
    </AppLayout>
  )
}
