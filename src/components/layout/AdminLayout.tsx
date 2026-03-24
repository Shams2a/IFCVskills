import { Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, PlayCircle, Building2, BookOpen } from 'lucide-react'

const navItems = [
  { to: '/', label: 'Campagnes', icon: LayoutDashboard },
  { to: '/campaigns/active', label: 'Campagnes en cours', icon: PlayCircle },
  { to: '/clients', label: 'Clients', icon: Building2 },
  { to: '/referentiels', label: 'Référentiels', icon: BookOpen },
]

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <img src="/logo-skills.svg" alt="Skills" className="h-10" />
          <p className="text-xs text-gray-500 mt-2">Évaluation Managériale</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(({ to, label, icon: Icon }) => {
            const active = to === '/' ? location.pathname === '/' : location.pathname.startsWith(to)
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <Icon size={18} />
                {label}
              </Link>
            )
          })}
        </nav>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  )
}
