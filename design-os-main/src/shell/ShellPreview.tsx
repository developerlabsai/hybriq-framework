import { AppShell } from './components/AppShell'
import type { NavigationItem } from './components/MainNav'
import type { User } from './components/UserMenu'

export default function ShellPreview() {
  const navigationItems: NavigationItem[] = [
    { label: 'Accounts & Contacts', href: '/accounts', icon: 'building', isActive: true },
    { label: 'Lead Flow', href: '/leads', icon: 'inbox' },
    { label: 'ICP Radar', href: '/radar', icon: 'radar' },
    { label: 'Unibox', href: '/inbox', icon: 'mail' },
    { label: 'Partner Central', href: '/partners', icon: 'handshake' },
  ]

  const user: User = {
    name: 'Alex Morgan',
    email: 'alex@cloudservices.io',
    role: 'Senior BDR',
    avatarUrl: undefined,
  }

  return (
    <AppShell
      navigationItems={navigationItems}
      user={user}
      notificationCount={3}
      onNavigate={(href) => console.log('Navigate to:', href)}
      onLogout={() => console.log('Logout clicked')}
    >
      <div className="p-8">
        <div className="max-w-4xl">
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-white mb-2">
            Accounts & Contacts
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mb-8">
            Core CRM foundation for managing companies and people with cloud-specific enrichment data.
          </p>

          {/* Placeholder content */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="p-6 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800"
              >
                <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 mb-4" />
                <div className="h-4 w-24 bg-slate-100 dark:bg-slate-800 rounded mb-2" />
                <div className="h-3 w-32 bg-slate-50 dark:bg-slate-800/50 rounded" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  )
}
