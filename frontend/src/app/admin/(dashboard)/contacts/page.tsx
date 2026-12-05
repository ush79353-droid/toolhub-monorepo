'use client';

import * as React from 'react';
import { Loader2, Mail } from 'lucide-react';
import { AdminPageHeader } from '@/components/admin/layout/AdminPageHeader';
import { StatCard } from '@/components/admin/dashboard/StatCard';
import { EmptyState } from '@/components/admin/shared/EmptyState';
import {
  DataTable,
  DataTableBody,
  DataTableCell,
  DataTableHeadCell,
  DataTableHeader,
  DataTableRow,
} from '@/components/admin/tables/DataTable';
import { TablePagination } from '@/components/admin/tables/TablePagination';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  listContactMessagesAction,
  setContactStatusAction,
  type ContactMessageItem,
  type ContactStatus,
} from '@/server/contact/actions';

const PAGE_SIZE = 20;

function formatWhen(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export default function AdminContactsPage() {
  const [items, setItems] = React.useState<ContactMessageItem[]>([]);
  const [page, setPage] = React.useState(1);
  const [total, setTotal] = React.useState(0);
  const [totalPages, setTotalPages] = React.useState(1);
  const [unread, setUnread] = React.useState(0);
  const [searchInput, setSearchInput] = React.useState('');
  const [search, setSearch] = React.useState('');
  const [status, setStatus] = React.useState<ContactStatus | 'all'>('all');
  const [openId, setOpenId] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [busyId, setBusyId] = React.useState<string | null>(null);

  React.useEffect(() => {
    const timer = window.setTimeout(() => {
      setPage(1);
      setSearch(searchInput.trim());
    }, 300);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  const load = React.useCallback(async () => {
    setLoading(true);
    const result = await listContactMessagesAction({ page, limit: PAGE_SIZE, search, status });
    if (!result.success || !result.data) {
      setError(result.error || 'Failed to load contact messages.');
      setItems([]);
    } else {
      setError(null);
      setItems(result.data.items);
      setTotal(result.data.total);
      setTotalPages(result.data.totalPages);
      setUnread(result.data.unread);
    }
    setLoading(false);
  }, [page, search, status]);

  React.useEffect(() => {
    void load();
  }, [load]);

  async function mark(item: ContactMessageItem, next: ContactStatus) {
    setBusyId(item.id);
    const result = await setContactStatusAction(item.id, next);
    setBusyId(null);
    if (!result.success) {
      setError(result.error || 'Could not update this message.');
      return;
    }
    setItems((current) =>
      current.map((row) => (row.id === item.id ? { ...row, status: next } : row))
    );
    setUnread((count) => {
      if (item.status === next) return count;
      if (next === 'read') return Math.max(0, count - 1);
      return count + 1;
    });
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Contact messages"
        description="Messages saved from the public contact form, newest first."
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        <StatCard title="In this view" value={String(total)} subtext="Matching the current filter" icon={Mail} />
        <StatCard title="Unread" value={String(unread)} subtext="Marked new" icon={Mail} />
        <StatCard
          title="Thank-you mail"
          value={items.filter((item) => item.emailSent).length ? 'Sent' : '—'}
          subtext="Shown per message below"
          icon={Mail}
        />
      </div>

      {error ? <p className="text-sm text-rose-600">{error}</p> : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Input
          value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
          placeholder="Search name, email, or message"
          className="h-9 max-w-sm text-sm"
        />
        <div className="flex gap-2">
          {(['all', 'new', 'read'] as const).map((value) => (
            <Button
              key={value}
              type="button"
              size="sm"
              variant={status === value ? 'default' : 'outline'}
              onClick={() => {
                setStatus(value);
                setPage(1);
              }}
            >
              {value === 'all' ? 'All' : value === 'new' ? 'New' : 'Read'}
            </Button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center gap-2 rounded-xl border border-border bg-white py-16 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin text-primary" />
          Loading messages
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          title="No contact messages"
          description={search || status !== 'all' ? 'Try a different search or filter.' : 'New messages from the contact form appear here.'}
          actionLabel={search || status !== 'all' ? 'Clear filters' : undefined}
          onAction={
            search || status !== 'all'
              ? () => {
                  setSearchInput('');
                  setSearch('');
                  setStatus('all');
                  setPage(1);
                }
              : undefined
          }
        />
      ) : (
        <div className="space-y-2">
          <DataTable>
            <DataTableHeader>
              <tr>
                <DataTableHeadCell>From</DataTableHeadCell>
                <DataTableHeadCell>Subject</DataTableHeadCell>
                <DataTableHeadCell>Received</DataTableHeadCell>
                <DataTableHeadCell>Status</DataTableHeadCell>
                <DataTableHeadCell>Mail</DataTableHeadCell>
              </tr>
            </DataTableHeader>
            <DataTableBody>
              {items.map((item) => {
                const open = openId === item.id;
                return (
                  <React.Fragment key={item.id}>
                    <DataTableRow>
                      <DataTableCell>
                        <button
                          type="button"
                          className="text-left"
                          onClick={() => setOpenId(open ? null : item.id)}
                        >
                          <span className="block font-semibold text-accent">{item.name}</span>
                          <span className="text-muted-foreground">{item.email}</span>
                        </button>
                      </DataTableCell>
                      <DataTableCell>{item.subjectLabel}</DataTableCell>
                      <DataTableCell>{formatWhen(item.createdAt)}</DataTableCell>
                      <DataTableCell>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                            item.status === 'new' ? 'bg-amber-100 text-amber-800' : 'bg-muted text-muted-foreground'
                          }`}
                        >
                          {item.status === 'new' ? 'New' : 'Read'}
                        </span>
                      </DataTableCell>
                      <DataTableCell>{item.emailSent ? 'Sent' : 'Not sent'}</DataTableCell>
                    </DataTableRow>
                    {open ? (
                      <DataTableRow>
                        <DataTableCell className="whitespace-pre-wrap bg-muted/30" colSpan={5}>
                          <p className="max-w-3xl text-sm leading-relaxed text-accent">{item.message}</p>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            className="mt-3"
                            disabled={busyId === item.id}
                            onClick={() => void mark(item, item.status === 'new' ? 'read' : 'new')}
                          >
                            {busyId === item.id
                              ? 'Saving…'
                              : item.status === 'new'
                                ? 'Mark as read'
                                : 'Mark as new'}
                          </Button>
                        </DataTableCell>
                      </DataTableRow>
                    ) : null}
                  </React.Fragment>
                );
              })}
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
