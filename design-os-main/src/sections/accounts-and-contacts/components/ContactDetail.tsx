import { useState } from 'react'
import {
  ArrowLeft,
  Mail,
  Phone,
  Linkedin,
  Building2,
  Star,
  ChevronDown,
  Calendar,
  Play,
  Pause,
  CheckCircle2,
  XCircle,
  MessageSquare,
  TrendingUp,
  Users,
  DollarSign,
  Zap,
  Clock,
  BarChart3,
} from 'lucide-react'
import type { ContactDetailProps, Contact, SequenceEnrollment } from '@/../product/sections/accounts-and-contacts/types'
import { ActivityTimeline } from './ActivityTimeline'

type TabId = 'activity' | 'sequences' | 'scoring'

export function ContactDetail({
  contact,
  activities,
  enrollments,
  owners,
  onAssignOwner,
  onViewAccount,
  onEnrollInSequence,
  onRemoveFromSequence,
}: ContactDetailProps) {
  const [activeTab, setActiveTab] = useState<TabId>('activity')
  const [showOwnerDropdown, setShowOwnerDropdown] = useState(false)

  const tabs: { id: TabId; label: string; count?: number }[] = [
    { id: 'activity', label: 'Activity', count: activities.length },
    { id: 'sequences', label: 'Sequences', count: enrollments.length },
    { id: 'scoring', label: 'Scoring' },
  ]

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-emerald-600 dark:text-emerald-400'
    if (score >= 70) return 'text-blue-600 dark:text-blue-400'
    if (score >= 50) return 'text-amber-600 dark:text-amber-400'
    return 'text-slate-500 dark:text-slate-400'
  }

  const getScoreBg = (score: number) => {
    if (score >= 90) return 'bg-emerald-100 dark:bg-emerald-950'
    if (score >= 70) return 'bg-blue-100 dark:bg-blue-950'
    if (score >= 50) return 'bg-amber-100 dark:bg-amber-950'
    return 'bg-slate-100 dark:bg-slate-800'
  }

  const StatusBadge = ({ status }: { status: Contact['status'] }) => {
    const styles = {
      engaged: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
      active: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
      prospect: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
      inactive: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
    }
    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    )
  }

  const BudgetBadge = ({ authority }: { authority: Contact['budgetAuthority'] }) => {
    const styles = {
      high: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
      medium: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 border-blue-200 dark:border-blue-800',
      low: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border-slate-200 dark:border-slate-700',
      none: 'bg-slate-50 text-slate-400 dark:bg-slate-900 dark:text-slate-500 border-slate-200 dark:border-slate-700',
    }
    const labels = {
      high: 'High Budget Authority',
      medium: 'Medium Budget Authority',
      low: 'Low Budget Authority',
      none: 'No Budget Authority',
    }
    return (
      <span className={`px-2 py-1 rounded-md text-xs font-medium border ${styles[authority]}`}>
        {labels[authority]}
      </span>
    )
  }

  const EnrollmentStatusBadge = ({ status }: { status: SequenceEnrollment['status'] }) => {
    const config = {
      active: { icon: Play, className: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300' },
      completed: { icon: CheckCircle2, className: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' },
      paused: { icon: Pause, className: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300' },
      bounced: { icon: XCircle, className: 'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300' },
      replied: { icon: MessageSquare, className: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' },
    }
    const { icon: Icon, className } = config[status]
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${className}`}>
        <Icon className="w-3 h-3" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    )
  }

  const SequencesTab = () => (
    <div className="p-6">
      {/* Enroll Button */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-medium text-slate-900 dark:text-white">Sequence Enrollments</h3>
        <button
          onClick={() => onEnrollInSequence?.('new')}
          className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-1.5"
        >
          <Play className="w-3.5 h-3.5" />
          Enroll in Sequence
        </button>
      </div>

      {enrollments.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4">
            <Zap className="w-6 h-6 text-slate-400" />
          </div>
          <h3 className="text-sm font-medium text-slate-900 dark:text-white mb-1">
            No sequence enrollments
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Enroll this contact in a sequence to start automated outreach
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {enrollments.map((enrollment) => (
            <div
              key={enrollment.id}
              className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-4"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium text-slate-900 dark:text-white">
                      {enrollment.sequenceName}
                    </h4>
                    <EnrollmentStatusBadge status={enrollment.status} />
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    Enrolled {formatDate(enrollment.enrolledAt)}
                  </p>
                </div>
                {enrollment.status === 'active' && (
                  <button
                    onClick={() => onRemoveFromSequence?.(enrollment.id)}
                    className="text-xs text-slate-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 transition-colors"
                  >
                    Remove
                  </button>
                )}
              </div>

              {/* Progress */}
              <div className="mb-3">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1.5">
                  <span>Step {enrollment.currentStep} of {enrollment.totalSteps}</span>
                  <span>{Math.round((enrollment.currentStep / enrollment.totalSteps) * 100)}% complete</span>
                </div>
                <div className="h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 rounded-full transition-all duration-300"
                    style={{ width: `${(enrollment.currentStep / enrollment.totalSteps) * 100}%` }}
                  />
                </div>
              </div>

              {/* Last step info */}
              <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                <Clock className="w-3 h-3" />
                <span>Last step: {formatDate(enrollment.lastStepAt)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )

  const ScoringTab = () => {
    // Calculate engagement metrics from activities
    const emailCount = activities.filter((a) => a.type === 'email').length
    const callCount = activities.filter((a) => a.type === 'call').length
    const meetingCount = activities.filter((a) => a.type === 'meeting').length
    const inboundCount = activities.filter((a) => a.direction === 'inbound').length

    // Calculate response rate (simplified)
    const outboundEmails = activities.filter((a) => a.type === 'email' && a.direction === 'outbound').length
    const responseRate = outboundEmails > 0 ? Math.round((inboundCount / outboundEmails) * 100) : 0

    const scoreFactors = [
      {
        label: 'Decision Maker Score',
        value: contact.decisionMakerScore,
        max: 100,
        icon: Star,
        description: 'Based on title, seniority, and role influence',
      },
      {
        label: 'Budget Authority',
        value: contact.budgetAuthority === 'high' ? 90 : contact.budgetAuthority === 'medium' ? 60 : contact.budgetAuthority === 'low' ? 30 : 0,
        max: 100,
        icon: DollarSign,
        description: 'Ability to approve purchases',
      },
      {
        label: 'Engagement Level',
        value: Math.min(100, (emailCount + callCount * 2 + meetingCount * 3) * 10),
        max: 100,
        icon: TrendingUp,
        description: `${emailCount} emails, ${callCount} calls, ${meetingCount} meetings`,
      },
      {
        label: 'Response Rate',
        value: responseRate,
        max: 100,
        icon: MessageSquare,
        description: `${inboundCount} inbound responses`,
      },
    ]

    return (
      <div className="p-6">
        {/* Overall Score */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50 rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-6">
            <div className={`w-20 h-20 rounded-2xl ${getScoreBg(contact.decisionMakerScore)} flex items-center justify-center`}>
              <span className={`text-3xl font-bold ${getScoreColor(contact.decisionMakerScore)}`}>
                {contact.decisionMakerScore}
              </span>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">
                Decision Maker Score
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {contact.decisionMakerScore >= 90
                  ? 'Key decision maker - prioritize outreach'
                  : contact.decisionMakerScore >= 70
                  ? 'Strong influence - worth cultivating'
                  : contact.decisionMakerScore >= 50
                  ? 'Moderate influence - good supporter'
                  : 'Limited influence - consider other contacts'}
              </p>
            </div>
          </div>
        </div>

        {/* Score Factors */}
        <h3 className="font-medium text-slate-900 dark:text-white mb-4">Score Breakdown</h3>
        <div className="space-y-4">
          {scoreFactors.map((factor) => {
            const Icon = factor.icon
            return (
              <div
                key={factor.label}
                className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-4"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-900 dark:text-white">
                        {factor.label}
                      </span>
                      <span className={`text-sm font-semibold ${getScoreColor(factor.value)}`}>
                        {factor.value}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {factor.description}
                    </p>
                  </div>
                </div>
                <div className="h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      factor.value >= 70 ? 'bg-emerald-500' : factor.value >= 40 ? 'bg-blue-500' : 'bg-slate-400'
                    }`}
                    style={{ width: `${(factor.value / factor.max) * 100}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>

        {/* Engagement Summary */}
        <h3 className="font-medium text-slate-900 dark:text-white mt-8 mb-4">Engagement Summary</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-4 text-center">
            <Mail className="w-5 h-5 text-slate-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-slate-900 dark:text-white">{emailCount}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Emails</div>
          </div>
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-4 text-center">
            <Phone className="w-5 h-5 text-slate-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-slate-900 dark:text-white">{callCount}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Calls</div>
          </div>
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-4 text-center">
            <Calendar className="w-5 h-5 text-slate-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-slate-900 dark:text-white">{meetingCount}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Meetings</div>
          </div>
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-4 text-center">
            <BarChart3 className="w-5 h-5 text-slate-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-slate-900 dark:text-white">{responseRate}%</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Response Rate</div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-900">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="px-6 py-4">
          {/* Back button and actions */}
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => window.history.back()}
              className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Contacts
            </button>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                Edit
              </button>
              <button className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" />
                Email
              </button>
            </div>
          </div>

          {/* Contact info */}
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xl font-bold">
                {contact.firstName.charAt(0)}{contact.lastName.charAt(0)}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-xl font-semibold text-slate-900 dark:text-white">
                  {contact.firstName} {contact.lastName}
                </h1>
                <StatusBadge status={contact.status} />
              </div>
              <p className="text-slate-600 dark:text-slate-400 mb-2">
                {contact.title} • {contact.department}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onViewAccount?.()}
                  className="flex items-center gap-1.5 text-sm text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <Building2 className="w-4 h-4" />
                  {contact.accountName}
                </button>
                <BudgetBadge authority={contact.budgetAuthority} />
              </div>
            </div>

            {/* Decision Maker Score */}
            <div className={`px-4 py-3 rounded-xl ${getScoreBg(contact.decisionMakerScore)} text-center`}>
              <div className="flex items-center gap-1 justify-center mb-0.5">
                <Star className={`w-4 h-4 ${getScoreColor(contact.decisionMakerScore)}`} />
                <span className={`text-2xl font-bold ${getScoreColor(contact.decisionMakerScore)}`}>
                  {contact.decisionMakerScore}
                </span>
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400">DM Score</span>
            </div>
          </div>

          {/* Contact details */}
          <div className="flex flex-wrap items-center gap-4 mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <Mail className="w-4 h-4" />
              {contact.email}
            </a>
            <a
              href={`tel:${contact.phone}`}
              className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <Phone className="w-4 h-4" />
              {contact.phone}
            </a>
            {contact.linkedInUrl && (
              <a
                href={`https://${contact.linkedInUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
            )}

            {/* Owner dropdown */}
            <div className="relative ml-auto">
              <button
                onClick={() => setShowOwnerDropdown(!showOwnerDropdown)}
                className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <Users className="w-4 h-4" />
                <span>Owner: {contact.ownerName}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {showOwnerDropdown && (
                <div className="absolute top-full right-0 mt-1 w-48 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg z-10">
                  {owners.map((owner) => (
                    <button
                      key={owner.id}
                      onClick={() => {
                        onAssignOwner?.(owner.id)
                        setShowOwnerDropdown(false)
                      }}
                      className={`w-full px-4 py-2 text-left text-sm hover:bg-slate-50 dark:hover:bg-slate-700 ${
                        owner.id === contact.ownerId
                          ? 'text-blue-600 dark:text-blue-400 font-medium'
                          : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {owner.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-6 flex gap-6 border-t border-slate-100 dark:border-slate-700">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
              {tab.count !== undefined && (
                <span className="ml-1.5 px-1.5 py-0.5 rounded-full text-xs bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-auto">
        {activeTab === 'activity' && (
          <div className="p-6">
            <ActivityTimeline
              activities={activities}
              onViewActivity={(id) => console.log('View activity:', id)}
              onLogActivity={(type) => console.log('Log activity:', type)}
            />
          </div>
        )}
        {activeTab === 'sequences' && <SequencesTab />}
        {activeTab === 'scoring' && <ScoringTab />}
      </div>
    </div>
  )
}
