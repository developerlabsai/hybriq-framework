export default function Overview() {
  const stats = [
    { label: 'Total Revenue', value: '$45,231.89', change: '+20.1%', trend: 'up' },
    { label: 'Subscriptions', value: '+2,350', change: '+180.1%', trend: 'up' },
    { label: 'Sales', value: '+12,234', change: '+19%', trend: 'up' },
    { label: 'Active Now', value: '+573', change: '+201', trend: 'up' },
  ]

  const recentSales = [
    { name: 'Olivia Martin', email: 'olivia.martin@email.com', amount: '+$1,999.00' },
    { name: 'Jackson Lee', email: 'jackson.lee@email.com', amount: '+$39.00' },
    { name: 'Isabella Nguyen', email: 'isabella.nguyen@email.com', amount: '+$299.00' },
    { name: 'William Kim', email: 'will@email.com', amount: '+$99.00' },
    { name: 'Sofia Davis', email: 'sofia.davis@email.com', amount: '+$39.00' },
  ]

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950">
      {/* Header */}
      <header className="border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-lime-500 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="font-semibold text-stone-900 dark:text-stone-100">HybrIQ</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
            <div className="w-8 h-8 rounded-full bg-stone-200 dark:bg-stone-700" />
          </div>
        </div>
      </header>

      <div className="p-6 max-w-7xl mx-auto">
        {/* Page title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-stone-900 dark:text-stone-100">Dashboard</h1>
          <p className="text-stone-600 dark:text-stone-400 mt-1">
            Welcome back! Here's an overview of your business.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white dark:bg-stone-900 rounded-xl border border-stone-200 dark:border-stone-800 p-6"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-stone-600 dark:text-stone-400">
                  {stat.label}
                </span>
                <svg className="w-4 h-4 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                {stat.value}
              </div>
              <div className={`text-xs mt-1 ${stat.trend === 'up' ? 'text-lime-600' : 'text-red-600'}`}>
                {stat.change} from last month
              </div>
            </div>
          ))}
        </div>

        {/* Charts and Recent Sales */}
        <div className="grid grid-cols-1 lg:grid-cols-7 gap-4">
          {/* Chart */}
          <div className="lg:col-span-4 bg-white dark:bg-stone-900 rounded-xl border border-stone-200 dark:border-stone-800 p-6">
            <h3 className="text-lg font-semibold text-stone-900 dark:text-stone-100 mb-4">
              Overview
            </h3>
            <div className="h-64 flex items-end gap-2">
              {[40, 65, 45, 80, 55, 90, 75, 85, 60, 95, 70, 88].map((height, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full bg-stone-900 dark:bg-stone-100 rounded-sm transition-all hover:bg-lime-500 dark:hover:bg-lime-500"
                    style={{ height: `${height}%` }}
                  />
                  <span className="text-xs text-stone-500 dark:text-stone-400">
                    {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Sales */}
          <div className="lg:col-span-3 bg-white dark:bg-stone-900 rounded-xl border border-stone-200 dark:border-stone-800 p-6">
            <h3 className="text-lg font-semibold text-stone-900 dark:text-stone-100 mb-1">
              Recent Sales
            </h3>
            <p className="text-sm text-stone-600 dark:text-stone-400 mb-4">
              You made 265 sales this month.
            </p>
            <div className="space-y-4">
              {recentSales.map((sale) => (
                <div key={sale.email} className="flex items-center gap-4">
                  <div className="w-9 h-9 rounded-full bg-stone-200 dark:bg-stone-700 flex items-center justify-center text-sm font-medium text-stone-600 dark:text-stone-300">
                    {sale.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-stone-900 dark:text-stone-100 truncate">
                      {sale.name}
                    </p>
                    <p className="text-xs text-stone-500 dark:text-stone-400 truncate">
                      {sale.email}
                    </p>
                  </div>
                  <div className="text-sm font-medium text-stone-900 dark:text-stone-100">
                    {sale.amount}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
