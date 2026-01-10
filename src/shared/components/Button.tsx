import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '../utils/cn'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

type Props = ComponentPropsWithoutRef<'button'> & {
  variant?: ButtonVariant
}

export function Button({ className, variant = 'primary', type, ...props }: Props) {
  return (
    <button
      type={type ?? 'button'}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium shadow-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 disabled:cursor-not-allowed disabled:opacity-50 dark:focus-visible:ring-slate-600',
        variant === 'primary' &&
          'bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-200',
        variant === 'secondary' &&
          'border border-slate-200 bg-white text-slate-900 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-50 dark:hover:bg-slate-900',
        variant === 'ghost' &&
          'bg-transparent text-slate-900 hover:bg-slate-100 dark:text-slate-50 dark:hover:bg-slate-900',
        className,
      )}
      {...props}
    />
  )
}

