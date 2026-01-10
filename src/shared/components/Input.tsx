import type { ComponentPropsWithoutRef } from 'react'
import { useId } from 'react'
import { cn } from '../utils/cn'

type Props = Omit<ComponentPropsWithoutRef<'input'>, 'id'> & {
  label: string
  error?: string
  id?: string
}

export function Input({ label, error, className, id, ...props }: Props) {
  const autoId = useId()
  const inputId = id ?? autoId
  const describedBy = error ? `${inputId}-error` : undefined

  return (
    <div className="space-y-1.5">
      <label htmlFor={inputId} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={cn(
          'w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-slate-400 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-50 dark:placeholder:text-slate-500 dark:focus-visible:ring-slate-600',
          error && 'border-red-500 focus-visible:ring-red-300 dark:border-red-500 dark:focus-visible:ring-red-400',
          className,
        )}
        {...props}
      />
      {error ? (
        <p id={`${inputId}-error`} className="text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      ) : null}
    </div>
  )
}

