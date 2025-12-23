import { useState, useMemo } from 'react'
import {
  Search,
  ChevronDown,
  ChevronUp,
  Building2,
  Users,
  MoreHorizontal,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import type { AccountsListProps, Account } from '@/../product/sections/accounts-and-contacts/types'
import { BulkActionsToolbar } from './BulkActionsToolbar'

type SortField = 'name' | 'industry' | 'employeeCount' | 'lastActivityAt'
type SortDirection = 'asc' | 'desc'

export function AccountsList({
  accounts,
  owners,
  selectedIds = [],
  onSelectionChange,
  onView,
  onEdit,
  onDelete,
  onAddToCampaign,
}: AccountsListProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [sortField, setSortField] = useState<SortField>('lastActivityAt')
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc')
  const [ownerFilter, setOwnerFilter] = useState<string>('')
  const [statusFilter, setStatusFilter] = useState<string>('')
  const [currentPage, setCurrentPage] = useState(1)
  const [showOwnerDropdown, setShowOwnerDropdown] = useState(false)
  const pageSize = 10

  // Filter and sort accounts
  const filteredAccounts = useMemo(() => {
    let result = [...accounts]

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(
        (account) =>
          account.name.toLowerCase().includes(query) ||
          account.industry.toLowerCase().includes(query) ||
          account.website.toLowerCase().includes(query)
      )
    }

    // Owner filter
    if (ownerFilter) {
      result = result.filter((account) => account.ownerId === ownerFilter)
    }

    // Status filter
    if (statusFilter) {
      result = result.filter((account) => account.status === statusFilter)
    }

    // Sort
    result.sort((a, b) => {
      let comparison = 0
      switch (sortField) {
        case 'name':
          comparison = a.name.localeCompare(b.name)
          break
        case 'industry':
          comparison = a.industry.localeCompare(b.industry)
          break
        case 'employeeCount':
          comparison = a.employeeCount - b.employeeCount
          break
        case 'lastActivityAt':
          comparison = new Date(a.lastActivityAt).getTime() - new Date(b.lastActivityAt).getTime()
          break
      }
      return sortDirection === 'asc' ? comparison : -comparison
    })

    return result
  }, [accounts, searchQuery, ownerFilter, statusFilter, sortField, sortDirection])

  // Pagination
  const totalPages = Math.ceil(filteredAccounts.length / pageSize)
  const paginatedAccounts = filteredAccounts.slice(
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
    if (selectedIds.length === paginatedAccounts.length) {
      onSelectionChange?.([])
    } else {
      onSelectionChange?.(paginatedAccounts.map((a) => a.id))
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

  const formatRevenue = (revenue: number) => {
    if (revenue >= 1000000) {
      return `$${(revenue / 1000000).toFixed(1)}M`
    }
    if (revenue >= 1000) {
      return `$${(revenue / 1000).toFixed(0)}K`
    }
    return `$${revenue}`
  }

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null
    return sortDirection === 'asc' ? (
      <ChevronUp className="w-4 h-4" />
    ) : (
      <ChevronDown className="w-4 h-4" />
    )
  }

  const StatusBadge = ({ status }: { status: Account['status'] }) => {
    const styles = {
      active: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
      prospect: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
      churned: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
    }
    return (
      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${styles[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    )
  }

  const TechStackBadges = ({ techStack }: { techStack: string[] }) => {
    const displayStack = techStack.slice(0, 3)
    const remaining = techStack.length - 3

    const getStackColor = (tech: string) => {
      const colors: Record<string, string> = {
        AWS: 'bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300',
        Azure: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300',
        GCP: 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300',
        Kubernetes: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300',
      }
      return colors[tech] || 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
    }

    return (
      <div className="flex items-center gap-1 flex-wrap">
        {displayStack.map((tech) => (
          <span
            key={tech}
            className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${getStackColor(tech)}`}
          >
            {tech}
          </span>
        ))}
        {remaining > 0 && (
          <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
            +{remaining}
          </span>
        )}
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-semibold text-slate-900 dark:text-white">Accounts</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              {filteredAccounts.length} accounts
            </p>
          </div>
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2">
            <Building2 className="w-4 h-4" />
            Add Account
          </button>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search accounts..."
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
            <option value="active">Active</option>
            <option value="prospect">Prospect</option>
            <option value="churned">Churned</option>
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
                  checked={selectedIds.length === paginatedAccounts.length && paginatedAccounts.length > 0}
                  onChange={handleSelectAll}
                  className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 text-blue-600 focus:ring-blue-500"
                />
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider hover:text-slate-700 dark:hover:text-slate-200"
                >
                  Account
                  <SortIcon field="name" />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('industry')}
                  className="flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider hover:text-slate-700 dark:hover:text-slate-200"
                >
                  Industry
                  <SortIcon field="industry" />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Owner
                </span>
              </th>
              <th className="px-4 py-3 text-left">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Tech Stack
                </span>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('employeeCount')}
                  className="flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider hover:text-slate-700 dark:hover:text-slate-200"
                >
                  Size
                  <SortIcon field="employeeCount" />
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
            {paginatedAccounts.map((account) => (
              <tr
                key={account.id}
                onClick={() => onView?.(account.id)}
                className="hover:bg-slate-50 dark:hover:bg-slate-900/50 cursor-pointer transition-colors"
              >
                <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(account.id)}
                    onChange={() => handleSelectOne(account.id)}
                    className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 text-blue-600 focus:ring-blue-500"
                  />
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm font-semibold">
                        {account.name.charAt(0)}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-slate-900 dark:text-white truncate">
                          {account.name}
                        </span>
                        <StatusBadge status={account.status} />
                      </div>
                      <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                        <span>{account.website}</span>
                        <ExternalLink className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-slate-700 dark:text-slate-300">
                    {account.industry}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
                      <span className="text-[10px] font-medium text-slate-600 dark:text-slate-300">
                        {account.ownerName.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <span className="text-sm text-slate-700 dark:text-slate-300">
                      {account.ownerName}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <TechStackBadges techStack={account.techStack} />
                </td>
                <td className="px-4 py-3">
                  <div className="text-sm">
                    <span className="text-slate-900 dark:text-white font-medium">
                      {account.employeeCount}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 ml-1">employees</span>
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {formatRevenue(account.annualRevenue)} ARR
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    {formatDate(account.lastActivityAt)}
                  </span>
                </td>
                <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                  <button
                    onClick={() => onEdit?.(account.id)}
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
        {paginatedAccounts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
              <Building2 className="w-6 h-6 text-slate-400" />
            </div>
            <h3 className="text-sm font-medium text-slate-900 dark:text-white mb-1">
              No accounts found
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {searchQuery || ownerFilter || statusFilter
                ? 'Try adjusting your filters'
                : 'Get started by adding your first account'}
            </p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <span className="text-sm text-slate-500 dark:text-slate-400">
            Showing {(currentPage - 1) * pageSize + 1} to{' '}
            {Math.min(currentPage * pageSize, filteredAccounts.length)} of {filteredAccounts.length}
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
