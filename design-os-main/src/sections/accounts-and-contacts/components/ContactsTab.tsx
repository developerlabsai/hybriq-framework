import { useState } from 'react'
import {
  Plus,
  Search,
  Mail,
  Phone,
  Linkedin,
  ChevronRight,
  Users,
  Network,
} from 'lucide-react'
import type { Contact } from '@/../product/sections/accounts-and-contacts/types'
import { OrgChart } from './OrgChart'

interface ContactsTabProps {
  contacts: Contact[]
  onViewContact?: (id: string) => void
  onAddContact?: () => void
}

type ViewMode = 'list' | 'org-chart'

export function ContactsTab({ contacts, onViewContact, onAddContact }: ContactsTabProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('list')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredContacts = contacts.filter((contact) => {
    if (!searchQuery) return true
    const query = searchQuery.toLowerCase()
    return (
      `${contact.firstName} ${contact.lastName}`.toLowerCase().includes(query) ||
      contact.title.toLowerCase().includes(query) ||
      contact.email.toLowerCase().includes(query)
    )
  })

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24))

    if (diffDays === 0) return 'Today'
    if (diffDays === 1) return 'Yesterday'
    if (diffDays < 7) return `${diffDays}d ago`
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  const DecisionMakerScore = ({ score }: { score: number }) => {
    const getColor = () => {
      if (score >= 80) return 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950'
      if (score >= 60) return 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950'
      if (score >= 40) return 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950'
      return 'text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800'
    }

    return (
      <div className={`px-2 py-0.5 rounded-full text-xs font-semibold ${getColor()}`}>
        {score}
      </div>
    )
  }

  const BudgetBadge = ({ authority }: { authority: Contact['budgetAuthority'] }) => {
    const styles = {
      high: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
      medium: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
      low: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
      none: 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400',
    }
    const labels = { high: 'Budget Owner', medium: 'Influencer', low: 'User', none: 'No Authority' }
    return (
      <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${styles[authority]}`}>
        {labels[authority]}
      </span>
    )
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          {/* View Toggle */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
            <button
              onClick={() => setViewMode('list')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'list'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              <Users className="w-4 h-4" />
              List
            </button>
            <button
              onClick={() => setViewMode('org-chart')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'org-chart'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              <Network className="w-4 h-4" />
              Org Chart
            </button>
          </div>

          {viewMode === 'list' && (
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search contacts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
              />
            </div>
          )}
        </div>

        <button
          onClick={onAddContact}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Contact
        </button>
      </div>

      {/* Content */}
      {viewMode === 'list' ? (
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
          {filteredContacts.length === 0 ? (
            <div className="py-12 text-center">
              <Users className="w-10 h-10 mx-auto mb-3 text-slate-300 dark:text-slate-600" />
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {searchQuery ? 'No contacts match your search' : 'No contacts yet'}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredContacts.map((contact) => (
                <div
                  key={contact.id}
                  onClick={() => onViewContact?.(contact.id)}
                  className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-4">
                    {/* Avatar */}
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-400 to-slate-500 flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm font-medium">
                        {contact.firstName[0]}{contact.lastName[0]}
                      </span>
                    </div>

                    {/* Info */}
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-medium text-slate-900 dark:text-white">
                          {contact.firstName} {contact.lastName}
                        </span>
                        <DecisionMakerScore score={contact.decisionMakerScore} />
                        <BudgetBadge authority={contact.budgetAuthority} />
                      </div>
                      <div className="text-sm text-slate-500 dark:text-slate-400">
                        {contact.title} · {contact.department}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    {/* Contact methods */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          window.location.href = `mailto:${contact.email}`
                        }}
                        className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                        title={contact.email}
                      >
                        <Mail className="w-4 h-4" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          window.location.href = `tel:${contact.phone}`
                        }}
                        className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                        title={contact.phone}
                      >
                        <Phone className="w-4 h-4" />
                      </button>
                      {contact.linkedInUrl && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            window.open(`https://${contact.linkedInUrl}`, '_blank')
                          }}
                          className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                        >
                          <Linkedin className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    {/* Last activity */}
                    <div className="text-right w-20">
                      <span className="text-sm text-slate-500 dark:text-slate-400">
                        {formatDate(contact.lastActivityAt)}
                      </span>
                    </div>

                    <ChevronRight className="w-4 h-4 text-slate-300 dark:text-slate-600" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <OrgChart
          contacts={contacts}
          onViewContact={onViewContact}
          onEmailContact={(id) => {
            const contact = contacts.find(c => c.id === id)
            if (contact) window.location.href = `mailto:${contact.email}`
          }}
          onAddContact={(reportingTo) => console.log('Add contact reporting to:', reportingTo)}
        />
      )}
    </div>
  )
}
