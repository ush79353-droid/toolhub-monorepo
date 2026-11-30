'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowUpDown, Loader2, ThumbsDown, ThumbsUp } from 'lucide-react';
import { AdminPageHeader } from '@/components/admin/layout/AdminPageHeader';
import {
  DataTable,
  DataTableHeader,
  DataTableBody,
  DataTableRow,
  DataTableCell,
  DataTableHeadCell,
} from '@/components/admin/tables/DataTable';
import { TablePagination } from '@/components/admin/tables/TablePagination';
import { EmptyState } from '@/components/admin/shared/EmptyState';
import { StatCard } from '@/components/admin/dashboard/StatCard';
import { Input } from '@/components/ui/input';
import {
  listToolFeedbackAction,
  type ToolFeedbackSummary,
} from '@/server/feedback/actions';

const PAGE_SIZE = 20;

type SortField = 'updatedAt' | 'yesCount' | 'noCount' | 'name' | 'total';

export default function AdminToolFeedbackPage() {
  const [items, setItems] = React.useState<ToolFeedbackSummary[]>([]);
  const [page, setPage] = React.useState(1);
  const [total, setTotal] = React.useState(0);
  const [totalPages, setTotalPages] = React.useState(1);
  const [searchInput, setSearchInput] = React.useState('');
  const [search, setSearch] = React.useState('');
  const [sort, setSort] = React.useState<SortField>('updatedAt');
  const [order, setOrder] = React.useState<'asc' | 'desc'>('desc');
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [totals, setTotals] = React.useState({
    yesCount: 0,
    noCount: 0,
    toolsWithVotes: 0,
  });

  React.useEffect(() => {
    const timer = window.setTimeout(() => {
      setPage(1);
      setSearch(searchInput.trim());
    }, 300);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  const load = React.useCallback(async () => {
    setLoading(true);
    const result = await listToolFeedbackAction({
      page,
      limit: PAGE_SIZE,
      search,
      sort,
      order,
    });
    if (!result.success || !result.data) {
      setError(result.error || 'Failed to load feedback.');
      setItems([]);
      setTotals({ yesCount: 0, noCount: 0, toolsWithVotes: 0 });
    } else {
      setError(null);
      setItems(result.data.items);
      setTotal(result.data.total);
      setTotalPages(result.data.totalPages);
      setTotals(result.data.totals);
    }
    setLoading(false);
  }, [page, search, sort, order]);

  React.useEffect(() => {
    void load();
  }, [load]);

  const toggleSort = (field: SortField) => {
    if (sort === field) setOrder(order === 'asc' ? 'desc' : 'asc');
    else {
      setSort(field);
      setOrder(field === 'name' ? 'asc' : 'desc');
    }
    setPage(1);
  };

  const overall =
    totals.yesCount + totals.noCount > 0
      ? Math.round((totals.yesCount / (totals.yesCount + totals.noCount)) * 1000) / 10
      : null;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Tool feedback"
        description="Per-tool Yes/No answers from “Did we solve your problem today?” on calculator pages."
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          title="Tools with votes"
          value={String(totals.toolsWithVotes)}
          subtext="At least one Yes or No"
          icon={ThumbsUp}
        />
        <StatCard
          title="Yes"
          value={String(totals.yesCount)}
          subtext="Solved votes"
          icon={ThumbsUp}
        />
        <StatCard
          title="No"
          value={String(totals.noCount)}
          subtext="Not solved votes"
          icon={ThumbsDown}
        />
        <StatCard
          title="Yes rate"
          value={overall == null ? '—' : `${overall}%`}
          subtext="Across all tools"
          icon={ThumbsUp}
        />
      </div>

      {error ? <p className="text-sm text-rose-600">{error}</p> : null}

      <div className="max-w-sm">
        <Input
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search by tool name or slug"
          className="h-9 text-sm"
        />
      </div>

      {loading ? (
        <div className="flex items-center justify-center gap-2 rounded-xl border border-border bg-white py-16 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin text-primary" />
          Loading feedback
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          title="No feedback yet"
          description={
            search
              ? 'Try a different search.'
              : 'Votes appear here after visitors tap Yes or No on a tool page.'
          }
          actionLabel={search ? 'Clear search' : undefined}
          onAction={search ? () => { setSearchInput(''); setSearch(''); setPage(1); } : undefined}
        />
      ) : (
        <div className="space-y-2">
          <DataTable>
            <DataTableHeader>
              <tr>
                <DataTableHeadCell>
                  <button
                    type="button"
                    onClick={() => toggleSort('name')}
                    className="inline-flex items-center gap-1 hover:text-accent"
                  >
                    Tool
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </DataTableHeadCell>
                <DataTableHeadCell>
                  <button
                    type="button"
                    onClick={() => toggleSort('yesCount')}
                    className="inline-flex items-center gap-1 hover:text-accent"
                  >
                    Yes
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </DataTableHeadCell>
                <DataTableHeadCell>
                  <button
                    type="button"
                    onClick={() => toggleSort('noCount')}
                    className="inline-flex items-center gap-1 hover:text-accent"
                  >
                    No
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </DataTableHeadCell>
                <DataTableHeadCell>
                  <button
                    type="button"
                    onClick={() => toggleSort('total')}
                    className="inline-flex items-center gap-1 hover:text-accent"
                  >
                    Total
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </DataTableHeadCell>
                <DataTableHeadCell>Yes %</DataTableHeadCell>
                <DataTableHeadCell>
                  <button
                    type="button"
                    onClick={() => toggleSort('updatedAt')}
                    className="inline-flex items-center gap-1 hover:text-accent"
                  >
                    Updated
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </DataTableHeadCell>
                <DataTableHeadCell className="text-right">Open</DataTableHeadCell>
              </tr>
            </DataTableHeader>
            <DataTableBody>
              {items.map((row) => (
                <DataTableRow key={row.toolId}>
                  <DataTableCell>
                    <div className="font-semibold text-accent">{row.name}</div>
                    <div className="font-mono text-[10px] text-muted-foreground">
                      /tools/{row.slug}
                    </div>
                  </DataTableCell>
                  <DataTableCell className="tabular-nums text-emerald-700">
                    {row.yesCount}
                  </DataTableCell>
                  <DataTableCell className="tabular-nums text-rose-700">{row.noCount}</DataTableCell>
                  <DataTableCell className="tabular-nums">{row.total}</DataTableCell>
                  <DataTableCell className="tabular-nums">
                    {row.yesPercent == null ? '—' : `${row.yesPercent}%`}
                  </DataTableCell>
                  <DataTableCell className="whitespace-nowrap text-[11px] text-muted-foreground">
                    {new Date(row.updatedAt).toLocaleString(undefined, {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </DataTableCell>
                  <DataTableCell className="text-right">
                    <Link
                      href={`/admin/tools/${row.toolId}/edit`}
                      className="text-xs font-semibold text-primary hover:underline"
                    >
                      Edit
                    </Link>
                  </DataTableCell>
                </DataTableRow>
              ))}
            </DataTableBody>
          </DataTable>
          <TablePagination
            currentPage={page}
            totalPages={totalPages}
            totalRecords={total}
            pageSize={PAGE_SIZE}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
}
