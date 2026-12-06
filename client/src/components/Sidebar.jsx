import useAuth from '../context/useAuth'

export default function Sidebar({ activeView, onViewChange, open, onClose }) {
  const { user, logout } = useAuth()

  const navItems = [
    { id: 'overview', label: 'Overview' },
    { id: 'contacts', label: 'Contacts' },
  ]

  return (
    <>
      {open && <button aria-label="Close menu" className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden" onClick={onClose} />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform lg:static lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-16 items-center px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">CRM</div>
          <span className="ml-3 font-semibold text-slate-900">TEN Contacts</span>
        </div>
        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => { onViewChange(item.id); onClose() }}
              className={`w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium ${activeView === item.id ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div className="border-t border-slate-200 p-4">
          <div className="mb-3 truncate text-sm font-medium text-slate-900">{user?.fullName}</div>
          <div className="mb-3 truncate text-xs text-slate-500">{user?.email}</div>
          <button type="button" onClick={logout} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
            Sign out
          </button>
        </div>
      </aside>
    </>
  )
}
