import {
  Mail,
  Phone,
  Calendar,
  FileText,
  Linkedin,
  ArrowUpRight,
  ArrowDownLeft,
  Plus,
  ChevronDown,
} from 'lucide-react'
import type { ActivityTimelineProps, Activity } from '@/../product/sections/accounts-and-contacts/types'
import { useState } from 'react'

export function ActivityTimeline({
  activities,
  onViewActivity,
  onLogActivity,
}: ActivityTimelineProps) {
  const [showLogDropdown, setShowLogDropdown] = useState(false)

  const sortedActivities = [...activities].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  )

  const getIcon = (type: Activity['type']) => {
    switch (type) {
      case 'email':
        return <Mail className="w-4 h-4" />
      case 'call':
        return <Phone className="w-4 h-4" />
      case 'meeting':
        return <Calendar className="w-4 h-4" />
      case 'note':
        return <FileText className="w-4 h-4" />
      case 'linkedin':
        return <Linkedin className="w-4 h-4" />
    }
  }

  const getIconColor = (type: Activity['type']) => {
    switch (type) {
      case 'email':
        return 'bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400'
      case 'call':
        return 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400'
      case 'meeting':
        return 'bg-purple-100 text-purple-600 dark:bg-purple-950 dark:text-purple-400'
      case 'note':
        return 'bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-400'
      case 'linkedin':
        return 'bg-sky-100 text-sky-600 dark:bg-sky-950 dark:text-sky-400'
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24))

    if (diffDays === 0) {
      return `Today at ${date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`
    }
    if (diffDays === 1) {
      return `Yesterday at ${date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`
    }
    if (diffDays < 7) {
      return `${diffDays} days ago`
    }
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  const DirectionIcon = ({ direction }: { direction: Activity['direction'] }) => {
    if (!direction) return null
    return direction === 'outbound' ? (
      <ArrowUpRight className="w-3 h-3 text-slate-400" />
    ) : (
      <ArrowDownLeft className="w-3 h-3 text-emerald-500" />
    )
  }

  const logOptions: { type: Activity['type']; label: string; icon: React.ReactNode }[] = [
    { type: 'email', label: 'Log Email', icon: <Mail className="w-4 h-4" /> },
    { type: 'call', label: 'Log Call', icon: <Phone className="w-4 h-4" /> },
    { type: 'meeting', label: 'Log Meeting', icon: <Calendar className="w-4 h-4" /> },
    { type: 'note', label: 'Add Note', icon: <FileText className="w-4 h-4" /> },
    { type: 'linkedin', label: 'Log LinkedIn', icon: <Linkedin className="w-4 h-4" /> },
  ]

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Activity</h3>
        <div className="relative">
          <button
            onClick={() => setShowLogDropdown(!showLogDropdown)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            Log Activity
            <ChevronDown className="w-4 h-4" />
          </button>
          {showLogDropdown && (
            <div className="absolute top-full right-0 mt-1 w-48 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg z-10 py-1">
              {logOptions.map((option) => (
                <button
                  key={option.type}
                  onClick={() => {
                    onLogActivity?.(option.type)
                    setShowLogDropdown(false)
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-3"
                >
                  {option.icon}
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-5 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800" />

        <div className="space-y-4">
          {sortedActivities.map((activity) => (
            <div
              key={activity.id}
              onClick={() => onViewActivity?.(activity.id)}
              className="relative flex gap-4 cursor-pointer group"
            >
              {/* Icon */}
              <div
                className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${getIconColor(
                  activity.type
                )}`}
              >
                {getIcon(activity.type)}
              </div>

              {/* Content */}
              <div className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 group-hover:border-slate-300 dark:group-hover:border-slate-700 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-slate-900 dark:text-white">
                        {activity.subject}
                      </span>
                      <DirectionIcon direction={activity.direction} />
                    </div>
                    {activity.contactName && (
                      <span className="text-sm text-slate-500 dark:text-slate-400">
                        with {activity.contactName}
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-slate-400 dark:text-slate-500 whitespace-nowrap">
                    {formatDate(activity.timestamp)}
                  </span>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                  {activity.preview}
                </p>

                <div className="mt-3 flex items-center gap-4 text-xs text-slate-400 dark:text-slate-500">
                  <span className="capitalize">{activity.type}</span>
                  <span>by {activity.ownerName}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Empty state */}
      {sortedActivities.length === 0 && (
        <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
          <FileText className="w-10 h-10 mx-auto mb-3 text-slate-300 dark:text-slate-600" />
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
            No activity logged yet
          </p>
          <button
            onClick={() => onLogActivity?.('note')}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            Log First Activity
          </button>
        </div>
      )}
    </div>
  )
}
