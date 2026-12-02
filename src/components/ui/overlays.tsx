'use client'

import React, { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, X } from 'lucide-react'
import { cn } from '@/lib/utils'

/* ---------------- MODAL ---------------- */
export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = 'md',
}: {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  children: React.ReactNode
  footer?: React.ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl'
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const widths = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  }[size]

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-[2px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn(
          'flex max-h-[90vh] w-full flex-col overflow-hidden rounded-[var(--ap-radius-lg)] border border-[var(--ap-border)] bg-[var(--ap-surface)] shadow-2xl',
          widths
        )}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--ap-border)] px-5 py-4">
          <div>
            <h2 className="text-base font-semibold text-[var(--ap-text)]">{title}</h2>
            {description && (
              <p className="mt-0.5 text-xs text-[var(--ap-text-muted)]">{description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-[var(--ap-radius-sm)] p-1.5 text-[var(--ap-text-muted)] hover:bg-[var(--ap-surface-muted)] hover:text-[var(--ap-text)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer && (
          <div className="flex items-center justify-end gap-2 border-t border-[var(--ap-border)] bg-[var(--ap-surface-muted)] px-5 py-3.5">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}

/* ---------------- DRAWER / SHEET ---------------- */
export function Drawer({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  side = 'end',
  widthClass = 'max-w-md',
}: {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  children: React.ReactNode
  footer?: React.ReactNode
  side?: 'start' | 'end'
  widthClass?: string
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[80] flex bg-slate-950/50 backdrop-blur-[2px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn(
          'flex h-full w-full flex-col border-[var(--ap-border)] bg-[var(--ap-surface)] shadow-2xl',
          widthClass,
          side === 'end' ? 'ms-auto border-s' : 'me-auto border-e'
        )}
      >
        <div className="flex items-start justify-between gap-3 border-b border-[var(--ap-border)] px-5 py-4">
          <div className="min-w-0">
            <h2 className="truncate text-base font-semibold text-[var(--ap-text)]">{title}</h2>
            {description && (
              <p className="mt-0.5 text-xs text-[var(--ap-text-muted)]">{description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="rounded-[var(--ap-radius-sm)] p-1.5 text-[var(--ap-text-muted)] hover:bg-[var(--ap-surface-muted)] hover:text-[var(--ap-text)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer && (
          <div className="flex items-center justify-end gap-2 border-t border-[var(--ap-border)] bg-[var(--ap-surface-muted)] px-5 py-3.5">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}

/* ---------------- TABS ---------------- */
export interface TabOption<T extends string = string> {
  id: T
  label: string
  count?: number | string
  icon?: React.ReactNode
}

export function Tabs<T extends string>({
  tabs,
  value,
  onChange,
  variant = 'underline',
  className,
}: {
  tabs: TabOption<T>[]
  value: T
  onChange: (value: T) => void
  variant?: 'underline' | 'pill'
  className?: string
}) {
  if (variant === 'pill') {
    return (
      <div
        role="tablist"
        className={cn(
          'inline-flex flex-wrap items-center gap-1 rounded-[var(--ap-radius-sm)] border border-[var(--ap-border)] bg-[var(--ap-surface-muted)] p-1',
          className
        )}
      >
        {tabs.map((tab) => {
          const active = tab.id === value
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(tab.id)}
              className={cn(
                'inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--ap-radius-sm)] px-3 py-1.5 text-xs font-medium transition-all',
                active
                  ? 'bg-[var(--ap-surface)] text-[var(--ap-text)] shadow-xs'
                  : 'text-[var(--ap-text-muted)] hover:text-[var(--ap-text)]'
              )}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span className="rounded-full bg-[var(--ap-surface-muted)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--ap-text-secondary)]">
                  {tab.count}
                </span>
              )}
            </button>
          )
        })}
      </div>
    )
  }

  return (
    <div
      role="tablist"
      className={cn(
        'flex flex-wrap items-center gap-1 border-b border-[var(--ap-border)]',
        className
      )}
    >
      {tabs.map((tab) => {
        const active = tab.id === value
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={cn(
              'relative inline-flex cursor-pointer items-center gap-2 px-3.5 py-2.5 text-sm font-medium transition-colors',
              active
                ? 'text-[var(--ap-primary)]'
                : 'text-[var(--ap-text-muted)] hover:text-[var(--ap-text)]'
            )}
          >
            {tab.icon}
            <span>{tab.label}</span>
            {tab.count !== undefined && (
              <span
                className={cn(
                  'rounded-full px-1.5 py-0.5 text-[10px] font-semibold',
                  active
                    ? 'bg-[var(--ap-primary-soft)] text-[var(--ap-primary)]'
                    : 'bg-[var(--ap-surface-muted)] text-[var(--ap-text-muted)]'
                )}
              >
                {tab.count}
              </span>
            )}
            {active && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[var(--ap-primary)]" />
            )}
          </button>
        )
      })}
    </div>
  )
}

/* ---------------- ACCORDION ---------------- */
export function Accordion({
  items,
  defaultOpenId,
}: {
  items: { id: string; title: string; content: React.ReactNode; badge?: string }[]
  defaultOpenId?: string
}) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? items[0]?.id ?? null)

  return (
    <div className="divide-y divide-[var(--ap-border)] rounded-[var(--ap-radius)] border border-[var(--ap-border)] bg-[var(--ap-surface)]">
      {items.map((item) => {
        const isOpen = openId === item.id
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-start text-sm font-semibold text-[var(--ap-text)] hover:bg-[var(--ap-surface-muted)]"
            >
              <span className="flex items-center gap-2">
                {item.title}
                {item.badge && (
                  <span className="rounded-full bg-[var(--ap-primary-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--ap-primary)]">
                    {item.badge}
                  </span>
                )}
              </span>
              <ChevronDown
                className={cn(
                  'h-4 w-4 shrink-0 text-[var(--ap-text-muted)] transition-transform',
                  isOpen && 'rotate-180'
                )}
              />
            </button>
            {isOpen && (
              <div className="border-t border-[var(--ap-border-subtle)] px-4 py-3.5 text-sm leading-relaxed text-[var(--ap-text-secondary)]">
                {item.content}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

/* ---------------- STEPPER ---------------- */
export function Stepper({
  steps,
  currentStep,
  onStepClick,
}: {
  steps: { title: string; subtitle?: string }[]
  currentStep: number
  onStepClick?: (index: number) => void
}) {
  return (
    <ol className="flex flex-wrap items-center gap-3">
      {steps.map((step, idx) => {
        const done = idx < currentStep
        const active = idx === currentStep
        return (
          <li key={step.title} className="flex flex-1 min-w-[140px] items-center gap-2.5">
            <button
              type="button"
              disabled={!onStepClick}
              onClick={() => onStepClick?.(idx)}
              className={cn(
                'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors',
                done
                  ? 'bg-emerald-500 text-white'
                  : active
                  ? 'bg-[var(--ap-primary)] text-white ring-4 ring-[var(--ap-primary-soft)]'
                  : 'border border-[var(--ap-border)] bg-[var(--ap-surface-muted)] text-[var(--ap-text-muted)]',
                onStepClick && 'cursor-pointer'
              )}
            >
              {done ? <Check className="h-4 w-4" /> : idx + 1}
            </button>
            <div className="min-w-0">
              <p
                className={cn(
                  'truncate text-xs font-semibold',
                  active || done ? 'text-[var(--ap-text)]' : 'text-[var(--ap-text-muted)]'
                )}
              >
                {step.title}
              </p>
              {step.subtitle && (
                <p className="truncate text-[11px] text-[var(--ap-text-muted)]">{step.subtitle}</p>
              )}
            </div>
            {idx < steps.length - 1 && (
              <div
                className={cn(
                  'hidden h-px flex-1 sm:block',
                  done ? 'bg-emerald-500' : 'bg-[var(--ap-border)]'
                )}
              />
            )}
          </li>
        )
      })}
    </ol>
  )
}

/* ---------------- DROPDOWN ---------------- */
export function DropdownMenu({
  trigger,
  children,
  align = 'end',
}: {
  trigger: React.ReactNode
  children: (close: () => void) => React.ReactNode
  align?: 'start' | 'end'
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDocClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onDocClick)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDocClick)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={ref} className="relative inline-block">
      <div onClick={() => setOpen((v) => !v)}>{trigger}</div>
      {open && (
        <div
          className={cn(
            'absolute top-full z-50 mt-1.5 min-w-[200px] overflow-hidden rounded-[var(--ap-radius)] border border-[var(--ap-border)] bg-[var(--ap-surface-elevated)] p-1.5 shadow-xl shadow-slate-950/10 dark:shadow-black/40',
            align === 'end' ? 'end-0' : 'start-0'
          )}
        >
          {children(() => setOpen(false))}
        </div>
      )}
    </div>
  )
}

/* ---------------- EMPTY STATE ---------------- */
export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: React.ReactNode
  title: string
  description: string
  action?: React.ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-[var(--ap-radius)] border border-dashed border-[var(--ap-border)] bg-[var(--ap-surface-muted)]/60 px-6 py-12 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--ap-primary-soft)] text-[var(--ap-primary)]">
        {icon}
      </div>
      <h3 className="text-sm font-semibold text-[var(--ap-text)]">{title}</h3>
      <p className="mt-1 max-w-sm text-xs text-[var(--ap-text-muted)]">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
