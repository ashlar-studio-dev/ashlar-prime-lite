'use client'

import React from 'react'
import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

/* ---------------- BUTTON ---------------- */
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'soft'
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'icon'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', type = 'button', ...props }, ref) => {
    const variants: Record<ButtonVariant, string> = {
      primary:
        'ap-btn-primary border border-transparent shadow-xs font-medium',
      secondary:
        'bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white border border-transparent font-medium',
      outline:
        'bg-[var(--ap-surface)] text-[var(--ap-text)] border border-[var(--ap-border)] hover:bg-[var(--ap-surface-muted)] font-medium',
      ghost:
        'bg-transparent text-[var(--ap-text-secondary)] hover:bg-[var(--ap-surface-muted)] hover:text-[var(--ap-text)] border border-transparent font-medium',
      danger:
        'bg-rose-600 text-white hover:bg-rose-700 border border-transparent font-medium',
      soft:
        'bg-[var(--ap-primary-soft)] text-[var(--ap-primary)] hover:opacity-90 border border-transparent font-medium',
    }
    const sizes: Record<ButtonSize, string> = {
      xs: 'h-7 px-2.5 text-xs gap-1',
      sm: 'h-8 px-3 text-xs gap-1.5',
      md: 'h-9 px-3.5 text-sm gap-2',
      lg: 'h-11 px-5 text-sm gap-2',
      icon: 'h-9 w-9 p-0 justify-center',
    }
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          'ap-focus-ring inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-[var(--ap-radius-sm)] transition-colors disabled:pointer-events-none disabled:opacity-50',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

/* ---------------- BADGE ---------------- */
export type BadgeTone = 'primary' | 'neutral' | 'success' | 'warning' | 'danger' | 'info'

export function Badge({
  children,
  tone = 'neutral',
  dot = false,
  className,
}: {
  children: React.ReactNode
  tone?: BadgeTone
  dot?: boolean
  className?: string
}) {
  const tones: Record<BadgeTone, string> = {
    primary: 'bg-[var(--ap-primary-soft)] text-[var(--ap-primary)]',
    neutral:
      'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
    success:
      'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
    warning:
      'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
    danger:
      'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
    info:
      'bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300',
  }
  const dotColors: Record<BadgeTone, string> = {
    primary: 'bg-[var(--ap-primary)]',
    neutral: 'bg-slate-500',
    success: 'bg-emerald-500',
    warning: 'bg-amber-500',
    danger: 'bg-rose-500',
    info: 'bg-sky-500',
  }
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-tight',
        tones[tone],
        className
      )}
    >
      {dot && <span className={cn('h-1.5 w-1.5 rounded-full', dotColors[tone])} />}
      {children}
    </span>
  )
}

/* ---------------- CARD ---------------- */
export function Card({
  children,
  className,
  padded = false,
}: {
  children: React.ReactNode
  className?: string
  padded?: boolean
}) {
  return (
    <div
      className={cn(
        'ap-surface shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:shadow-none',
        padded && 'ap-card-pad',
        className
      )}
    >
      {children}
    </div>
  )
}

export function CardHeader({
  title,
  description,
  action,
  className,
}: {
  title: string
  description?: string
  action?: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-start justify-between gap-3 border-b border-[var(--ap-border-subtle)] px-5 py-4',
        className
      )}
    >
      <div className="min-w-0">
        <h3 className="text-sm font-semibold text-[var(--ap-text)]">{title}</h3>
        {description && (
          <p className="mt-0.5 text-xs text-[var(--ap-text-muted)]">{description}</p>
        )}
      </div>
      {action && <div className="flex items-center gap-2">{action}</div>}
    </div>
  )
}

export function CardBody({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return <div className={cn('ap-card-pad', className)}>{children}</div>
}

/* ---------------- FORM CONTROLS ---------------- */
export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & { icon?: React.ReactNode }
>(({ className, icon, ...props }, ref) => {
  if (icon) {
    return (
      <div className="relative flex items-center">
        <span className="pointer-events-none absolute start-3 text-[var(--ap-text-muted)]">
          {icon}
        </span>
        <input
          ref={ref}
          className={cn(
            'ap-focus-ring h-9 w-full rounded-[var(--ap-radius-sm)] border border-[var(--ap-border)] bg-[var(--ap-surface)] pe-3 ps-9 text-sm text-[var(--ap-text)] placeholder:text-[var(--ap-text-muted)] transition-colors',
            className
          )}
          {...props}
        />
      </div>
    )
  }
  return (
    <input
      ref={ref}
      className={cn(
        'ap-focus-ring h-9 w-full rounded-[var(--ap-radius-sm)] border border-[var(--ap-border)] bg-[var(--ap-surface)] px-3 text-sm text-[var(--ap-text)] placeholder:text-[var(--ap-text-muted)] transition-colors',
        className
      )}
      {...props}
    />
  )
})
Input.displayName = 'Input'

export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => (
  <select
    ref={ref}
    className={cn(
      'ap-focus-ring h-9 w-full rounded-[var(--ap-radius-sm)] border border-[var(--ap-border)] bg-[var(--ap-surface)] px-3 text-sm text-[var(--ap-text)] transition-colors',
      className
    )}
    {...props}
  >
    {children}
  </select>
))
Select.displayName = 'Select'

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      'ap-focus-ring w-full rounded-[var(--ap-radius-sm)] border border-[var(--ap-border)] bg-[var(--ap-surface)] p-3 text-sm text-[var(--ap-text)] placeholder:text-[var(--ap-text-muted)] transition-colors',
      className
    )}
    {...props}
  />
))
Textarea.displayName = 'Textarea'

