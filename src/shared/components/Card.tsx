import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '../utils/cn'

type Props = ComponentPropsWithoutRef<'div'>

export function Card({ className, ...props }: Props) {
  return (
    <div
      className={cn(
        'rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900',
        className,
      )}
      {...props}
    />
  )
}

