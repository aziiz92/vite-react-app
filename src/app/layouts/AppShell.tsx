import { NavLink, Outlet } from 'react-router'
import { useAuth } from '../providers/AuthProvider'
import { useAppUI } from '../providers/AppUIProvider'

function navLinkClassName({ isActive }: { isActive: boolean }) {
  return [
    'flex items-center rounded-md px-3 py-2 text-sm font-medium outline-none transition',
    isActive
      ? 'bg-slate-200 text-slate-900 dark:bg-slate-800 dark:text-slate-50'
      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 focus-visible:ring-2 focus-visible:ring-slate-400 dark:text-slate-200 dark:hover:bg-slate-900 dark:hover:text-slate-50 dark:focus-visible:ring-slate-600',
  ].join(' ')
}

export function AppShell() {
  const {
    state: { sidebarOpen, theme },
    toggleSidebar,
    setTheme,
  } = useAppUI()
  const { logout, state: authState } = useAuth()

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-slate-900 focus:shadow focus:outline-none dark:focus:bg-slate-900 dark:focus:text-slate-50"
      >
        Skip to content
      </a>

      <div className="flex">
        <aside
          className={[
            'fixed inset-y-0 left-0 z-40 w-64 shrink-0 overflow-y-auto border-r border-slate-200 bg-white p-4 shadow-sm transition-transform dark:border-slate-800 dark:bg-slate-900 md:sticky md:top-0 md:h-dvh md:translate-x-0 md:shadow-none',
            sidebarOpen ? 'translate-x-0' : '-translate-x-full',
          ].join(' ')}
          aria-label="Sidebar"
        >
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold tracking-wide">Starter</div>
            <button
              type="button"
              onClick={toggleSidebar}
              className="inline-flex items-center rounded-md px-2 py-1 text-sm text-slate-700 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:text-slate-200 dark:hover:bg-slate-800 md:hidden"
              aria-label="Close sidebar"
            >
              ✕
            </button>
          </div>

          <nav className="mt-6 space-y-1">
            <NavLink to="/" className={navLinkClassName} end>
              Dashboard
            </NavLink>
            <NavLink to="/users" className={navLinkClassName}>
              Users
            </NavLink>
            <NavLink to="/settings" className={navLinkClassName}>
              Settings
            </NavLink>
          </nav>
        </aside>

        {sidebarOpen ? (
          <button
            type="button"
            onClick={toggleSidebar}
            className="fixed inset-0 z-30 bg-black/30 md:hidden"
            aria-label="Close sidebar overlay"
          />
        ) : null}

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleSidebar}
                  className="inline-flex items-center rounded-md px-2 py-1 text-sm text-slate-700 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:text-slate-200 dark:hover:bg-slate-800 md:hidden"
                  aria-label="Toggle sidebar"
                >
                  ☰
                </button>
                <div className="text-sm text-slate-600 dark:text-slate-300">
                  {authState.user?.email ?? 'Signed in'}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="inline-flex items-center rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-900 shadow-sm hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-50 dark:hover:bg-slate-900"
                  aria-label="Toggle theme"
                >
                  Theme: {theme}
                </button>
                <button
                  type="button"
                  onClick={logout}
                  className="inline-flex items-center rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-red-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-300 dark:focus-visible:ring-red-400"
                >
                  Logout
                </button>
              </div>
            </div>
          </header>

          <main id="main" className="min-w-0 flex-1 p-4 md:p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}
