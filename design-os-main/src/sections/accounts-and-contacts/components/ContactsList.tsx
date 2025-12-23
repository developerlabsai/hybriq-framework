import { useState, useMemo } from 'react'
import {
  Search,
  ChevronDown,
  ChevronUp,
  User,
  Users,
  MoreHorizontal,
  Building2,
  Mail,
  Linkedin,
  ChevronLeft,
  ChevronRight,
  Star,
} from 'lucide-react'
import type { ContactsListProps, Contact } from '@/../product/sections/accounts-and-contacts/types'
import { BulkActionsToolbar } from './BulkActionsToolbar'

type SortField = 'name' | 'title' | 'accountName' | 'decisionMakerScore' | 'lastActivityAt'
type SortDirection = 'asc' | 'desc'

export function ContactsList({
  contacts,
  owners,
  selectedIds = [],
  onSelectionChange,
  onView,
  onEdit,
  onDelete,
  onAddToCampaign,
}: ContactsListProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [sortField, setSortField] = useState<SortField>('lastActivityAt')
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc')
  const [ownerFilter, setOwnerFilter] = useState<string>('')
  const [statusFilter, setStatusFilter] = useState<string>('')
  const [budgetFilter, setBudgetFilter] = useState<string>('')
  const [currentPage, setCurrentPage] = useState(1)
  const [showOwnerDropdown, setShowOwnerDropdown] = useState(false)
  const pageSize = 10

  // Filter and sort contacts
  const filteredContacts = useMemo(() => {
    let result = [...contacts]

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(
        (contact) =>
          `${contact.firstName} ${contact.lastName}`.toLowerCase().includes(query) ||
          contact.email.toLowerCase().includes(query) ||
          contact.title.toLowerCase().includes(query) ||
          contact.accountName.toLowerCase().includes(query)
      )
    }

    // Owner filter
    if (ownerFilter) {
      result = result.filter((contact) => contact.ownerId === ownerFilter)
    }

    // Status filter
    if (statusFilter) {
      result = result.filter((contact) => contact.status === statusFilter)
    }

    // Budget authority filter
    if (budgetFilter) {
      result = result.filter((contact) => contact.budgetAuthority === budgetFilter)
    }

    // Sort
    result.sort((a, b) => {
      let comparison = 0
      switch (sortField) {
        case 'name':
          comparison = `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`)
          break
        case 'title':
          comparison = a.title.localeCompare(b.title)
          break
        case 'accountName':
          comparison = a.accountName.localeCompare(b.accountName)
          break
        case 'decisionMakerScore':
          comparison = a.decisionMakerScore - b.decisionMakerScore
          break
        case 'lastActivityAt':
          comparison = new Date(a.lastActivityAt).getTime() - new Date(b.lastActivityAt).getTime()
          break
      }
      return sortDirection === 'asc' ? comparison : -comparison
    })

    return result
  }, [contacts, searchQuery, ownerFilter, statusFilter, budgetFilter, sortField, sortDirection])

  // Pagination
  const totalPages = Math.ceil(filteredContacts.length / pageSize)
  const paginatedContacts = filteredContacts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  )

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  const handleSelectAll = () => {
    if (selectedIds.length === paginatedContacts.length) {
      onSelectionChange?.([])
    } else {
      onSelectionChange?.(paginatedContacts.map((c) => c.id))
    }
  }

  const handleSelectOne = (id: string) => {
    if (selectedIds.includes(id)) {
      onSelectionChange?.(selectedIds.filter((i) => i !== id))
    } else {
      onSelectionChange?.([...selectedIds, id])
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24))

    if (diffDays === 0) return 'Today'
    if (diffDays === 1) return 'Yesterday'
    if (diffDays < 7) return `${diffDays} days ago`
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null
    return sortDirection === 'asc' ? (
      <ChevronUp className="w-4 h-4" />
    ) : (
      <ChevronDown className="w-4 h-4" />
    )
  }

  const StatusBadge = ({ status }: { status: Contact['status'] }) => {
    const styles = {
      engaged: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
      active: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
      prospect: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
      inactive: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
    }
    return (
      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${styles[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    )
  }

  const BudgetBadge = ({ authority }: { authority: Contact['budgetAuthority'] }) => {
    const styles = {
      high: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
      medium: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300',
      low: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
      none: 'bg-slate-50 text-slate-400 dark:bg-slate-900 dark:text-slate-500',
    }
    const labels = {
      high: 'High',
      medium: 'Med',
      low: 'Low',
      none: 'None',
    }
    return (
      <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${styles[authority]}`}>
        {labels[authority]}
      </span>
    )
  }

  const DecisionMakerScore = ({ score }: { score: number }) => {
    const getScoreColor = (s: number) => {
      if (s >= 90) return 'text-emerald-600 dark:text-emerald-400'
      if (s >= 70) return 'text-blue-600 dark:text-blue-400'
      if (s >= 50) return 'text-amber-600 dark:text-amber-400'
      return 'text-slate-500 dark:text-slate-400'
    }

    const getScoreBg = (s: number) => {
      if (s >= 90) return 'bg-emerald-100 dark:bg-emerald-950'
      if (s >= 70) return 'bg-blue-100 dark:bg-blue-950'
      if (s >= 50) return 'bg-amber-100 dark:bg-amber-950'
      return 'bg-slate-100 dark:bg-slate-800'
    }

    return (
      <div className="flex items-center gap-2">
        <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${getScoreBg(score)}`}>
          <Star className={`w-3 h-3 ${getScoreColor(score)}`} />
          <span className={`text-sm font-semibold ${getScoreColor(score)}`}>{score}</span>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-semibold text-slate-900 dark:text-white">Contacts</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              {filteredContacts.length} contacts
            </p>
          </div>
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2">
            <User className="w-4 h-4" />
            Add Contact
          </button>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search contacts..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setCurrentPage(1)
              }}
              className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Owner Filter */}
          <div className="relative">
            <button
              onClick={() => setShowOwnerDropdown(!showOwnerDropdown)}
              className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <Users className="w-4 h-4" />
              <span>{ownerFilter ? owners.find((o) => o.id === ownerFilter)?.name : 'All Owners'}</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            {showOwnerDropdown && (
              <div className="absolute top-full left-0 mt-1 w-48 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg z-10">
                <button
                  onClick={() => {
                    setOwnerFilter('')
                    setShowOwnerDropdown(false)
                    setCurrentPage(1)
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"
                >
                  All Owners
                </button>
                {owners.map((owner) => (
                  <button
                    key={owner.id}
                    onClick={() => {
                      setOwnerFilter(owner.id)
                      setShowOwnerDropdown(false)
                      setCurrentPage(1)
                    }}
                    className="w-full px-4 py-2 text-left text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"
                  >
                    {owner.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value)
              setCurrentPage(1)
            }}
            className="px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Status</option>
            <option value="engaged">Engaged</option>
            <option value="active">Active</option>
            <option value="prospect">Prospect</option>
            <option value="inactive">Inactive</option>
          </select>

          {/* Budget Authority Filter */}
          <select
            value={budgetFilter}
            onChange={(e) => {
              setBudgetFilter(e.target.value)
              setCurrentPage(1)
            }}
            className="px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Budget Authority</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
            <option value="none">None</option>
          </select>
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedIds.length > 0 && (
        <BulkActionsToolbar
          selectedCount={selectedIds.length}
          onCancel={() => onSelectionChange?.([])}
          onAddToCampaign={() => onAddToCampaign?.(selectedIds)}
          onUpdateStatus={() => {}}
          onAssignOwner={() => {}}
          onDelete={() => onDelete?.(selectedIds)}
        />
      )}

      {/* Table */}
      <div className="flex-1 overflow-auto">
        <table className="w-full">
          <thead className="bg-slate-50 dark:bg-slate-900/50 sticky top-0">
            <tr>
              <th className="w-12 px-4 py-3">
                <input
                  type="checkbox"
                  checked={selectedIds.length === paginatedContacts.length && paginatedContacts.length > 0}
                  onChange={handleSelectAll}
                  className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 text-blue-600 focus:ring-blue-500"
                />
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider hover:text-slate-700 dark:hover:text-slate-200"
                >
                  Contact
                  <SortIcon field="name" />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('title')}
                  className="flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider hover:text-slate-700 dark:hover:text-slate-200"
                >
                  Title
                  <SortIcon field="title" />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('accountName')}
                  className="flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider hover:text-slate-700 dark:hover:text-slate-200"
                >
                  Account
                  <SortIcon field="accountName" />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Owner
                </span>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('decisionMakerScore')}
                  className="flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider hover:text-slate-700 dark:hover:text-slate-200"
                >
                  DM Score
                  <SortIcon field="decisionMakerScore" />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('lastActivityAt')}
                  className="flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider hover:text-slate-700 dark:hover:text-slate-200"
                >
                  Last Activity
                  <SortIcon field="lastActivityAt" />
                </button>
              </th>
              <th className="w-12 px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {paginatedContacts.map((contact) => (
              <tr
                key={contact.id}
                onClick={() => onView?.(contact.id)}
                className="hover:bg-slate-50 dark:hover:bg-slate-900/50 cursor-pointer transition-colors"
              >
                <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(contact.id)}
                    onChange={() => handleSelectOne(contact.id)}
                    className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 text-blue-600 focus:ring-blue-500"
                  />
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm font-semibold">
                        {contact.firstName.charAt(0)}{contact.lastName.charAt(0)}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-slate-900 dark:text-white truncate">
                          {contact.firstName} {contact.lastName}
                        </span>
                        <StatusBadge status={contact.status} />
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="truncate">{contact.email}</span>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              window.open(`mailto:${contact.email}`)
                            }}
                            className="p-0.5 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                          >
                            <Mail className="w-3 h-3" />
                          </button>
                          {contact.linkedInUrl && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                window.open(`https://${contact.linkedInUrl}`, '_blank')
                              }}
                              className="p-0.5 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                            >
                              <Linkedin className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div>
                    <span className="text-sm text-slate-700 dark:text-slate-300">
                      {contact.title}
                    </span>
                    <div className="flex items-center gap-1 mt-0.5">
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {contact.department}
                      </span>
                      <BudgetBadge authority={contact.budgetAuthority} />
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
                      <Building2 className="w-3 h-3 text-slate-500 dark:text-slate-400" />
                    </div>
                    <span className="text-sm text-slate-700 dark:text-slate-300">
                      {contact.accountName}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
                      <span className="text-[10px] font-medium text-slate-600 dark:text-slate-300">
                        {contact.ownerName.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <span className="text-sm text-slate-700 dark:text-slate-300">
                      {contact.ownerName}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <DecisionMakerScore score={contact.decisionMakerScore} />
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    {formatDate(contact.lastActivityAt)}
                  </span>
                </td>
                <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                  <button
                    onClick={() => onEdit?.(contact.id)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Empty State */}
        {paginatedContacts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
              <User className="w-6 h-6 text-slate-400" />
            </div>
            <h3 className="text-sm font-medium text-slate-900 dark:text-white mb-1">
              No contacts found
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {searchQuery || ownerFilter || statusFilter || budgetFilter
                ? 'Try adjusting your filters'
                : 'Get started by adding your first contact'}
            </p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <span className="text-sm text-slate-500 dark:text-slate-400">
            Showing {(currentPage - 1) * pageSize + 1} to{' '}
            {Math.min(currentPage * pageSize, filteredContacts.length)} of {filteredContacts.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === page
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
