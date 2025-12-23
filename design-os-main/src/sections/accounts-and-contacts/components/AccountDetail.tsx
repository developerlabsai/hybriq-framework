import { useState } from 'react'
import {
  ArrowLeft,
  ExternalLink,
  Users,
  Activity,
  DollarSign,
  Sparkles,
  ChevronDown,
  Mail,
  Globe,
} from 'lucide-react'
import type { AccountDetailProps, Account } from '@/../product/sections/accounts-and-contacts/types'
import { ContactsTab } from './ContactsTab'
import { ActivityTimeline } from './ActivityTimeline'
import { OpportunitiesTab } from './OpportunitiesTab'
import { EnrichmentTab } from './EnrichmentTab'

type TabId = 'contacts' | 'activity' | 'opportunities' | 'enrichment'

export function AccountDetail({
  account,
  contacts,
  activities,
  opportunities,
  owners,
  onAssignOwner,
  onAddContact,
  onViewContact,
  onViewOpportunity,
}: AccountDetailProps) {
  const [activeTab, setActiveTab] = useState<TabId>('contacts')
  const [showOwnerDropdown, setShowOwnerDropdown] = useState(false)

  const tabs: { id: TabId; label: string; icon: React.ReactNode; count?: number }[] = [
    { id: 'contacts', label: 'Contacts', icon: <Users className="w-4 h-4" />, count: contacts.length },
    { id: 'activity', label: 'Activity', icon: <Activity className="w-4 h-4" />, count: activities.length },
    { id: 'opportunities', label: 'Opportunities', icon: <DollarSign className="w-4 h-4" />, count: opportunities.length },
    { id: 'enrichment', label: 'Enrichment', icon: <Sparkles className="w-4 h-4" /> },
  ]

  const StatusBadge = ({ status }: { status: Account['status'] }) => {
    const styles = {
      active: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
      prospect: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
      churned: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
    }
    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    )
  }

  return (
    <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-950">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="px-6 py-4">
          {/* Back button */}
          <button className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Accounts
          </button>

          {/* Account header */}
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                <span className="text-white text-xl font-semibold">
                  {account.name.charAt(0)}
                </span>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h1 className="text-xl font-semibold text-slate-900 dark:text-white">
                    {account.name}
                  </h1>
                  <StatusBadge status={account.status} />
                </div>
                <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1">
                    <Globe className="w-3.5 h-3.5" />
                    <a
                      href={`https://${account.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      {account.website}
                    </a>
                    <ExternalLink className="w-3 h-3" />
                  </span>
                  <span>{account.industry}</span>
                  <span>{account.employeeCount} employees</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Owner dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowOwnerDropdown(!showOwnerDropdown)}
                  className="flex items-center gap-2 px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                    <span className="text-[10px] font-medium text-blue-700 dark:text-blue-300">
                      {account.ownerName.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <span className="text-slate-700 dark:text-slate-300">{account.ownerName}</span>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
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
                        className={`w-full px-4 py-2 text-left text-sm hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2 ${
                          owner.id === account.ownerId
                            ? 'text-blue-600 dark:text-blue-400'
                            : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
                          <span className="text-[10px] font-medium">
                            {owner.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        {owner.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-6 flex gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              {tab.icon}
              {tab.label}
              {tab.count !== undefined && (
                <span className={`px-1.5 py-0.5 rounded-full text-xs ${
                  activeTab === tab.id
                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-6xl mx-auto p-6">
          {activeTab === 'contacts' && (
            <ContactsTab
              contacts={contacts}
              onViewContact={onViewContact}
              onAddContact={onAddContact}
            />
          )}
          {activeTab === 'activity' && (
            <ActivityTimeline
              activities={activities}
              onViewActivity={(id) => console.log('View activity:', id)}
              onLogActivity={(type) => console.log('Log activity:', type)}
            />
          )}
          {activeTab === 'opportunities' && (
            <OpportunitiesTab
              opportunities={opportunities}
              onViewOpportunity={onViewOpportunity}
            />
          )}
          {activeTab === 'enrichment' && (
            <EnrichmentTab account={account} />
          )}
        </div>
      </div>
    </div>
  )
}
