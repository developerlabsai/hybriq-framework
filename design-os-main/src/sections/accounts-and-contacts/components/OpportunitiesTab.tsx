import { Plus, DollarSign, Calendar, TrendingUp, ChevronRight } from 'lucide-react'
import type { Opportunity } from '@/../product/sections/accounts-and-contacts/types'

interface OpportunitiesTabProps {
  opportunities: Opportunity[]
  onViewOpportunity?: (id: string) => void
}

export function OpportunitiesTab({ opportunities, onViewOpportunity }: OpportunitiesTabProps) {
  const formatCurrency = (value: number) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`
    }
    if (value >= 1000) {
      return `$${(value / 1000).toFixed(0)}K`
    }
    return `$${value.toLocaleString()}`
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  const getStageInfo = (stage: Opportunity['stage']) => {
    const stages: Record<Opportunity['stage'], { label: string; color: string; order: number }> = {
      qualification: {
        label: 'Qualification',
        color: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
        order: 1,
      },
      discovery: {
        label: 'Discovery',
        color: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
        order: 2,
      },
      proposal: {
        label: 'Proposal',
        color: 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300',
        order: 3,
      },
      negotiation: {
        label: 'Negotiation',
        color: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
        order: 4,
      },
      closed_won: {
        label: 'Closed Won',
        color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
        order: 5,
      },
      closed_lost: {
        label: 'Closed Lost',
        color: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300',
        order: 6,
      },
    }
    return stages[stage]
  }

  const sortedOpportunities = [...opportunities].sort((a, b) => {
    // Active deals first (not closed), then by close date
    const aActive = !['closed_won', 'closed_lost'].includes(a.stage)
    const bActive = !['closed_won', 'closed_lost'].includes(b.stage)
    if (aActive !== bActive) return bActive ? 1 : -1
    return new Date(a.closeDate).getTime() - new Date(b.closeDate).getTime()
  })

  const totalValue = opportunities
    .filter((opp) => !['closed_lost'].includes(opp.stage))
    .reduce((sum, opp) => sum + opp.value, 0)

  const weightedValue = opportunities
    .filter((opp) => !['closed_won', 'closed_lost'].includes(opp.stage))
    .reduce((sum, opp) => sum + opp.value * (opp.probability / 100), 0)

  return (
    <div>
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Total Pipeline</p>
              <p className="text-xl font-semibold text-slate-900 dark:text-white">
                {formatCurrency(totalValue)}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Weighted Value</p>
              <p className="text-xl font-semibold text-slate-900 dark:text-white">
                {formatCurrency(weightedValue)}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-950 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Open Deals</p>
              <p className="text-xl font-semibold text-slate-900 dark:text-white">
                {opportunities.filter((o) => !['closed_won', 'closed_lost'].includes(o.stage)).length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Opportunities</h3>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">
          <Plus className="w-4 h-4" />
          New Opportunity
        </button>
      </div>

      {/* Opportunities List */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
        {sortedOpportunities.length === 0 ? (
          <div className="py-12 text-center">
            <DollarSign className="w-10 h-10 mx-auto mb-3 text-slate-300 dark:text-slate-600" />
            <p className="text-sm text-slate-500 dark:text-slate-400">No opportunities yet</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {sortedOpportunities.map((opportunity) => {
              const stageInfo = getStageInfo(opportunity.stage)
              const isClosedWon = opportunity.stage === 'closed_won'
              const isClosedLost = opportunity.stage === 'closed_lost'

              return (
                <div
                  key={opportunity.id}
                  onClick={() => onViewOpportunity?.(opportunity.id)}
                  className={`flex items-center justify-between p-4 cursor-pointer transition-colors ${
                    isClosedLost
                      ? 'opacity-50 hover:opacity-75'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <span
                        className={`font-medium ${
                          isClosedLost
                            ? 'text-slate-500 line-through'
                            : 'text-slate-900 dark:text-white'
                        }`}
                      >
                        {opportunity.name}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${stageInfo.color}`}>
                        {stageInfo.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                      <span>Close: {formatDate(opportunity.closeDate)}</span>
                      <span>{opportunity.probability}% probability</span>
                      <span>Owner: {opportunity.ownerName}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p
                        className={`text-lg font-semibold ${
                          isClosedWon
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : isClosedLost
                            ? 'text-slate-400 line-through'
                            : 'text-slate-900 dark:text-white'
                        }`}
                      >
                        {formatCurrency(opportunity.value)}
                      </p>
                      {!isClosedWon && !isClosedLost && (
                        <p className="text-xs text-slate-400">
                          {formatCurrency(opportunity.value * (opportunity.probability / 100))} weighted
                        </p>
                      )}
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300 dark:text-slate-600" />
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
