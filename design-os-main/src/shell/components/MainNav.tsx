import {
  Building2,
  Inbox,
  Radar,
  Mail,
  Handshake,
  Bell,
  Settings,
  HelpCircle,
  type LucideIcon,
} from 'lucide-react'

export interface NavigationItem {
  label: string
  href: string
  icon?: string
  isActive?: boolean
}

interface MainNavProps {
  items: NavigationItem[]
  notificationCount?: number
  onNavigate?: (href: string) => void
}

const iconMap: Record<string, LucideIcon> = {
  building: Building2,
  inbox: Inbox,
  radar: Radar,
  mail: Mail,
  handshake: Handshake,
  bell: Bell,
  settings: Settings,
  help: HelpCircle,
}

function getIcon(iconName?: string): LucideIcon {
  if (!iconName) return Building2
  return iconMap[iconName.toLowerCase()] || Building2
}

export function MainNav({ items, notificationCount = 0, onNavigate }: MainNavProps) {
  const mainItems = items.filter(
    (item) => !['notifications', 'settings', 'help'].includes(item.href.replace('/', ''))
  )

  const handleClick = (href: string) => {
    onNavigate?.(href)
  }

  return (
    <nav className="flex-1 flex flex-col px-3 py-4 space-y-1 overflow-y-auto">
      {/* Main navigation */}
      <div className="space-y-1">
        {mainItems.map((item) => {
          const Icon = getIcon(item.icon)
          return (
            <button
              key={item.href}
              onClick={() => handleClick(item.href)}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                ${
                  item.isActive
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }
              `}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <span>{item.label}</span>
            </button>
          )
        })}
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Divider */}
      <div className="border-t border-slate-200 dark:border-slate-800 my-2" />

      {/* Utility navigation */}
      <div className="space-y-1">
        {/* Notifications */}
        <button
          onClick={() => handleClick('/notifications')}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
        >
          <div className="relative">
            <Bell className="w-5 h-5 flex-shrink-0" />
            {notificationCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex items-center justify-center w-4 h-4 text-[10px] font-bold text-white bg-emerald-500 rounded-full">
                {notificationCount > 9 ? '9+' : notificationCount}
              </span>
            )}
          </div>
          <span>Notifications</span>
        </button>

        {/* Settings */}
        <button
          onClick={() => handleClick('/settings')}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
        >
          <Settings className="w-5 h-5 flex-shrink-0" />
          <span>Settings</span>
        </button>

        {/* Help */}
        <button
          onClick={() => handleClick('/help')}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
        >
          <HelpCircle className="w-5 h-5 flex-shrink-0" />
          <span>Help</span>
        </button>
      </div>
    </nav>
  )
}
