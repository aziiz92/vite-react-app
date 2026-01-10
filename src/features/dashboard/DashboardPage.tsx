export function DashboardPage() {
  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-xl font-semibold">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Context for app state, TanStack Query for server state.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="text-sm font-medium">Auth</div>
          <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Protected routes + token persistence
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="text-sm font-medium">Users</div>
          <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Query cache, refetch, empty states
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="text-sm font-medium">UI</div>
          <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Sidebar + theme persisted in localStorage
          </div>
        </div>
      </section>
    </div>
  )
}

