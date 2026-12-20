import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, LayoutGrid, List, X, PhoneCall } from 'lucide-react';
import {
  Card,
  CardHeader,
  CardBody,
  Button,
  Input,
  Select,
  StatusTag,
  WaitingTag,
  DataTable,
  ProgressBar,
  Alert,
  Avatar,
  EmptyState,
} from '../../components';
import { projectsData, getClientName } from '../../data/workspaceData';
import { formatDate, formatShortDate, sortRows, toggleSort } from '../../utils/formatters';

export function ProjectsPage() {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [viewMode, setViewMode] = useState('table');
  const [sortConfig, setSortConfig] = useState({ key: 'deadline', direction: 'asc' });
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = projectsData
      .map((p) => ({ ...p, clientName: getClientName(p.clientId) }))
      .filter((p) => {
        if (statusFilter !== 'All' && p.status !== statusFilter) return false;
        if (priorityFilter !== 'All' && p.priority !== priorityFilter) return false;
        if (q && !`${p.title} ${p.clientName} ${p.manager}`.toLowerCase().includes(q)) return false;
        return true;
      });
    return sortRows(list, sortConfig);
  }, [query, statusFilter, priorityFilter, sortConfig]);

  const counts = {
    active: projectsData.filter((p) => p.status !== 'Completed').length,
    atRisk: projectsData.filter((p) => p.status === 'Blocked' || p.status === 'At Risk').length,
    completed: projectsData.filter((p) => p.status === 'Completed').length,
    waitingClient: projectsData.filter((p) => p.waitingOn === 'client' && p.status !== 'Completed').length,
  };

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-eyebrow">Delivery</div>
          <h1 className="page-title">Projects</h1>
          <p className="page-subtitle">Track active client deliverables, blockers, and ownership.</p>
        </div>
        <div className="page-actions">
          <Button
            variant={viewMode === 'table' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setViewMode('table')}
          >
            <List size={14} /> Table
          </Button>
          <Button
            variant={viewMode === 'grid' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setViewMode('grid')}
          >
            <LayoutGrid size={14} /> Cards
          </Button>
        </div>
      </div>

      <div className="grid-kpi">
        <Card><CardBody variant="compact"><div className="kpi-label">Active Projects</div><div className="kpi-value">{counts.active}</div><div className="kpi-meta">Across 5 clients</div></CardBody></Card>
        <Card><CardBody variant="compact"><div className="kpi-label">Blocked / At Risk</div><div className="kpi-value" style={{ color: 'var(--color-danger)' }}>{counts.atRisk}</div><div className="kpi-meta">Needs immediate attention</div></CardBody></Card>
        <Card><CardBody variant="compact"><div className="kpi-label">Waiting on Client</div><div className="kpi-value" style={{ color: 'var(--color-client-wait)' }}>{counts.waitingClient}</div><div className="kpi-meta">Assets or approvals due</div></CardBody></Card>
        <Card><CardBody variant="compact"><div className="kpi-label">Completed</div><div className="kpi-value" style={{ color: 'var(--color-success)' }}>{counts.completed}</div><div className="kpi-meta">This quarter</div></CardBody></Card>
      </div>

      <Card>
        <CardBody variant="compact">
          <div className="toolbar">
            <div style={{ flex: 1, minWidth: 220, maxWidth: 340 }}>
              <Input
                placeholder="Search project, client, or manager..."
                icon={<Search size={15} />}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="toolbar-group">
              <Select
                aria-label="Filter by status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                options={[
                  { value: 'All', label: 'Status: All' },
                  { value: 'Not Started', label: 'Not Started' },
                  { value: 'In Progress', label: 'In Progress' },
                  { value: 'At Risk', label: 'At Risk' },
                  { value: 'Blocked', label: 'Blocked' },
                  { value: 'Completed', label: 'Completed' },
                ]}
              />
              <Select
                aria-label="Filter by priority"
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                options={[
                  { value: 'All', label: 'Priority: All' },
                  { value: 'Critical', label: 'Critical' },
                  { value: 'High', label: 'High' },
                  { value: 'Medium', label: 'Medium' },
                  { value: 'Low', label: 'Low' },
                ]}
              />
            </div>
          </div>
        </CardBody>

        {viewMode === 'table' ? (
          <CardBody variant="flush">
            <DataTable
              rows={filtered}
              sortConfig={sortConfig}
              onSort={(key) => setSortConfig((prev) => toggleSort(prev, key))}
              onRowClick={setSelected}
              emptyAction={
                <Button variant="secondary" size="sm" onClick={() => { setQuery(''); setStatusFilter('All'); setPriorityFilter('All'); }}>
                  Reset Filters
                </Button>
              }
              columns={[
                {
                  key: 'title',
                  label: 'Project',
                  sortable: true,
                  render: (p) => (
                    <div>
                      <div className="font-semibold">{p.title}</div>
                      <div className="text-xs text-muted">{p.clientName} · {p.manager}</div>
                    </div>
                  ),
                },
                { key: 'status', label: 'Status', sortable: true, render: (p) => <StatusTag label={p.status} /> },
                { key: 'priority', label: 'Priority', sortable: true, render: (p) => <StatusTag label={p.priority} /> },
                { key: 'waitingOn', label: 'Next Move', render: (p) => <WaitingTag owner={p.waitingOn} /> },
                {
                  key: 'progress',
                  label: 'Progress',
                  sortable: true,
                  width: 140,
                  render: (p) => (
                    <div className="row" style={{ gap: '0.5rem' }}>
                      <div style={{ flex: 1 }}>
                        <ProgressBar
                          value={p.progress}
                          tone={p.status === 'Blocked' ? 'danger' : p.status === 'Completed' ? 'success' : p.status === 'At Risk' ? 'warning' : 'primary'}
                        />
                      </div>
                      <span className="text-xs tabular text-muted">{p.progress}%</span>
                    </div>
                  ),
                },
                {
                  key: 'deadline',
                  label: 'Deadline',
                  sortable: true,
                  align: 'right',
                  render: (p) => <span className="tabular text-xs">{formatShortDate(p.deadline)}</span>,
                },
              ]}
            />
          </CardBody>
        ) : (
          <CardBody>
            {filtered.length > 0 ? (
              <div className="grid-3">
                {filtered.map((p) => (
                  <Card key={p.id} interactive onClick={() => setSelected(p)} style={{ cursor: 'pointer' }}>
                    <CardBody variant="compact" className="stack-sm">
                      <div className="row-between wrap" style={{ gap: '0.35rem' }}>
                        <StatusTag label={p.status} />
                        <StatusTag label={p.priority} />
                      </div>
                      <div className="text-base font-semibold">{p.title}</div>
                      <div className="text-xs text-muted">{p.clientName} · {p.description}</div>
                      <ProgressBar
                        value={p.progress}
                        tone={p.status === 'Blocked' ? 'danger' : p.status === 'Completed' ? 'success' : p.status === 'At Risk' ? 'warning' : 'primary'}
                      />
                      <div className="row-between text-xs text-muted">
                        <WaitingTag owner={p.waitingOn} />
                        <span className="tabular">Due {formatShortDate(p.deadline)}</span>
                      </div>
                    </CardBody>
                  </Card>
                ))}
              </div>
            ) : (
              <EmptyState title="No matching projects" description="Try clearing your search or status filters." />
            )}
          </CardBody>
        )}
      </Card>

      {selected && (
        <div className="overlay-backdrop drawer-backdrop" onClick={() => setSelected(null)} role="dialog" aria-modal="true">
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div className="card-header">
              <div>
                <div className="page-eyebrow" style={{ marginBottom: 2 }}>{selected.clientName}</div>
                <div className="card-title">{selected.title}</div>
              </div>
              <Button variant="ghost" iconOnly onClick={() => setSelected(null)} aria-label="Close project details">
                <X size={18} />
              </Button>
            </div>
            <div className="card-body stack" style={{ overflowY: 'auto', flex: 1 }}>
              <div className="row wrap" style={{ gap: '0.45rem' }}>
                <StatusTag label={selected.status} />
                <StatusTag label={selected.priority} />
                <WaitingTag owner={selected.waitingOn} />
              </div>
              <p className="text-sm text-secondary">{selected.description}</p>
              {selected.blocker && (
                <Alert variant="warning" title="Active Blocker">
                  {selected.blocker}
                </Alert>
              )}
              <div>
                <div className="row-between text-xs text-muted" style={{ marginBottom: 6 }}>
                  <span>Progress</span>
                  <span className="tabular font-semibold">{selected.progress}%</span>
                </div>
                <ProgressBar value={selected.progress} tone={selected.status === 'Blocked' ? 'danger' : 'primary'} />
              </div>
              <div className="grid-2 text-sm">
                <div><div className="text-xs text-muted">Start Date</div><div className="font-medium tabular">{formatDate(selected.startDate)}</div></div>
                <div><div className="text-xs text-muted">Deadline</div><div className="font-medium tabular">{formatDate(selected.deadline)}</div></div>
                <div><div className="text-xs text-muted">Project Manager</div><div className="font-medium">{selected.manager}</div></div>
                <div>
                  <div className="text-xs text-muted">Team</div>
                  <div className="row" style={{ gap: '0.25rem', marginTop: 4 }}>
                    {selected.team.map((m) => <Avatar key={m} name={m} size={24} />)}
                  </div>
                </div>
              </div>
              {selected.clientId && (
                <Link to={`/clients/${selected.clientId}/call`}>
                  <Button variant="primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                    <PhoneCall size={15} /> Open Before the Client Call
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
