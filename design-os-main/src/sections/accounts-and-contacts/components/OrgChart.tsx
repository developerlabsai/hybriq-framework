import { useState } from 'react'
import { ChevronDown, ChevronRight, Mail, Eye, Plus, User } from 'lucide-react'
import type { OrgChartProps, Contact } from '@/../product/sections/accounts-and-contacts/types'

interface OrgNode {
  contact: Contact
  children: OrgNode[]
  isExpanded: boolean
}

export function OrgChart({
  contacts,
  onSelectContact,
  onViewContact,
  onEmailContact,
  onAddContact,
}: OrgChartProps) {
  // Build tree structure from flat contacts
  const buildTree = (): OrgNode[] => {
    const nodeMap = new Map<string, OrgNode>()
    const roots: OrgNode[] = []

    // Create nodes
    contacts.forEach((contact) => {
      nodeMap.set(contact.id, {
        contact,
        children: [],
        isExpanded: true,
      })
    })

    // Build hierarchy
    contacts.forEach((contact) => {
      const node = nodeMap.get(contact.id)!
      if (contact.reportingTo && nodeMap.has(contact.reportingTo)) {
        nodeMap.get(contact.reportingTo)!.children.push(node)
      } else {
        roots.push(node)
      }
    })

    // Sort children by decision maker score
    const sortChildren = (nodes: OrgNode[]) => {
      nodes.sort((a, b) => b.contact.decisionMakerScore - a.contact.decisionMakerScore)
      nodes.forEach((node) => sortChildren(node.children))
    }
    sortChildren(roots)

    return roots
  }

  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(
    new Set(contacts.map((c) => c.id))
  )

  const toggleExpand = (id: string) => {
    const newExpanded = new Set(expandedNodes)
    if (newExpanded.has(id)) {
      newExpanded.delete(id)
    } else {
      newExpanded.add(id)
    }
    setExpandedNodes(newExpanded)
  }

  const DecisionMakerBadge = ({ score }: { score: number }) => {
    if (score < 70) return null
    const isHigh = score >= 90
    return (
      <span
        className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
          isHigh
            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
            : 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
        }`}
      >
        {isHigh ? 'Decision Maker' : 'Influencer'}
      </span>
    )
  }

  const BudgetBadge = ({ authority }: { authority: Contact['budgetAuthority'] }) => {
    if (authority === 'none' || authority === 'low') return null
    const styles = {
      high: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
      medium: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
      low: '',
      none: '',
    }
    return (
      <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${styles[authority]}`}>
        {authority === 'high' ? 'Budget' : 'Influence'}
      </span>
    )
  }

  const OrgNodeComponent = ({ node, depth = 0 }: { node: OrgNode; depth?: number }) => {
    const { contact, children } = node
    const isExpanded = expandedNodes.has(contact.id)
    const hasChildren = children.length > 0

    return (
      <div className="relative">
        {/* Connector lines */}
        {depth > 0 && (
          <>
            {/* Horizontal line to parent */}
            <div
              className="absolute top-6 -left-6 w-6 h-px bg-slate-300 dark:bg-slate-700"
              style={{ left: -24 }}
            />
            {/* Vertical line from parent */}
            <div
              className="absolute -left-6 top-0 w-px bg-slate-300 dark:bg-slate-700"
              style={{ left: -24, height: '50%' }}
            />
          </>
        )}

        {/* Node card */}
        <div
          className="relative flex items-start gap-3 p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-md transition-all cursor-pointer group"
          onClick={() => onSelectContact?.(contact.id)}
        >
          {/* Expand/collapse toggle */}
          {hasChildren && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                toggleExpand(contact.id)
              }}
              className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors z-10"
            >
              {isExpanded ? (
                <ChevronDown className="w-3 h-3 text-slate-500" />
              ) : (
                <ChevronRight className="w-3 h-3 text-slate-500" />
              )}
            </button>
          )}

          {/* Avatar */}
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-400 to-slate-500 flex items-center justify-center flex-shrink-0">
            <span className="text-white text-sm font-medium">
              {contact.firstName[0]}{contact.lastName[0]}
            </span>
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-0.5">
              <span className="font-medium text-slate-900 dark:text-white">
                {contact.firstName} {contact.lastName}
              </span>
              <DecisionMakerBadge score={contact.decisionMakerScore} />
              <BudgetBadge authority={contact.budgetAuthority} />
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
              {contact.title}
            </p>
          </div>

          {/* Quick actions */}
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => {
                e.stopPropagation()
                onViewContact?.(contact.id)
              }}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
              title="View contact"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onEmailContact?.(contact.id)
              }}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
              title="Send email"
            >
              <Mail className="w-4 h-4" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onAddContact?.(contact.id)
              }}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
              title="Add report"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Score indicator */}
          <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center">
            <span
              className={`text-[10px] font-bold ${
                contact.decisionMakerScore >= 80
                  ? 'text-emerald-600'
                  : contact.decisionMakerScore >= 60
                  ? 'text-blue-600'
                  : 'text-slate-400'
              }`}
            >
              {contact.decisionMakerScore}
            </span>
          </div>
        </div>

        {/* Children */}
        {hasChildren && isExpanded && (
          <div className="relative ml-12 mt-3 space-y-3">
            {/* Vertical connector line */}
            <div
              className="absolute left-0 top-0 w-px bg-slate-300 dark:bg-slate-700"
              style={{ left: -24, height: 'calc(100% - 24px)' }}
            />
            {children.map((child) => (
              <OrgNodeComponent key={child.contact.id} node={child} depth={depth + 1} />
            ))}
          </div>
        )}
      </div>
    )
  }

  const tree = buildTree()

  if (contacts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
        <User className="w-12 h-12 text-slate-300 dark:text-slate-600 mb-4" />
        <h3 className="text-sm font-medium text-slate-900 dark:text-white mb-1">
          No contacts yet
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
          Add contacts to see the org chart
        </p>
        <button
          onClick={() => onAddContact?.()}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add First Contact
        </button>
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 overflow-auto">
      <div className="min-w-fit">
        <div className="space-y-4">
          {tree.map((node) => (
            <OrgNodeComponent key={node.contact.id} node={node} />
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-4 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center">
            <span className="text-[8px] font-bold text-emerald-600">90</span>
          </div>
          <span>Decision Maker (80+)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center">
            <span className="text-[8px] font-bold text-blue-600">70</span>
          </div>
          <span>Influencer (60-79)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300">
            Budget
          </span>
          <span>Has budget authority</span>
        </div>
      </div>
    </div>
  )
}
