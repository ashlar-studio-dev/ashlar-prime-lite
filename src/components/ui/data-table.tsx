'use client'

import React, { useMemo, useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, Download, Search } from 'lucide-react'
import { cn, downloadCsv } from '@/lib/utils'
import { Button, Input } from './primitives'

export interface DataTableColumn<T> {
  key: string
  header: string
  sortable?: boolean
  sortValue?: (row: T) => string | number
  csvValue?: (row: T) => string | number
  align?: 'start' | 'center' | 'end'
  className?: string
  render: (row: T) => React.ReactNode
}

export interface DataTableProps<T extends { id: string }> {
  data: T[]
  columns: DataTableColumn<T>[]
  searchPlaceholder?: string
  searchFilter?: (row: T, query: string) => boolean
  selectable?: boolean
  selectedIds?: string[]
  onSelectionChange?: (ids: string[]) => void
  pageSize?: number
  toolbarExtra?: React.ReactNode
  bulkActions?: React.ReactNode
  exportFileName?: string
  onRowClick?: (row: T) => void
  emptyText?: string
}

export function DataTable<T extends { id: string }>({
  data,
  columns,
  searchPlaceholder = 'Search records...',
  searchFilter,
  selectable = false,
  selectedIds,
  onSelectionChange,
  pageSize = 8,
  toolbarExtra,
  bulkActions,
  exportFileName,
  onRowClick,
  emptyText = 'No matching records found.',
}: DataTableProps<T>) {
  const [query, setQuery] = useState('')
  const [sortKey, setSortKey] = useState<string | null>(null)
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')
  const [page, setPage] = useState(1)
  const [internalSelected, setInternalSelected] = useState<string[]>([])

  const selected = selectedIds ?? internalSelected
  const setSelected = onSelectionChange ?? setInternalSelected

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return data
    return data.filter((row) => {
      if (searchFilter) return searchFilter(row, q)
      return JSON.stringify(row).toLowerCase().includes(q)
    })
  }, [data, query, searchFilter])

  const sorted = useMemo(() => {
    if (!sortKey) return filtered
    const col = columns.find((c) => c.key === sortKey)
    if (!col) return filtered
    return [...filtered].sort((a, b) => {
      const av = col.sortValue ? col.sortValue(a) : String((a as Record<string, unknown>)[sortKey] ?? '')
      const bv = col.sortValue ? col.sortValue(b) : String((b as Record<string, unknown>)[sortKey] ?? '')
      if (typeof av === 'number' && typeof bv === 'number') {
        return sortDir === 'asc' ? av - bv : bv - av
      }
      return sortDir === 'asc'
        ? String(av).localeCompare(String(bv))
        : String(bv).localeCompare(String(av))
    })
  }, [filtered, sortKey, sortDir, columns])

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const paginated = useMemo(() => {
    const start = (safePage - 1) * pageSize
    return sorted.slice(start, start + pageSize)
  }, [sorted, safePage, pageSize])

  const toggleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  const allOnPageSelected =
    paginated.length > 0 && paginated.every((r) => selected.includes(r.id))

  const toggleAllOnPage = () => {
    if (allOnPageSelected) {
      setSelected(selected.filter((id) => !paginated.some((r) => r.id === id)))
    } else {
      const merged = new Set([...selected, ...paginated.map((r) => r.id)])
      setSelected(Array.from(merged))
    }
  }

  const toggleRow = (id: string) => {
    setSelected(
      selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id]
    )
  }

  const handleExport = () => {
    if (!exportFileName) return
    const headers = columns.map((c) => c.header)
    const rows = sorted.map((row) =>
      columns.map((c) =>
        c.csvValue ? c.csvValue(row) : String((row as Record<string, unknown>)[c.key] ?? '')
      )
    )
    downloadCsv(exportFileName, headers, rows)
  }

  return (
    <div className="ap-surface overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--ap-border-subtle)] px-4 py-3">
        <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-[220px]">
          <div className="w-full max-w-xs">
            <Input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setPage(1)
              }}
              placeholder={searchPlaceholder}
              icon={<Search className="h-3.5 w-3.5" />}
            />
          </div>
          {toolbarExtra}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {selected.length > 0 && bulkActions && (
            <div className="flex items-center gap-2 rounded-[var(--ap-radius-sm)] bg-[var(--ap-primary-soft)] px-2.5 py-1 text-xs font-medium text-[var(--ap-primary)]">
              <span>{selected.length} selected</span>
              {bulkActions}
            </div>
          )}
          {exportFileName && (
            <Button variant="outline" size="sm" onClick={handleExport}>
              <Download className="h-3.5 w-3.5" />
              Export CSV
            </Button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-[var(--ap-border)] bg-[var(--ap-surface-muted)]/80 text-[11px] font-semibold uppercase tracking-wider text-[var(--ap-text-muted)]">
              {selectable && (
                <th className="w-10 px-4 py-3 text-start">
                  <input
                    type="checkbox"
                    checked={allOnPageSelected}
                    onChange={toggleAllOnPage}
                    aria-label="Select all rows on page"
                    className="h-4 w-4 rounded border-[var(--ap-border)] accent-[var(--ap-primary)]"
                  />
                </th>
              )}
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    'whitespace-nowrap px-4 py-3',
                    col.align === 'end'
                      ? 'text-end'
                      : col.align === 'center'
                      ? 'text-center'
                      : 'text-start',
                    col.className
                  )}
                >
                  {col.sortable ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(col.key)}
                      className="inline-flex cursor-pointer items-center gap-1 hover:text-[var(--ap-text)]"
                    >
                      <span>{col.header}</span>
                      {sortKey === col.key ? (
                        sortDir === 'asc' ? (
                          <ArrowUp className="h-3 w-3 text-[var(--ap-primary)]" />
                        ) : (
                          <ArrowDown className="h-3 w-3 text-[var(--ap-primary)]" />
                        )
                      ) : (
                        <ArrowUpDown className="h-3 w-3 opacity-50" />
                      )}
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--ap-border-subtle)]">
            {paginated.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (selectable ? 1 : 0)}
                  className="px-4 py-10 text-center text-sm text-[var(--ap-text-muted)]"
                >
                  {emptyText}
                </td>
              </tr>
            ) : (
              paginated.map((row) => {
                const isSelected = selected.includes(row.id)
                return (
                  <tr
                    key={row.id}
                    onClick={() => onRowClick?.(row)}
                    className={cn(
                      'transition-colors hover:bg-[var(--ap-surface-muted)]/70',
                      isSelected && 'bg-[var(--ap-primary-soft)]/40',
                      onRowClick && 'cursor-pointer'
                    )}
                  >
                    {selectable && (
                      <td
                        className="px-4 py-3"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleRow(row.id)}
                          aria-label={`Select row ${row.id}`}
                          className="h-4 w-4 rounded border-[var(--ap-border)] accent-[var(--ap-primary)]"
                        />
                      </td>
                    )}
                    {columns.map((col) => (
                      <td
                        key={col.key}
                        className={cn(
                          'px-4 py-3 align-middle text-[var(--ap-text)]',
                          col.align === 'end'
                            ? 'text-end'
                            : col.align === 'center'
                            ? 'text-center'
                            : 'text-start',
                          col.className
                        )}
                      >
                        {col.render(row)}
                      </td>
                    ))}
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--ap-border-subtle)] px-4 py-3 text-xs text-[var(--ap-text-muted)]">
        <span>
          Showing{' '}
          <strong className="font-semibold text-[var(--ap-text)]">
            {sorted.length === 0 ? 0 : (safePage - 1) * pageSize + 1}
          </strong>
          –
          <strong className="font-semibold text-[var(--ap-text)]">
            {Math.min(safePage * pageSize, sorted.length)}
          </strong>{' '}
          of <strong className="font-semibold text-[var(--ap-text)]">{sorted.length}</strong>{' '}
          entries
        </span>
        <div className="flex items-center gap-1.5">
          <Button
            variant="outline"
            size="xs"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Prev
          </Button>
          <span className="px-2 font-medium text-[var(--ap-text)]">
            {safePage} / {totalPages}
          </span>
          <Button
            variant="outline"
            size="xs"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