export function Switch({
  checked,
  onCheckedChange,
  label,
  disabled,
}: {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  label?: string
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        'ap-focus-ring relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border border-transparent transition-colors disabled:opacity-50',
        checked ? 'bg-[var(--ap-primary)]' : 'bg-slate-300 dark:bg-slate-700'
      )}
    >
      <span
        className={cn(
          'pointer-events-none block h-4 w-4 rounded-full bg-white shadow-xs transition-transform',
          checked ? 'translate-x-4 rtl:-translate-x-4' : 'translate-x-0.5 rtl:-translate-x-0.5'
        )}
      />
    </button>
  )
}

export function Checkbox({
  checked,
  onCheckedChange,
  label,
}: {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  label?: string
}) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-[var(--ap-text)]">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onCheckedChange(e.target.checked)}
        className="h-4 w-4 rounded border-[var(--ap-border)] accent-[var(--ap-primary)]"
      />
      {label && <span>{label}</span>}
    </label>
  )
}

/* ---------------- AVATAR ---------------- */
const AVATAR_TONES = [
  'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300',
  'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
  'bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300',
  'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
  'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300',
  'bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300',
]

export function Avatar({
  name,
  initials,
  size = 'md',
  status,
  className,
}: {
  name: string
  initials?: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  status?: 'online' | 'away' | 'busy' | 'offline'
  className?: string
}) {
  const letters =
    initials ??
    name
      .split(' ')
      .map((w) => w[0])
      .slice(0, 2)
      .join('')
      .toUpperCase()
  const hash = name.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0)
  const tone = AVATAR_TONES[hash % AVATAR_TONES.length]
  const dims = {
    xs: 'h-6 w-6 text-[10px]',
    sm: 'h-7 w-7 text-[11px]',
    md: 'h-9 w-9 text-xs',
    lg: 'h-11 w-11 text-sm',
  }[size]
  const statusColor = {
    online: 'bg-emerald-500',
    away: 'bg-amber-500',
    busy: 'bg-rose-500',
    offline: 'bg-slate-400',
  }

  return (
    <span
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center rounded-full font-semibold select-none',
        dims,
        tone,
        className
      )}
      title={name}
    >
      {letters}
      {status && (
        <span
          className={cn(
            'absolute bottom-0 end-0 h-2.5 w-2.5 rounded-full ring-2 ring-[var(--ap-surface)]',
            statusColor[status]
          )}
        />
      )}
    </span>
  )
}

/* ---------------- ALERT ---------------- */
export function Alert({
  title,
  children,
  tone = 'info',
  action,
  className,
}: {
  title?: string
  children: React.ReactNode
  tone?: 'info' | 'success' | 'warning' | 'danger'
  action?: React.ReactNode
  className?: string
}) {
  const styles = {
    info: 'border-sky-200 bg-sky-50/80 text-sky-900 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-200',
    success:
      'border-emerald-200 bg-emerald-50/80 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200',
    warning:
      'border-amber-200 bg-amber-50/80 text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200',
    danger:
      'border-rose-200 bg-rose-50/80 text-rose-900 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200',
  }[tone]
  const Icon = { info: Info, success: CheckCircle2, warning: AlertTriangle, danger: XCircle }[tone]

  return (
    <div
      className={cn(
        'flex items-start gap-3 rounded-[var(--ap-radius)] border p-4 text-sm',
        styles,
        className
      )}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
      <div className="min-w-0 flex-1">
        {title && <p className="font-semibold">{title}</p>}
        <div className={cn(title && 'mt-0.5 text-xs opacity-90')}>{children}</div>
      </div>
      {action}
    </div>
  )
}

/* ---------------- PROGRESS & SKELETON & KBD ---------------- */
export function Progress({
  value,
  tone = 'primary',
  size = 'md',
  className,
}: {
  value: number
  tone?: 'primary' | 'success' | 'warning' | 'danger'
  size?: 'sm' | 'md'
  className?: string
}) {
  const clamped = Math.max(0, Math.min(100, value))
  const barColor = {
    primary: 'bg-[var(--ap-primary)]',
    success: 'bg-emerald-500',
    warning: 'bg-amber-500',
    danger: 'bg-rose-500',
  }[tone]
  return (
    <div
      className={cn(
        'w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800',
        size === 'sm' ? 'h-1.5' : 'h-2.5',
        className
      )}
    >
      <div
        className={cn('h-full rounded-full transition-all duration-300', barColor)}
        style={{ width: `${clamped}%` }}
      />
    </div>
  )
}

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-[var(--ap-radius-sm)] bg-slate-200/75 dark:bg-slate-800',
        className
      )}
    />
  )
}

export function Kbd({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <kbd
      className={cn(
        'inline-flex items-center rounded border border-[var(--ap-border)] bg-[var(--ap-surface-muted)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--ap-text-muted)]',
        className
      )}
    >
      {children}
    </kbd>
  )
}

export function PageHeader({
  title,
  description,
  badge,
  actions,
}: {
  title: string
  description?: string
  badge?: React.ReactNode
  actions?: React.ReactNode
}) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-xl font-bold tracking-tight text-[var(--ap-text)] sm:text-2xl">
            {title}
          </h1>
          {badge}
        </div>
        {description && (
          <p className="mt-1 text-sm text-[var(--ap-text-muted)]">{description}</p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}
