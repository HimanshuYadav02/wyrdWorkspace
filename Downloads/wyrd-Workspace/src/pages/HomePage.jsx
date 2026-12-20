import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  PhoneCall,
  FolderKanban,
  Wallet,
  UserPlus,
  TrendingUp,
  ArrowRight,
  Clock,
  SlidersHorizontal,
  Building2,
} from 'lucide-react';
import {
  Card,
  CardHeader,
  CardBody,
  Button,
  StatusTag,
  WaitingTag,
  Tabs,
  Alert,
  EmptyState,
} from '../components';
import { useWorkspacePrefs } from '../hooks/useWorkspacePrefs';
import {
  clientsData,
  projectsData,
  invoicesData,
  candidatesData,
  salesLeadsData,
  getClientName,
} from '../data/workspaceData';
import { formatCurrencyCompact, formatShortDate } from '../utils/formatters';

export function HomePage() {
  const navigate = useNavigate();
  const { activePersona, enabledModules, isModuleEnabled } = useWorkspacePrefs();
  const [waitFilter, setWaitFilter] = useState('all');

  const attentionItems = useMemo(() => {
    const items = [];

    if (isModuleEnabled('projects')) {
      projectsData
        .filter((p) => p.status === 'Blocked' || p.status === 'At Risk')
        .forEach((p) => {
          items.push({
            id: `proj-${p.id}`,
            module: 'projects',
            moduleLabel: 'Projects',
            title: p.title,
            detail: p.blocker || `Status: ${p.status} · ${p.progress}% complete`,
            client: getClientName(p.clientId),
            owner: p.waitingOn || 'team',
            priority: p.priority,
            due: p.deadline,
            href: p.clientId ? `/clients/${p.clientId}/call` : '/projects',
          });
        });
    }

    if (isModuleEnabled('finance')) {
      invoicesData
        .filter((i) => i.status === 'Overdue' || i.status === 'Pending')
        .forEach((inv) => {
          items.push({
            id: `inv-${inv.id}`,
            module: 'finance',
            moduleLabel: 'Finance',
            title: `${inv.id} · ${formatCurrencyCompact(inv.amount)} (${inv.status})`,
            detail: inv.projectTitle,
            client: getClientName(inv.clientId),
            owner: 'client',
            priority: inv.status === 'Overdue' ? 'Critical' : 'High',
            due: inv.dueDate,
            href: '/finance',
          });
        });
    }

    if (isModuleEnabled('hiring')) {
      candidatesData
        .filter((c) => c.stage === 'Final Interview' || c.stage === 'Offer')
        .forEach((c) => {
          items.push({
            id: `cand-${c.id}`,
            module: 'hiring',
            moduleLabel: 'Hiring',
            title: `${c.name} — ${c.role}`,
            detail: `${c.stage} · ${c.interviewTime}`,
            client: getClientName(c.clientId),
            owner: c.waitingOn || 'team',
            priority: c.stage === 'Final Interview' ? 'High' : 'Medium',
            due: '2026-12-20',
            href: '/hiring',
          });
        });
    }

    if (isModuleEnabled('sales')) {
      salesLeadsData
        .filter((l) => l.stage === 'Negotiation' || l.stage === 'Proposal')
        .forEach((l) => {
          items.push({
            id: `lead-${l.id}`,
            module: 'sales',
            moduleLabel: 'Sales',
            title: `${l.title} (${formatCurrencyCompact(l.value)})`,
            detail: `${l.company} · ${l.stage} · ${l.probability}% likelihood`,
            client: l.company,
            owner: l.waitingOn || 'team',
            priority: l.value >= 900000 ? 'High' : 'Medium',
            due: l.followUpDate,
            href: '/sales',
          });
        });
    }

    const priorityRank = { Critical: 0, High: 1, Medium: 2, Low: 3 };
    return items.sort((a, b) => (priorityRank[a.priority] ?? 9) - (priorityRank[b.priority] ?? 9));
  }, [isModuleEnabled]);

  const filteredItems = useMemo(() => {
    if (waitFilter === 'all') return attentionItems;
    return attentionItems.filter((item) => item.owner === waitFilter);
  }, [attentionItems, waitFilter]);

  const clientWaitCount = attentionItems.filter((i) => i.owner === 'client').length;
  const teamWaitCount = attentionItems.filter((i) => i.owner === 'team').length;

  const activeProjects = projectsData.filter((p) => p.status !== 'Completed').length;
  const blockedOrRisk = projectsData.filter((p) => p.status === 'Blocked' || p.status === 'At Risk').length;
  const overdueTotal = invoicesData
    .filter((i) => i.status === 'Overdue')
    .reduce((sum, i) => sum + i.amount, 0);
  const pendingTotal = invoicesData
    .filter((i) => i.status === 'Pending')
    .reduce((sum, i) => sum + i.amount, 0);
  const pipelineTotal = salesLeadsData.reduce((sum, l) => sum + l.value, 0);

  const recentActivity = useMemo(() => {
    return clientsData
      .flatMap((c) =>
        c.recentActivity.map((act) => ({ ...act, company: c.company, clientId: c.id }))
      )
      .filter((act) => isModuleEnabled(act.module))
      .slice(0, 6);
  }, [isModuleEnabled]);

  const upcomingClient = clientsData[0];

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-eyebrow">Today · Sun, 20 Dec</div>
          <h1 className="page-title">What needs your attention</h1>
          <p className="page-subtitle">
            Viewing as <strong>{activePersona.name}</strong> ({activePersona.role}) —{' '}
            {enabledModules.length} of 5 apps enabled.
          </p>
        </div>
        <div className="page-actions">
          <Link to="/settings">
            <Button variant="secondary" size="sm">
              <SlidersHorizontal size={14} />
              Customize Apps
            </Button>
          </Link>
          <Link to={`/clients/${upcomingClient.id}/call`}>
            <Button variant="primary" size="sm">
              <PhoneCall size={14} />
              Prep Next Call
            </Button>
          </Link>
        </div>
      </div>

      {/* Upcoming call banner — 1 click to Before the Client Call */}
      <Alert
        variant="info"
        title={`Call with ${upcomingClient.name} (${upcomingClient.company}) in 10 minutes`}
        action={
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate(`/clients/${upcomingClient.id}/call`)}
          >
            Open Call Brief
            <ArrowRight size={13} />
          </Button>
        }
      >
        Last message: {upcomingClient.lastMessage.quote.slice(0, 118)}…
      </Alert>

      {/* Cross-module KPI strip respecting enabled modules */}
      {enabledModules.length > 0 && (
        <div className="grid-kpi-5">
          {isModuleEnabled('projects') && (
            <Card interactive onClick={() => navigate('/projects')} style={{ cursor: 'pointer' }}>
              <CardBody variant="compact">
                <div className="kpi-label">
                  <span>Active Projects</span>
                  <FolderKanban size={15} />
                </div>
                <div className="kpi-value">{activeProjects}</div>
                <div className="kpi-meta">{blockedOrRisk} blocked or at risk</div>
              </CardBody>
            </Card>
          )}

          {isModuleEnabled('clients') && (
            <Card interactive onClick={() => navigate('/clients')} style={{ cursor: 'pointer' }}>
              <CardBody variant="compact">
                <div className="kpi-label">
                  <span>Clients</span>
                  <Building2 size={15} />
                </div>
                <div className="kpi-value">{clientsData.length}</div>
                <div className="kpi-meta">2 need attention today</div>
              </CardBody>
            </Card>
          )}

          {isModuleEnabled('finance') && (
            <Card interactive onClick={() => navigate('/finance')} style={{ cursor: 'pointer' }}>
              <CardBody variant="compact">
                <div className="kpi-label">
                  <span>Overdue / Pending</span>
                  <Wallet size={15} />
                </div>
                <div className="kpi-value">{formatCurrencyCompact(overdueTotal + pendingTotal)}</div>
                <div className="kpi-meta" style={{ color: 'var(--color-danger)' }}>
                  {formatCurrencyCompact(overdueTotal)} overdue
                </div>
              </CardBody>
            </Card>
          )}

          {isModuleEnabled('hiring') && (
            <Card interactive onClick={() => navigate('/hiring')} style={{ cursor: 'pointer' }}>
              <CardBody variant="compact">
                <div className="kpi-label">
                  <span>Hiring Pipeline</span>
                  <UserPlus size={15} />
                </div>
                <div className="kpi-value">{candidatesData.length}</div>
                <div className="kpi-meta">1 final interview today</div>
              </CardBody>
            </Card>
          )}

          {isModuleEnabled('sales') && (
            <Card interactive onClick={() => navigate('/sales')} style={{ cursor: 'pointer' }}>
              <CardBody variant="compact">
                <div className="kpi-label">
                  <span>Open Pipeline</span>
                  <TrendingUp size={15} />
                </div>
                <div className="kpi-value">{formatCurrencyCompact(pipelineTotal)}</div>
                <div className="kpi-meta">{salesLeadsData.length} active deals</div>
              </CardBody>
            </Card>
          )}
        </div>
      )}

      {/* Main content + side rail */}
      <div className="grid-main-side">
        <Card>
          <CardHeader
            title="Attention Queue"
            subtitle="Every item across your enabled apps, clearly separated by who owns the next move."
            action={
              <Tabs
                activeId={waitFilter}
                onChange={setWaitFilter}
                items={[
                  { id: 'all', label: 'All', count: attentionItems.length },
                  { id: 'client', label: 'On Client', count: clientWaitCount },
                  { id: 'team', label: 'On Us', count: teamWaitCount },
                ]}
              />
            }
          />
          <CardBody variant="flush">
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="action-row"
                  style={{ cursor: 'pointer' }}
                  onClick={() => navigate(item.href)}
                >
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div className="row wrap" style={{ gap: '0.4rem', marginBottom: '0.3rem' }}>
                      <WaitingTag owner={item.owner} />
                      <StatusTag label={item.moduleLabel} tone="neutral" dot={false} />
                      <StatusTag label={item.priority} />
                    </div>
                    <div className="text-sm font-semibold">{item.title}</div>
                    <div className="text-xs text-muted" style={{ marginTop: 2 }}>
                      {item.client} · {item.detail}
                    </div>
                  </div>
                  <div
                    className="row text-xs text-muted tabular"
                    style={{ flexShrink: 0, marginTop: 2 }}
                  >
                    <Clock size={12} />
                    {formatShortDate(item.due)}
                  </div>
                </div>
              ))
            ) : (
              <EmptyState
                title={
                  enabledModules.length === 0
                    ? 'No apps enabled'
                    : 'All clear in this view'
                }
                description={
                  enabledModules.length === 0
                    ? 'Enable at least one module in Settings to populate your daily attention queue.'
                    : 'Switch filter tabs or enable more modules in Settings.'
                }
                action={
                  <Link to="/settings">
                    <Button variant="secondary" size="sm">
                      Configure Modules
                    </Button>
                  </Link>
                }
              />
            )}
          </CardBody>
        </Card>

        <div className="stack">
          {/* Deadlines & Interviews */}
          <Card>
            <CardHeader
              title="Today & Next 72 Hours"
              subtitle="Key meetings, deadlines, and interviews"
            />
            <CardBody variant="flush">
              <div className="action-row" style={{ cursor: 'pointer' }} onClick={() => navigate('/clients/c-nykaa/call')}>
                <div>
                  <div className="text-sm font-semibold">Client Call — Verma Botanics</div>
                  <div className="text-xs text-muted">Ananya Verma · Launch reel & INV-2409</div>
                </div>
                <StatusTag label="In 10 min" tone="danger" />
              </div>
              {isModuleEnabled('hiring') && (
                <div className="action-row" style={{ cursor: 'pointer' }} onClick={() => navigate('/hiring')}>
                  <div>
                    <div className="text-sm font-semibold">Final Interview — Aarav Joshi</div>
                    <div className="text-xs text-muted">Senior Motion Designer · Rohan Mehta</div>
                  </div>
                  <StatusTag label="5:30 PM" tone="info" />
                </div>
              )}
              {isModuleEnabled('projects') && (
                <div className="action-row" style={{ cursor: 'pointer' }} onClick={() => navigate('/projects')}>
                  <div>
                    <div className="text-sm font-semibold">Deadline — Festival Launch Reel V3</div>
                    <div className="text-xs text-muted">Verma Botanics · Blocked on legal copy</div>
                  </div>
                  <StatusTag label="Tomorrow" tone="warning" />
                </div>
              )}
              {isModuleEnabled('sales') && (
                <div className="action-row" style={{ cursor: 'pointer' }} onClick={() => navigate('/sales')}>
                  <div>
                    <div className="text-sm font-semibold">Proposal Follow-up — Krono Mobility</div>
                    <div className="text-xs text-muted">Series B Keynote Film · ₹9.5L</div>
                  </div>
                  <StatusTag label="Dec 21" tone="neutral" />
                </div>
              )}
            </CardBody>
          </Card>

          {/* Recent Cross-Module Activity */}
          <Card>
            <CardHeader title="Recent Activity" subtitle="Latest updates from active apps" />
            <CardBody variant="flush">
              {recentActivity.length > 0 ? (
                recentActivity.map((act) => (
                  <div
                    key={act.id}
                    className="action-row"
                    style={{ cursor: 'pointer' }}
                    onClick={() => navigate(`/clients/${act.clientId}/call`)}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div className="text-sm">{act.text}</div>
                      <div className="text-xs text-muted" style={{ marginTop: 2 }}>
                        {act.company} · {act.time}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-xs text-muted" style={{ padding: '1rem', textAlign: 'center' }}>
                  Enable modules to see recent cross-app activity.
                </div>
              )}
            </CardBody>
          </Card>
        </div>
      </div>
    </>
  );
}
