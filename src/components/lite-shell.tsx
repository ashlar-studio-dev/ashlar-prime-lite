'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Component,
  ExternalLink,
  LayoutDashboard,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  ShieldCheck,
  Sparkles,
  Sun,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { label: 'Executive Overview', href: '/', Icon: LayoutDashboard },
  { label: 'UI Components', href: '/components', Icon: Component },
  { label: 'Sign In Page', href: '/auth/sign-in', Icon: ShieldCheck },
]

export function LiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dark, setDark] = useState(false)

  const toggleDark = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
  }

  return (
    <div className="flex min-h-screen bg-[var(--ap-canvas)]">
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-slate-950/60 lg:hidden"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setMobileOpen(false)
          }}
        >
          <div className="flex h-full w-64 flex-col bg-[#0b1120] p-4 text-white">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-bold">Ashlar Prime Lite</span>
              <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close nav">
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="space-y-1">
              {NAV_ITEMS.map(({ label, href, Icon }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium',
                    pathname === href ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-white/10'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}

      {/* Classic Dark Sidebar (Demo 01) */}
      <aside
        className={cn(
          'sticky top-0 hidden h-screen shrink-0 flex-col border-e border-white/10 bg-[#0b1120] text-white transition-all lg:flex',
          collapsed ? 'w-[72px]' : 'w-64'
        )}
      >
        <div className="flex h-14 items-center justify-between border-b border-white/10 px-4">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-indigo-600 text-xs font-extrabold text-white">
              A
            </span>
            {!collapsed && (
              <span className="flex flex-col leading-none">
                <span className="text-sm font-bold">Ashlar Prime</span>
                <span className="mt-0.5 text-[10px] text-slate-400">Lite · MIT Free</span>
              </span>
            )}
          </Link>
          {!collapsed && (
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              aria-label="Collapse sidebar"
              className="cursor-pointer rounded p-1 text-slate-400 hover:bg-white/10 hover:text-white"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          )}
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {NAV_ITEMS.map(({ label, href, Icon }) => {
            const active = pathname === href
            return (
              <Link
                key={href}
                href={href}
                title={collapsed ? label : undefined}
                className={cn(
                  'flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] font-medium transition-colors',
                  collapsed && 'justify-center px-0',
                  active ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-white/10 hover:text-white'
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {!collapsed && <span>{label}</span>}
              </Link>
            )
          })}
        </nav>

        {collapsed ? (
          <div className="flex justify-center border-t border-white/10 py-3">
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              aria-label="Expand sidebar"
              className="cursor-pointer rounded p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
            >
              <PanelLeftOpen className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="m-3 rounded-lg border border-white/10 bg-white/5 p-3.5 text-xs">
            <div className="flex items-center gap-1.5 font-semibold text-white">
              <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
              Upgrade to Ashlar Prime Pro
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
              10 layouts · 10 full interactive apps (CRM, eCommerce, Kanban, RBAC, Invoices) · RTL &amp; Theme Studio.
            </p>
            <div className="mt-2.5 flex flex-col gap-1.5">
              <a
                href="https://ashlarprime.ohgotit.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 rounded-md bg-indigo-600 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-indigo-500"
              >
                Live 10-Layout Demo <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href="https://ohgotit.com/product/ashlar-prime"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 rounded-md border border-white/15 px-2.5 py-1.5 text-[11px] font-semibold text-slate-200 hover:bg-white/10"
              >
                Get Pro on OhGotIt! ($129)
              </a>
            </div>
          </div>
        )}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[var(--ap-border)] bg-[var(--ap-surface)] px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="rounded p-1.5 text-[var(--ap-text)] hover:bg-[var(--ap-surface-muted)] lg:hidden"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>
            <span className="text-xs font-semibold text-[var(--ap-text)]">
              Ashlar Prime Lite
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleDark}
              aria-label="Toggle color mode"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[var(--ap-border)] text-[var(--ap-text-secondary)] hover:bg-[var(--ap-surface-muted)]"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a
              href="https://ohgotit.com/product/ashlar-prime"
              target="_blank"
              rel="noopener noreferrer"
              className="ap-btn-primary inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-xs font-semibold"
            >
              Get Pro Suite <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6">{children}</main>

        <footer className="border-t border-[var(--ap-border-subtle)] px-6 py-4 text-xs text-[var(--ap-text-muted)] flex flex-wrap justify-between gap-2">
          <span>Ashlar Prime Lite (MIT) · Built by Ashlar Studio</span>
          <a
            href="https://ohgotit.com/tools/tailwind-theme-builder"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--ap-primary)]"
          >
            Free Tailwind v4 Theme Builder &rarr;
          </a>
        </footer>
      </div>
    </div>
  )
}
