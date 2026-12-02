'use client'

import React, { createContext, useCallback, useContext, useState } from 'react'
import { CheckCircle2, Info, AlertTriangle, XCircle, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export type ToastTone = 'success' | 'info' | 'warning' | 'danger'

export interface ToastItem {
  id: string
  title: string
  description?: string
  tone?: ToastTone
}

interface ToastContextValue {
  toast: (item: Omit<ToastItem, 'id'>) => void
  dismiss: (id: string) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([])

  const dismiss = useCallback((id: string) => {
    setItems((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const toast = useCallback(
    (item: Omit<ToastItem, 'id'>) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
      setItems((prev) => [...prev.slice(-3), { ...item, id }])
      setTimeout(() => {
        setItems((prev) => prev.filter((t) => t.id !== id))
      }, 3800)
    },
    []
  )

  return (
    <ToastContext.Provider value={{ toast, dismiss }}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-4 end-4 z-[90] flex w-full max-w-sm flex-col gap-2 px-4 sm:px-0 no-print"
      >
        {items.map((item) => {
          const tone = item.tone ?? 'info'
          const Icon =
            tone === 'success'
              ? CheckCircle2
              : tone === 'warning'
              ? AlertTriangle
              : tone === 'danger'
              ? XCircle
              : Info
          const toneClasses = {
            success: 'text-emerald-600 dark:text-emerald-400',
            info: 'text-blue-600 dark:text-blue-400',
            warning: 'text-amber-600 dark:text-amber-400',
            danger: 'text-rose-600 dark:text-rose-400',
          }[tone]

          return (
            <div
              key={item.id}
              className="pointer-events-auto flex items-start gap-3 rounded-[var(--ap-radius)] border border-[var(--ap-border)] bg-[var(--ap-surface-elevated)] p-3.5 shadow-lg shadow-slate-950/10 dark:shadow-black/40"
            >
              <Icon className={cn('mt-0.5 h-4 w-4 shrink-0', toneClasses)} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[var(--ap-text)]">{item.title}</p>
                {item.description && (
                  <p className="mt-0.5 text-xs text-[var(--ap-text-muted)]">{item.description}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismiss(item.id)}
                className="rounded p-1 text-[var(--ap-text-muted)] hover:bg-[var(--ap-surface-muted)] hover:text-[var(--ap-text)]"
                aria-label="Dismiss notification"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}
