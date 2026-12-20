import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, PhoneCall, Mail, MapPin, MessageSquareQuote } from 'lucide-react';
import {
  Card,
  CardHeader,
  CardBody,
  Button,
  Input,
  Select,
  StatusTag,
  WaitingTag,
  Avatar,
  EmptyState,
} from '../../components';
import { clientsData, projectsData, invoicesData } from '../../data/workspaceData';
import { formatCurrencyCompact } from '../../utils/formatters';

export function ClientsPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return clientsData.filter((c) => {
      if (statusFilter !== 'All' && c.status !== statusFilter) return false;
      if (q && !`${c.name} ${c.company} ${c.industry} ${c.location}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [query, statusFilter]);

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-eyebrow">Accounts</div>
          <h1 className="page-title">Clients</h1>
          <p className="page-subtitle">
            Open any client to see projects, invoices, last message, and pending responsibilities in one view.
          </p>
        </div>
      </div>

      <Card>
        <CardBody variant="compact">
          <div className="toolbar">
            <div style={{ flex: 1, minWidth: 220, maxWidth: 340 }}>
              <Input
                placeholder="Search client, company, or city..."
                icon={<Search size={15} />}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <Select
              aria-label="Filter client status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { value: 'All', label: 'Status: All' },
                { value: 'Healthy', label: 'Healthy' },
                { value: 'Needs Attention', label: 'Needs Attention' },
                { value: 'At Risk Client', label: 'At Risk Client' },
                { value: 'Onboarding', label: 'Onboarding' },
              ]}
            />
          </div>
        </CardBody>
      </Card>

      {filtered.length > 0 ? (
        <div className="grid-2">
          {filtered.map((c) => {
            const pCount = projectsData.filter((p) => p.clientId === c.id).length;
            const unpaid = invoicesData
              .filter((i) => i.clientId === c.id && i.status !== 'Paid')
              .reduce((s, i) => s + i.amount, 0);
            const waitClient = c.pendingActions.filter((a) => a.owner === 'client').length;
            const waitUs = c.pendingActions.filter((a) => a.owner === 'team').length;

            return (
              <Card key={c.id} interactive>
                <CardHeader
                  icon={<Avatar name={c.name} size={36} />}
                  title={c.company}
                  subtitle={`${c.name} · ${c.role} · ${c.industry}`}
                  action={<StatusTag label={c.status} />}
                />
                <CardBody variant="compact" className="stack">
                  <div className="row wrap text-xs text-muted" style={{ gap: '0.75rem' }}>
                    <span className="row" style={{ gap: '0.25rem' }}><Mail size={12} /> {c.email}</span>
                    <span className="row" style={{ gap: '0.25rem' }}><MapPin size={12} /> {c.location}</span>
                  </div>

                  <div
                    style={{
                      padding: '0.65rem 0.75rem',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--color-surface-subtle)',
                      borderLeft: '3px solid var(--color-primary)',
                    }}
                  >
                    <div className="row text-xs text-muted" style={{ gap: '0.35rem', marginBottom: 2 }}>
                      <MessageSquareQuote size={12} />
                      <span>Last message · {c.lastMessage.channel} · {c.lastMessage.time}</span>
                    </div>
                    <div className="text-xs text-secondary">{c.lastMessage.quote}</div>
                  </div>

                  <div className="row-between wrap text-xs">
                    <div className="row wrap" style={{ gap: '0.4rem' }}>
                      <WaitingTag owner="client" />
                      <span className="font-semibold tabular">{waitClient}</span>
                      <WaitingTag owner="team" />
                      <span className="font-semibold tabular">{waitUs}</span>
                    </div>
                    <div className="text-muted tabular">
                      {pCount} projects · {formatCurrencyCompact(unpaid)} unpaid
                    </div>
                  </div>

                  <div className="row-between" style={{ paddingTop: '0.5rem', borderTop: '1px solid var(--color-border)' }}>
                    <span className="text-xs text-muted">Next call: {c.nextCall}</span>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => navigate(`/clients/${c.id}/call`)}
                    >
                      <PhoneCall size={13} />
                      Before the Call
                    </Button>
                  </div>
                </CardBody>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card>
          <EmptyState
            title="No clients match your search"
            description="Clear filters to view all active accounts."
            action={<Button variant="secondary" size="sm" onClick={() => { setQuery(''); setStatusFilter('All'); }}>Reset Filters</Button>}
          />
        </Card>
      )}
    </>
  );
}
