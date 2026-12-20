import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Kanban, List } from 'lucide-react';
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
import { salesLeadsData } from '../../data/workspaceData';
import {
  formatCurrency,
  formatCurrencyCompact,
  formatShortDate,
  sortRows,
  toggleSort,
} from '../../utils/formatters';

const PIPELINE_STAGES = ['Lead', 'Qualified', 'Proposal', 'Negotiation'];

export function SalesPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [stageFilter, setStageFilter] = useState('All');
  const [viewMode, setViewMode] = useState('pipeline');
  const [sortConfig, setSortConfig] = useState({ key: 'value', direction: 'desc' });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = salesLeadsData.filter((l) => {
      if (stageFilter !== 'All' && l.stage !== stageFilter) return false;
      if (q && !`${l.title} ${l.company} ${l.owner} ${l.source}`.toLowerCase().includes(q)) return false;
      return true;
    });
    return sortRows(list, sortConfig);
  }, [query, stageFilter, sortConfig]);

  const totalPipeline = salesLeadsData.reduce((s, l) => s + l.value, 0);
  const weighted = salesLeadsData.reduce((s, l) => s + (l.value * l.probability) / 100, 0);

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-eyebrow">Growth</div>
          <h1 className="page-title">Sales Pipeline</h1>
          <p className="page-subtitle">Open opportunities, expansion deals, and upcoming follow-ups.</p>
        </div>
        <div className="page-actions">
          <Button
            variant={viewMode === 'pipeline' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setViewMode('pipeline')}
          >
            <Kanban size={14} /> Pipeline
          </Button>
          <Button
            variant={viewMode === 'table' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setViewMode('table')}
          >
            <List size={14} /> Table
          </Button>
        </div>
      </div>

      <div className="grid-kpi">
        <Card><CardBody variant="compact"><div className="kpi-label">Total Pipeline</div><div className="kpi-value">{formatCurrencyCompact(totalPipeline)}</div><div className="kpi-meta">{salesLeadsData.length} active deals</div></CardBody></Card>
        <Card><CardBody variant="compact"><div className="kpi-label">Weighted Forecast</div><div className="kpi-value" style={{ color: 'var(--color-primary)' }}>{formatCurrencyCompact(weighted)}</div><div className="kpi-meta">Probability-adjusted</div></CardBody></Card>
        <Card><CardBody variant="compact"><div className="kpi-label">In Negotiation</div><div className="kpi-value">{salesLeadsData.filter((l) => l.stage === 'Negotiation').length}</div><div className="kpi-meta">Closing soon</div></CardBody></Card>
        <Card><CardBody variant="compact"><div className="kpi-label">Waiting on Us</div><div className="kpi-value" style={{ color: 'var(--color-team-wait)' }}>{salesLeadsData.filter((l) => l.waitingOn === 'team').length}</div><div className="kpi-meta">Proposals or scopes due</div></CardBody></Card>
      </div>

      <Card>
        <CardBody variant="compact">
          <div className="toolbar">
            <div style={{ flex: 1, minWidth: 220, maxWidth: 340 }}>
              <Input
                placeholder="Search deal, company, source, or rep..."
                icon={<Search size={15} />}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <Select
              aria-label="Filter deal stage"
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              options={[
                { value: 'All', label: 'Stage: All' },
                ...PIPELINE_STAGES.map((s) => ({ value: s, label: s })),
              ]}
            />
          </div>
        </CardBody>

        {viewMode === 'pipeline' ? (
          <CardBody>
            <div className="grid-pipeline">
              {PIPELINE_STAGES.map((stage) => {
                const deals = filtered.filter((d) => d.stage === stage);
                const stageSum = deals.reduce((s, d) => s + d.value, 0);
                return (
                  <div
                    key={stage}
                    style={{
                      background: 'var(--color-surface-subtle)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-lg)',
                      padding: '0.75rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.6rem',
                    }}
                  >
                    <div className="row-between">
                      <span className="text-xs font-semibold" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {stage} ({deals.length})
                      </span>
                      <span className="text-xs text-muted tabular font-semibold">
                        {formatCurrencyCompact(stageSum)}
                      </span>
                    </div>
                    {deals.length > 0 ? (
                      deals.map((d) => (
                        <Card
                          key={d.id}
                          interactive
                          onClick={() => d.clientId && navigate(`/clients/${d.clientId}/call`)}
                          style={{ cursor: d.clientId ? 'pointer' : 'default' }}
                        >
                          <CardBody variant="compact" className="stack-sm">
                            <div className="text-sm font-semibold">{d.title}</div>
                            <div className="text-xs text-muted">{d.company} · {d.owner}</div>
                            <div className="row-between">
                              <span className="text-sm font-semibold tabular">{formatCurrencyCompact(d.value)}</span>
                              <span className="text-xs text-muted tabular">{d.probability}%</span>
                            </div>
                            <div className="row-between wrap" style={{ gap: '0.35rem' }}>
                              <WaitingTag owner={d.waitingOn} />
                              <span className="text-xs text-muted tabular">{formatShortDate(d.followUpDate)}</span>
                            </div>
                          </CardBody>
                        </Card>
                      ))
                    ) : (
                      <div className="text-xs text-muted" style={{ padding: '1rem 0.5rem', textAlign: 'center' }}>
                        No deals in {stage}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </CardBody>
        ) : (
          <CardBody variant="flush">
            <DataTable
              rows={filtered}
              sortConfig={sortConfig}
              onSort={(key) => setSortConfig((prev) => toggleSort(prev, key))}
              onRowClick={(d) => d.clientId && navigate(`/clients/${d.clientId}/call`)}
              emptyAction={
                <Button variant="secondary" size="sm" onClick={() => { setQuery(''); setStageFilter('All'); }}>
                  Reset Filters
                </Button>
              }
              columns={[
                {
                  key: 'title',
                  label: 'Deal',
                  sortable: true,
                  render: (d) => (
                    <div>
                      <div className="font-semibold">{d.title}</div>
                      <div className="text-xs text-muted">{d.company} · {d.source}</div>
                    </div>
                  ),
                },
                { key: 'stage', label: 'Stage', sortable: true, render: (d) => <StatusTag label={d.stage} /> },
                { key: 'waitingOn', label: 'Next Move', render: (d) => <WaitingTag owner={d.waitingOn} /> },
                { key: 'owner', label: 'Sales Rep', sortable: true },
                { key: 'followUpDate', label: 'Follow-Up', sortable: true, render: (d) => <span className="text-xs tabular">{formatShortDate(d.followUpDate)}</span> },
                { key: 'value', label: 'Value', sortable: true, align: 'right', render: (d) => <span className="tabular font-semibold">{formatCurrency(d.value)}</span> },
              ]}
            />
          </CardBody>
        )}
      </Card>
    </>
  );
}
