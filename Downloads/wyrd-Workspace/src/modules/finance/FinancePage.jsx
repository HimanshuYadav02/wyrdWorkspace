import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Search } from 'lucide-react';
import {
  Card,
  CardHeader,
  CardBody,
  Input,
  Select,
  StatusTag,
  WaitingTag,
  DataTable,
  Button,
} from '../../components';
import {
  invoicesData,
  revenueChartData,
  getClientName,
} from '../../data/workspaceData';
import {
  formatCurrency,
  formatCurrencyCompact,
  formatShortDate,
  sortRows,
  toggleSort,
} from '../../utils/formatters';

export function FinancePage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortConfig, setSortConfig] = useState({ key: 'dueDate', direction: 'asc' });

  const totals = useMemo(() => {
    const total = invoicesData.reduce((s, i) => s + i.amount, 0);
    const paid = invoicesData.filter((i) => i.status === 'Paid').reduce((s, i) => s + i.amount, 0);
    const pending = invoicesData.filter((i) => i.status === 'Pending').reduce((s, i) => s + i.amount, 0);
    const overdue = invoicesData.filter((i) => i.status === 'Overdue').reduce((s, i) => s + i.amount, 0);
    return { total, paid, pending, overdue };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = invoicesData
      .map((i) => ({ ...i, clientName: getClientName(i.clientId) }))
      .filter((i) => {
        if (statusFilter !== 'All' && i.status !== statusFilter) return false;
        if (q && !`${i.id} ${i.clientName} ${i.projectTitle}`.toLowerCase().includes(q)) return false;
        return true;
      });
    return sortRows(list, sortConfig);
  }, [query, statusFilter, sortConfig]);

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-eyebrow">Cash Flow</div>
          <h1 className="page-title">Finance</h1>
          <p className="page-subtitle">Revenue overview, collections, and pending client invoices.</p>
        </div>
      </div>

      <div className="grid-kpi">
        <Card><CardBody variant="compact"><div className="kpi-label">Total Billed</div><div className="kpi-value">{formatCurrencyCompact(totals.total)}</div><div className="kpi-meta">{invoicesData.length} invoices</div></CardBody></Card>
        <Card><CardBody variant="compact"><div className="kpi-label">Paid</div><div className="kpi-value" style={{ color: 'var(--color-success)' }}>{formatCurrencyCompact(totals.paid)}</div><div className="kpi-meta">Settled on time</div></CardBody></Card>
        <Card><CardBody variant="compact"><div className="kpi-label">Pending</div><div className="kpi-value" style={{ color: 'var(--color-warning)' }}>{formatCurrencyCompact(totals.pending)}</div><div className="kpi-meta">Awaiting due date</div></CardBody></Card>
        <Card><CardBody variant="compact"><div className="kpi-label">Overdue</div><div className="kpi-value" style={{ color: 'var(--color-danger)' }}>{formatCurrencyCompact(totals.overdue)}</div><div className="kpi-meta">Follow up required</div></CardBody></Card>
      </div>

      <Card>
        <CardHeader title="Billed vs. Collected (6 Months)" subtitle="Consistent mock billing trend across retainers and projects" />
        <CardBody>
          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueChartData} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--chart-axis)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--chart-axis)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `₹${v / 100000}L`} />
                <Tooltip
                  formatter={(value) => formatCurrency(value)}
                  contentStyle={{
                    background: 'var(--chart-tooltip-bg)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="billed" name="Billed" fill="#1D4ED8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="collected" name="Collected" fill="#0D7377" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardBody variant="compact">
          <div className="toolbar">
            <div style={{ flex: 1, minWidth: 220, maxWidth: 340 }}>
              <Input
                placeholder="Search invoice ID, client, or project..."
                icon={<Search size={15} />}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <Select
              aria-label="Filter invoice status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { value: 'All', label: 'Status: All' },
                { value: 'Overdue', label: 'Overdue' },
                { value: 'Pending', label: 'Pending' },
                { value: 'Paid', label: 'Paid' },
              ]}
            />
          </div>
        </CardBody>
        <CardBody variant="flush">
          <DataTable
            rows={filtered}
            sortConfig={sortConfig}
            onSort={(key) => setSortConfig((prev) => toggleSort(prev, key))}
            onRowClick={(inv) => navigate(`/clients/${inv.clientId}/call`)}
            emptyAction={
              <Button variant="secondary" size="sm" onClick={() => { setQuery(''); setStatusFilter('All'); }}>
                Reset Filters
              </Button>
            }
            columns={[
              {
                key: 'id',
                label: 'Invoice',
                sortable: true,
                render: (i) => (
                  <div>
                    <div className="font-semibold tabular">{i.id}</div>
                    <div className="text-xs text-muted">{i.projectTitle}</div>
                  </div>
                ),
              },
              { key: 'clientName', label: 'Client', sortable: true },
              { key: 'status', label: 'Status', sortable: true, render: (i) => <StatusTag label={i.status} /> },
              {
                key: 'waitingOn',
                label: 'Owner',
                render: (i) => (i.waitingOn ? <WaitingTag owner={i.waitingOn} /> : <span className="text-xs text-muted">Settled</span>),
              },
              { key: 'issueDate', label: 'Issued', sortable: true, render: (i) => <span className="text-xs tabular">{formatShortDate(i.issueDate)}</span> },
              { key: 'dueDate', label: 'Due', sortable: true, render: (i) => <span className="text-xs tabular">{formatShortDate(i.dueDate)}</span> },
              { key: 'amount', label: 'Amount', sortable: true, align: 'right', render: (i) => <span className="tabular font-semibold">{formatCurrency(i.amount)}</span> },
            ]}
          />
        </CardBody>
      </Card>
    </>
  );
}
