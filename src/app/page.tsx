'use client'

import React, { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { LiteShell } from '@/components/lite-shell'
import {
  AreaChart,
  Avatar,
  Badge,
  Card,
  CardBody,
  CardHeader,
  DataTable,
  type DataTableColumn,
  DonutChart,
  PageHeader,
  Sparkline,
  useToast,
} from '@/components/ui'
import { formatCurrency } from '@/lib/utils'

interface TxRow {
  id: string
  customer: string
  company: string
  plan: string
  amount: number
  status: 'Paid' | 'Pending'
  date: string
}

const ROWS: TxRow[] = [
  { id: 'TX-901', customer: 'Hannah Lindqvist', company: 'Nordic Cloud', plan: 'Enterprise', amount: 14400, status: 'Paid', date: 'Dec 01, 2026' },
  { id: 'TX-900', customer: 'David Morales', company: 'Vanguard Ops', plan: 'Scale', amount: 4800, status: 'Paid', date: 'Nov 30, 2026' },
  { id: 'TX-899', customer: 'Priya Nair', company: 'Helios Labs', plan: 'Enterprise', amount: 24000, status: 'Pending', date: 'Nov 29, 2026' },
  { id: 'TX-898', customer: 'Liam O’Connor', company: 'Harbor Fintech', plan: 'Growth', amount: 1900, status: 'Paid', date: 'Nov 28, 2026' },
]

export default function LiteDashboardPage() {
  const { toast } = useToast()
  const [range, setRange] = useState<'30d' | '1y'>('30d')

  const columns: DataTableColumn<TxRow>[] = [
    { key: 'id', header: 'ID', sortable: true, render: (r) => <span className="font-mono text-xs font-semibold text-[var(--ap-primary)]">{r.id}</span> },
    {
      key: 'customer',
      header: 'Customer',
      sortable: true,
      render: (r) => (
        <div className="flex items-center gap-2.5">
          <Avatar name={r.customer} size="sm" />
          <div>
            <p className="text-xs font-semibold">{r.customer}</p>
            <p className="text-[11px] text-[var(--ap-text-muted)]">{r.company}</p>
          </div>
        </div>
      ),
    },
    { key: 'plan', header: 'Plan', render: (r) => <Badge tone="primary">{r.plan}</Badge> },
    { key: 'amount', header: 'Amount', sortable: true, align: 'end', sortValue: (r) => r.amount, render: (r) => <span className="font-mono text-xs font-semibold">{formatCurrency(r.amount)}</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge dot tone={r.status === 'Paid' ? 'success' : 'warning'}>{r.status}</Badge> },
  ]

  return (
    <LiteShell>
      <div className="space-y-6">
        <PageHeader
          title="Executive Overview"
          description="MIT-licensed Next.js 15 & Tailwind CSS v4 starter dashboard by Ashlar Studio."
          badge={<Badge tone="primary">Lite Edition</Badge>}
          actions={
            <div className="inline-flex rounded-md border border-[var(--ap-border)] bg-[var(--ap-surface)] p-0.5">
              {(['30d', '1y'] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setRange(k)}
                  className={`cursor-pointer rounded px-2.5 py-1 text-xs font-semibold uppercase ${
                    range === k ? 'bg-[var(--ap-primary)] text-white' : 'text-[var(--ap-text-muted)]'
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>
          }
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: 'Net Revenue', value: range === '30d' ? '$542,800' : '$5.79M', delta: '+19.4%', pts: [40, 48, 52, 61, 70, 79] },
            { label: 'Active MRR', value: '$482,900', delta: '+11.8%', pts: [62, 65, 68, 71, 75, 78] },
            { label: 'Workspaces', value: '1,428', delta: '+9.2%', pts: [20, 26, 30, 35, 42, 48] },
            { label: 'Conversion', value: '19.1%', delta: '+3.4%', pts: [14, 15, 16, 17, 18, 19] },
          ].map((kpi) => (
            <Card key={kpi.label} padded className="flex flex-col justify-between gap-3">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-[var(--ap-text-muted)]">{kpi.label}</p>
                  <p className="mt-1 text-2xl font-bold">{kpi.value}</p>
                </div>
                <Sparkline values={kpi.pts} />
              </div>
              <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <ArrowUpRight className="h-3.5 w-3.5" /> {kpi.delta}
              </span>
            </Card>
          ))}
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader title="Revenue vs. Forecast" description="Interactive SVG area chart with hover inspection" />
            <CardBody>
              <AreaChart
                data={
                  range === '30d'
                    ? [
                        { label: 'Wk 1', primary: 112000, secondary: 104000 },
                        { label: 'Wk 2', primary: 129500, secondary: 118000 },
                        { label: 'Wk 3', primary: 144200, secondary: 132000 },
                        { label: 'Wk 4', primary: 157100, secondary: 145000 },
                      ]
                    : [
                        { label: 'Q1', primary: 1025000, secondary: 965000 },
                        { label: 'Q2', primary: 1251000, secondary: 1185000 },
                        { label: 'Q3', primary: 1466000, secondary: 1387000 },
                        { label: 'Q4', primary: 1694000, secondary: 1605000 },
                      ]
                }
              />
            </CardBody>
          </Card>
          <Card>
            <CardHeader title="Revenue by Tier" />
            <CardBody>
              <DonutChart
                centerLabel="Annualized"
                centerValue="$5.79M"
                segments={[
                  { label: 'Enterprise', value: 48, color: '#4f46e5' },
                  { label: 'Scale', value: 27, color: '#10b981' },
                  { label: 'Growth', value: 16, color: '#0ea5e9' },
                  { label: 'Starter', value: 9, color: '#f59e0b' },
                ]}
              />
            </CardBody>
          </Card>
        </div>

        <DataTable
          data={ROWS}
          columns={columns}
          selectable
          exportFileName="ashlar-prime-lite-transactions.csv"
          onRowClick={(r) => toast({ title: `${r.id} · ${r.company}`, description: formatCurrency(r.amount), tone: 'info' })}
        />
      </div>
    </LiteShell>
  )
}
