'use client'

import React, { useState } from 'react'
import { cn } from '@/lib/utils'

/* ---------------- INTERACTIVE AREA CHART ---------------- */
export interface AreaSeriesPoint {
  label: string
  primary: number
  secondary?: number
}

export function AreaChart({
  data,
  height = 240,
  primaryLabel = 'Revenue',
  secondaryLabel = 'Forecast',
  valuePrefix = '$',
  valueSuffix = '',
}: {
  data: AreaSeriesPoint[]
  height?: number
  primaryLabel?: string
  secondaryLabel?: string
  valuePrefix?: string
  valueSuffix?: string
}) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null)
  const width = 640
  const padX = 36
  const padTop = 18
  const padBottom = 30
  const chartW = width - padX * 2
  const chartH = height - padTop - padBottom

  const maxVal = Math.max(
    ...data.flatMap((d) => [d.primary, d.secondary ?? 0]),
    10
  )
  const niceMax = Math.ceil(maxVal / 10) * 10

  const xFor = (i: number) =>
    padX + (data.length <= 1 ? chartW / 2 : (i / (data.length - 1)) * chartW)
  const yFor = (val: number) => padTop + chartH - (val / niceMax) * chartH

  const buildPath = (vals: number[]) =>
    vals
      .map((v, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i).toFixed(1)} ${yFor(v).toFixed(1)}`)
      .join(' ')

  const primaryPath = buildPath(data.map((d) => d.primary))
  const primaryArea = `${primaryPath} L ${xFor(data.length - 1).toFixed(1)} ${(padTop + chartH).toFixed(1)} L ${xFor(0).toFixed(1)} ${(padTop + chartH).toFixed(1)} Z`

  const hasSecondary = data.some((d) => d.secondary !== undefined)
  const secondaryPath = hasSecondary
    ? buildPath(data.map((d) => d.secondary ?? 0))
    : ''

  const activePoint = hoverIdx !== null ? data[hoverIdx] : null

  return (
    <div className="relative w-full select-none">
      {/* Legend & Active Readout */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-medium text-[var(--ap-text)]">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--ap-primary)]" />
            {primaryLabel}
          </span>
          {hasSecondary && (
            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--ap-text-muted)]">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              {secondaryLabel}
            </span>
          )}
        </div>
        {activePoint ? (
          <div className="flex items-center gap-3 rounded-full bg-[var(--ap-surface-muted)] px-3 py-1 text-[11px] font-semibold">
            <span className="text-[var(--ap-text-muted)]">{activePoint.label}</span>
            <span className="text-[var(--ap-primary)]">
              {valuePrefix}
              {activePoint.primary.toLocaleString()}
              {valueSuffix}
            </span>
            {activePoint.secondary !== undefined && (
              <span className="text-emerald-600 dark:text-emerald-400">
                {valuePrefix}
                {activePoint.secondary.toLocaleString()}
                {valueSuffix}
              </span>
            )}
          </div>
        ) : (
          <span className="text-[11px] text-[var(--ap-text-muted)]">Hover chart to inspect</span>
        )}
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full overflow-visible"
        role="img"
        aria-label={`${primaryLabel} trend chart`}
        onMouseLeave={() => setHoverIdx(null)}
      >
        <defs>
          <linearGradient id="ap-area-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--ap-primary)" stopOpacity="0.26" />
            <stop offset="100%" stopColor="var(--ap-primary)" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Horizontal gridlines */}
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const y = padTop + chartH * (1 - t)
          const labelVal = Math.round(niceMax * t)
          return (
            <g key={t}>
              <line
                x1={padX}
                x2={width - padX}
                y1={y}
                y2={y}
                stroke="currentColor"
                className="text-slate-200 dark:text-slate-800"
                strokeDasharray={t === 0 ? undefined : '3 4'}
              />
              <text
                x={padX - 8}
                y={y + 3}
                textAnchor="end"
                className="fill-[var(--ap-text-muted)] text-[10px]"
              >
                {labelVal >= 1000 ? `${(labelVal / 1000).toFixed(0)}k` : labelVal}
              </text>
            </g>
          )
        })}

        {/* Area fill */}
        <path d={primaryArea} fill="url(#ap-area-grad)" />

        {/* Secondary line */}
        {hasSecondary && (
          <path
            d={secondaryPath}
            fill="none"
            stroke="#10b981"
            strokeWidth="2"
            strokeDasharray="5 4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Primary line */}
        <path
          d={primaryPath}
          fill="none"
          stroke="var(--ap-primary)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Hover guide + data points */}
        {data.map((d, i) => {
          const cx = xFor(i)
          const cy = yFor(d.primary)
          const isHovered = hoverIdx === i
          const stepW = chartW / Math.max(data.length - 1, 1)
          return (
            <g key={d.label}>
              {isHovered && (
                <line
                  x1={cx}
                  x2={cx}
                  y1={padTop}
                  y2={padTop + chartH}
                  stroke="var(--ap-primary)"
                  strokeOpacity="0.35"
                  strokeDasharray="3 3"
                />
              )}
              <circle
                cx={cx}
                cy={cy}
                r={isHovered ? 5 : 3}
                fill="var(--ap-surface)"
                stroke="var(--ap-primary)"
                strokeWidth={isHovered ? 2.5 : 2}
              />
              {d.secondary !== undefined && isHovered && (
                <circle
                  cx={cx}
                  cy={yFor(d.secondary)}
                  r={4.5}
                  fill="var(--ap-surface)"
                  stroke="#10b981"
                  strokeWidth={2}
                />
              )}
              <text
                x={cx}
                y={height - 8}
                textAnchor="middle"
                className="fill-[var(--ap-text-muted)] text-[10px]"
              >
                {d.label}
              </text>
              <rect
                x={cx - stepW / 2}
                y={padTop}
                width={stepW}
                height={chartH}
                fill="transparent"
                className="cursor-crosshair"
                onMouseEnter={() => setHoverIdx(i)}
              />
            </g>
          )
        })}
      </svg>
    </div>
  )
}

/* ---------------- INTERACTIVE BAR CHART ---------------- */
export interface BarChartPoint {
  label: string
  value: number
  secondary?: number
}

export function BarChart({
  data,
  height = 220,
  valuePrefix = '',
  valueSuffix = '',
}: {
  data: BarChartPoint[]
  height?: number
  valuePrefix?: string
  valueSuffix?: string
}) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null)
  const maxVal = Math.max(...data.flatMap((d) => [d.value, d.secondary ?? 0]), 1)

  return (
    <div className="w-full select-none">
      <div className="flex items-end justify-between gap-2" style={{ height }}>
        {data.map((d, idx) => {
          const pct = Math.max(4, (d.value / maxVal) * 100)
          const secPct = d.secondary !== undefined ? Math.max(4, (d.secondary / maxVal) * 100) : null
          const active = hoverIdx === idx
          return (
            <div
              key={d.label}
              onMouseEnter={() => setHoverIdx(idx)}
              onMouseLeave={() => setHoverIdx(null)}
              className="group relative flex h-full flex-1 flex-col items-center justify-end gap-1.5"
            >
              {active && (
                <div className="pointer-events-none absolute -top-8 z-10 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-[10px] font-semibold text-white shadow-md dark:bg-slate-100 dark:text-slate-900">
                  {d.label}: {valuePrefix}
                  {d.value.toLocaleString()}
                  {valueSuffix}
                </div>
              )}
              <div className="flex h-full w-full items-end justify-center gap-1 pt-4">
                <div
                  className={cn(
                    'w-full max-w-[26px] rounded-t-md bg-[var(--ap-primary)] transition-all duration-200',
                    active ? 'opacity-100' : 'opacity-85'
                  )}
                  style={{ height: `${pct}%` }}
                />
                {secPct !== null && (
                  <div
                    className="w-full max-w-[18px] rounded-t-md bg-slate-300 transition-all duration-200 dark:bg-slate-700"
                    style={{ height: `${secPct}%` }}
                  />
                )}
              </div>
              <span className="text-[10px] font-medium text-[var(--ap-text-muted)]">{d.label}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ---------------- DONUT CHART ---------------- */
export interface DonutSegment {
  label: string
  value: number
  color: string
}

export function DonutChart({
  segments,
  centerLabel,
  centerValue,
  size = 176,
}: {
  segments: DonutSegment[]
  centerLabel?: string
  centerValue?: string
  size?: number
}) {
  const [hovered, setHovered] = useState<number | null>(null)
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1
  const radius = 64
  const circumference = 2 * Math.PI * radius
  let cumulative = 0

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="18"
            className="text-slate-100 dark:text-slate-800"
          />
          {segments.map((seg, idx) => {
            const frac = seg.value / total
            const dash = frac * circumference
            const offset = -cumulative * circumference
            cumulative += frac
            const isHover = hovered === idx
            return (
              <circle
                key={seg.label}
                cx="80"
                cy="80"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={isHover ? 22 : 18}
                strokeDasharray={`${dash} ${circumference - dash}`}
                strokeDashoffset={offset}
                className="cursor-pointer transition-all duration-200"
                onMouseEnter={() => setHovered(idx)}
                onMouseLeave={() => setHovered(null)}
              />
            )
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-lg font-bold text-[var(--ap-text)]">
            {hovered !== null
              ? `${Math.round((segments[hovered].value / total) * 100)}%`
              : centerValue ?? total.toLocaleString()}
          </span>
          <span className="text-[11px] font-medium text-[var(--ap-text-muted)]">
            {hovered !== null ? segments[hovered].label : centerLabel ?? 'Total'}
          </span>
        </div>
      </div>

      <div className="flex-1 space-y-2.5 w-full">
        {segments.map((seg, idx) => {
          const pct = Math.round((seg.value / total) * 100)
          return (
            <div
              key={seg.label}
              onMouseEnter={() => setHovered(idx)}
              onMouseLeave={() => setHovered(null)}
              className={cn(
                'flex items-center justify-between gap-3 rounded-md px-2 py-1 text-xs transition-colors',
                hovered === idx && 'bg-[var(--ap-surface-muted)]'
              )}
            >
              <span className="flex items-center gap-2 font-medium text-[var(--ap-text)]">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: seg.color }}
                />
                {seg.label}
              </span>
              <span className="font-semibold text-[var(--ap-text-secondary)]">
                {pct}%
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ---------------- SPARKLINE ---------------- */
export function Sparkline({
  values,
  color = 'var(--ap-primary)',
  width = 88,
  height = 28,
}: {
  values: number[]
  color?: string
  width?: number
  height?: number
}) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const range = max - min || 1
  const pts = values
    .map((v, i) => {
      const x = (i / Math.max(values.length - 1, 1)) * width
      const y = height - ((v - min) / range) * (height - 4) - 2
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={pts}
      />
    </svg>
  )
}
