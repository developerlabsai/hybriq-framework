import {
  Cloud,
  Award,
  Shield,
  DollarSign,
  Users,
  TrendingUp,
  Building2,
  Calendar,
  ExternalLink,
  RefreshCw,
} from 'lucide-react'
import type { Account } from '@/../product/sections/accounts-and-contacts/types'

interface EnrichmentTabProps {
  account: Account
}

export function EnrichmentTab({ account }: EnrichmentTabProps) {
  const formatRevenue = (revenue: number) => {
    if (revenue >= 1000000000) {
      return `$${(revenue / 1000000000).toFixed(1)}B`
    }
    if (revenue >= 1000000) {
      return `$${(revenue / 1000000).toFixed(1)}M`
    }
    if (revenue >= 1000) {
      return `$${(revenue / 1000).toFixed(0)}K`
    }
    return `$${revenue.toLocaleString()}`
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
  }

  const getTechStackColor = (tech: string) => {
    const colors: Record<string, string> = {
      AWS: 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-950 dark:text-orange-300 dark:border-orange-800',
      Azure: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800',
      GCP: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-950 dark:text-red-300 dark:border-red-800',
      Kubernetes: 'bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-950 dark:text-indigo-300 dark:border-indigo-800',
      Docker: 'bg-cyan-100 text-cyan-800 border-cyan-200 dark:bg-cyan-950 dark:text-cyan-300 dark:border-cyan-800',
      Terraform: 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-950 dark:text-purple-300 dark:border-purple-800',
    }
    return colors[tech] || 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
  }

  return (
    <div className="space-y-6">
      {/* Last Updated Banner */}
      <div className="flex items-center justify-between bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-lg px-4 py-3">
        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <Calendar className="w-4 h-4" />
          <span>Enrichment data last updated: {formatDate(account.createdAt)}</span>
        </div>
        <button className="flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors">
          <RefreshCw className="w-4 h-4" />
          Refresh Data
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Company Overview */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Building2 className="w-5 h-5 text-slate-400" />
            <h3 className="font-semibold text-slate-900 dark:text-white">Company Overview</h3>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800">
              <span className="text-sm text-slate-500 dark:text-slate-400">Industry</span>
              <span className="text-sm font-medium text-slate-900 dark:text-white">{account.industry}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800">
              <span className="text-sm text-slate-500 dark:text-slate-400">Employee Count</span>
              <span className="text-sm font-medium text-slate-900 dark:text-white">
                {account.employeeCount.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800">
              <span className="text-sm text-slate-500 dark:text-slate-400">Annual Revenue</span>
              <span className="text-sm font-medium text-slate-900 dark:text-white">
                {formatRevenue(account.annualRevenue)}
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800">
              <span className="text-sm text-slate-500 dark:text-slate-400">Funding Stage</span>
              <span className="text-sm font-medium text-slate-900 dark:text-white">{account.fundingStage}</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-slate-500 dark:text-slate-400">Website</span>
              <a
                href={`https://${account.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
              >
                {account.website}
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Cloud className="w-5 h-5 text-slate-400" />
            <h3 className="font-semibold text-slate-900 dark:text-white">Technology Stack</h3>
          </div>
          {account.techStack.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 italic">No tech stack data available</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {account.techStack.map((tech) => (
                <span
                  key={tech}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium border ${getTechStackColor(tech)}`}
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <p className="text-xs text-slate-400 dark:text-slate-500">
              Detected via website analysis, job postings, and partner directories.
            </p>
          </div>
        </div>

        {/* Certifications */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Award className="w-5 h-5 text-slate-400" />
            <h3 className="font-semibold text-slate-900 dark:text-white">Certifications & Partners</h3>
          </div>
          {account.certifications.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 italic">No certifications found</p>
          ) : (
            <div className="space-y-3">
              {account.certifications.map((cert) => (
                <div
                  key={cert}
                  className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg"
                >
                  <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-950 flex items-center justify-center">
                    <Award className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  </div>
                  <span className="text-sm font-medium text-slate-900 dark:text-white">{cert}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Compliance Signals */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-slate-400" />
            <h3 className="font-semibold text-slate-900 dark:text-white">Compliance Signals</h3>
          </div>
          {account.complianceSignals.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 italic">No compliance signals detected</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {account.complianceSignals.map((signal) => (
                <span
                  key={signal}
                  className="px-3 py-1.5 rounded-lg text-sm font-medium bg-emerald-100 text-emerald-800 border border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800"
                >
                  <Shield className="w-3 h-3 inline mr-1" />
                  {signal}
                </span>
              ))}
            </div>
          )}
          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <p className="text-xs text-slate-400 dark:text-slate-500">
              Compliance frameworks drive services spend. SOC 2 and HIPAA often indicate cloud security needs.
            </p>
          </div>
        </div>
      </div>

      {/* Buying Signals */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-slate-400" />
          <h3 className="font-semibold text-slate-900 dark:text-white">Buying Signals</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900/50 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span className="text-sm font-medium text-blue-900 dark:text-blue-300">Funding</span>
            </div>
            <p className="text-lg font-semibold text-blue-900 dark:text-blue-100">{account.fundingStage}</p>
            <p className="text-xs text-blue-700 dark:text-blue-400 mt-1">
              {account.fundingStage === 'Series B' || account.fundingStage === 'Series C'
                ? 'Growth stage - likely expanding infrastructure'
                : account.fundingStage === 'Series D'
                ? 'Scaling rapidly - high infrastructure needs'
                : 'Early stage - may be building foundations'}
            </p>
          </div>

          <div className="p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-950 dark:to-emerald-900/50 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <span className="text-sm font-medium text-emerald-900 dark:text-emerald-300">Team Size</span>
            </div>
            <p className="text-lg font-semibold text-emerald-900 dark:text-emerald-100">
              {account.employeeCount.toLocaleString()} employees
            </p>
            <p className="text-xs text-emerald-700 dark:text-emerald-400 mt-1">
              {account.employeeCount > 200
                ? 'Large team - complex infrastructure needs'
                : account.employeeCount > 50
                ? 'Mid-sized - scaling challenges likely'
                : 'Small team - agility over complexity'}
            </p>
          </div>

          <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900/50 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              <span className="text-sm font-medium text-purple-900 dark:text-purple-300">Revenue</span>
            </div>
            <p className="text-lg font-semibold text-purple-900 dark:text-purple-100">
              {formatRevenue(account.annualRevenue)}
            </p>
            <p className="text-xs text-purple-700 dark:text-purple-400 mt-1">
              {account.annualRevenue > 50000000
                ? 'Enterprise-grade budget capacity'
                : account.annualRevenue > 10000000
                ? 'Strong mid-market opportunity'
                : 'SMB - cost-conscious decisions'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
