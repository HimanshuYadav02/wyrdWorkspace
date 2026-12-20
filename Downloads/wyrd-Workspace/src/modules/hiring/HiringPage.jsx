import React, { useState, useMemo } from 'react';
import { Search, Calendar } from 'lucide-react';
import {
  Card,
  CardHeader,
  CardBody,
  Input,
  Select,
  StatusTag,
  WaitingTag,
  DataTable,
  Avatar,
  Button,
} from '../../components';
import { candidatesData, getClientName } from '../../data/workspaceData';
import { formatShortDate } from '../../utils/formatters';

const STAGES = ['Applied', 'Screening', 'Technical Round', 'Final Interview', 'Offer'];

export function HiringPage() {
  const [query, setQuery] = useState('');
  const [stageFilter, setStageFilter] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return candidatesData
      .map((c) => ({ ...c, clientName: getClientName(c.clientId) }))
      .filter((c) => {
        if (stageFilter !== 'All' && c.stage !== stageFilter) return false;
        if (q && !`${c.name} ${c.role} ${c.clientName} ${c.interviewer}`.toLowerCase().includes(q)) return false;
        return true;
      });
  }, [query, stageFilter]);

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-eyebrow">People</div>
          <h1 className="page-title">Hiring</h1>
          <p className="page-subtitle">Candidate directory, interview pipeline, and client-pod staffing.</p>
        </div>
      </div>

      {/* Stage summary strip */}
      <div className="grid-kpi-5">
        {STAGES.map((stage) => {
          const count = candidatesData.filter((c) => c.stage === stage).length;
          return (
            <Card
              key={stage}
              interactive
              onClick={() => setStageFilter(stageFilter === stage ? 'All' : stage)}
              style={{
                cursor: 'pointer',
                borderColor: stageFilter === stage ? 'var(--color-primary)' : 'var(--color-border)',
              }}
            >
              <CardBody variant="compact">
                <div className="kpi-label">{stage}</div>
                <div className="kpi-value">{count}</div>
                <div className="kpi-meta">{stageFilter === stage ? 'Filtering active' : 'Click to filter'}</div>
              </CardBody>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader title="Upcoming Interviews" subtitle="Scheduled conversations needing prep or feedback" icon={<Calendar size={16} />} />
        <CardBody>
          <div className="grid-3">
            {candidatesData
              .filter((c) => c.stage !== 'Applied' && c.stage !== 'Offer')
              .slice(0, 3)
              .map((c) => (
                <div
                  key={c.id}
                  style={{
                    padding: '0.85rem',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--color-surface-subtle)',
                  }}
                >
                  <div className="row" style={{ gap: '0.6rem', marginBottom: '0.45rem' }}>
                    <Avatar name={c.name} size={30} />
                    <div style={{ minWidth: 0 }}>
                      <div className="text-sm font-semibold truncate">{c.name}</div>
                      <div className="text-xs text-muted truncate">{c.role}</div>
                    </div>
                  </div>
                  <div className="row-between wrap" style={{ gap: '0.35rem' }}>
                    <StatusTag label={c.stage} />
                    <span className="text-xs text-muted">{c.interviewTime}</span>
                  </div>
                </div>
              ))}
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardBody variant="compact">
          <div className="toolbar">
            <div style={{ flex: 1, minWidth: 220, maxWidth: 340 }}>
              <Input
                placeholder="Search candidate, role, or client pod..."
                icon={<Search size={15} />}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <Select
              aria-label="Filter stage"
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              options={[
                { value: 'All', label: 'Stage: All' },
                ...STAGES.map((s) => ({ value: s, label: s })),
              ]}
            />
          </div>
        </CardBody>
        <CardBody variant="flush">
          <DataTable
            rows={filtered}
            emptyAction={
              <Button variant="secondary" size="sm" onClick={() => { setQuery(''); setStageFilter('All'); }}>
                Reset Filters
              </Button>
            }
            columns={[
              {
                key: 'name',
                label: 'Candidate',
                render: (c) => (
                  <div className="row" style={{ gap: '0.6rem' }}>
                    <Avatar name={c.name} size={30} />
                    <div>
                      <div className="font-semibold">{c.name}</div>
                      <div className="text-xs text-muted">{c.role} · {c.experience}</div>
                    </div>
                  </div>
                ),
              },
              { key: 'clientName', label: 'Account Pod' },
              { key: 'stage', label: 'Stage', render: (c) => <StatusTag label={c.stage} /> },
              { key: 'waitingOn', label: 'Next Move', render: (c) => <WaitingTag owner={c.waitingOn} /> },
              { key: 'interviewer', label: 'Owner' },
              { key: 'appliedDate', label: 'Applied', align: 'right', render: (c) => <span className="text-xs tabular">{formatShortDate(c.appliedDate)}</span> },
            ]}
          />
        </CardBody>
      </Card>
    </>
  );
}
