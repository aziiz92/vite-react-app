import { useMemo, useState } from 'react'
import { useUsers } from './useUsers'
import { Input } from '../../shared/components/Input'
import { Button } from '../../shared/components/Button'
import { Card } from '../../shared/components/Card'
import { getApiErrorMessage } from '../../shared/api/errors'
import { useDebouncedValue } from '../../shared/hooks/useDebouncedValue'

export function UsersPage() {
  const usersQuery = useUsers()
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebouncedValue(query, 150)

  const filteredUsers = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase()
    const users = usersQuery.data ?? []
    if (!q) return users
    return users.filter((u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
  }, [debouncedQuery, usersQuery.data])

  return (
    <div className="space-y-4">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold">Users</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Server state is cached in TanStack Query (not Context).
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" onClick={() => usersQuery.refetch()} disabled={usersQuery.isFetching}>
            {usersQuery.isFetching ? 'Refreshing…' : 'Refresh'}
          </Button>
        </div>
      </header>

      <Card className="space-y-4">
        <Input
          label="Search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter by name or email…"
        />

        {usersQuery.isLoading ? (
          <div className="text-sm text-slate-600 dark:text-slate-300">Loading users…</div>
        ) : usersQuery.isError ? (
          <div className="space-y-2 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300">
            <div>Failed to load users.</div>
            <div className="text-xs opacity-90">{getApiErrorMessage(usersQuery.error)}</div>
            <Button variant="secondary" onClick={() => usersQuery.refetch()}>
              Try again
            </Button>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="text-sm text-slate-600 dark:text-slate-300">No users found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-separate border-spacing-0 text-left text-sm">
              <thead>
                <tr className="text-slate-600 dark:text-slate-300">
                  <th className="border-b border-slate-200 px-3 py-2 font-medium dark:border-slate-800">Name</th>
                  <th className="border-b border-slate-200 px-3 py-2 font-medium dark:border-slate-800">Email</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-950/40">
                    <td className="border-b border-slate-200 px-3 py-2 dark:border-slate-800">{u.name}</td>
                    <td className="border-b border-slate-200 px-3 py-2 dark:border-slate-800">{u.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  )
}
