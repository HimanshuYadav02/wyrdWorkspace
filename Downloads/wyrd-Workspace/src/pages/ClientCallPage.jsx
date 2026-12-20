import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  PhoneCall,
  Mail,
  Phone,
  MapPin,
  MessageSquareQuote,
  FolderKanban,
  Wallet,
  UserPlus,
  TrendingUp,
  ArrowLeft,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import {
  Card,
  CardHeader,
  CardBody,
  Button,
  StatusTag,
  WaitingTag,
  Alert,
  Avatar,
  ProgressBar,
} from '../components';
import {
  clientsData,
  projectsData,
  invoicesData,
  candidatesData,
  salesLeadsData,
  getClientById,
} from '../data/workspaceData';
import { formatCurrency, formatDate, formatShortDate } from '../utils/formatters';

export function ClientCallPage() {
  const { clientId } = useParams();
  const navigate = useNavigate();
  const client = getClientById(clientId) || clientsData[0];

  const clientProjects = projectsData.filter((p) => p.clientId === client.id);
  const clientInvoices = invoicesData.filter((i) => i.clientId === client.id);
  const clientCandidates = candidatesData.filter((c) => c.clientId === client.id);
  const clientDeals = salesLeadsData.filter((l) => l.clientId === client.id);

  const waitingOnClient = client.pendingActions.filter((a) => a.owner === 'client');
  const waitingOnUs = client.pendingActions.filter((a) => a.owner === 'team');

  const overdueInvoices = clientInvoices.filter((i) => i.status === 'Overdue');
  const pendingInvoices = clientInvoices.filter((i) => i.status === 'Pending');
  const paidInvoices = clientInvoices.filter((i) => i.status === 'Paid');

  return (
    <>
      {/* Compact top bar for 10-minute prep — keeps quote & split actions ABOVE THE FOLD */}
      <div className="page-header" style={{ alignItems: 'center' }}>
        <div>
          <div className="row" style={{ gap: '0.5rem', marginBottom: '0.3rem' }}>
            <Link to="/clients" className="text-xs text-muted row" style={{ gap: '0.25rem' }}>
              <ArrowLeft size={12} />
              Clients
            </Link>
            <span className="text-xs text-muted">/</span>
            <span className="page-eyebrow" style={{ margin: 0 }}>
              Before the client call
            </span>
          </div>
          <div className="row wrap" style={{ gap: '0.75rem' }}>
            <Avatar name={client.name} size={40} />
            <div>
              <h1 className="page-title" style={{ fontSize: 'var(--text-xl)' }}>
                {client.company} — {client.name}
              </h1>
              <div className="row wrap text-xs text-muted" style={{ gap: '0.65rem', marginTop: 2 }}>
                <span>{client.role}</span>
                <span>·</span>
                <span className="row" style={{ gap: '0.25rem' }}>
                  <Mail size={12} /> {client.email}
                </span>
                <span className="row" style={{ gap: '0.25rem' }}>
                  <Phone size={12} /> {client.phone}
                </span>
                <span className="row" style={{ gap: '0.25rem' }}>
                  <MapPin size={12} /> {client.location}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="page-actions">
          <StatusTag label={client.status} />
          <StatusTag label={client.nextCall} tone="primary" dot={false} />
          <select
            aria-label="Switch client for call prep"
            className="persona-select"
            value={client.id}
            onChange={(e) => navigate(`/clients/${e.target.value}/call`)}
          >
            {clientsData.map((c) => (
              <option key={c.id} value={c.id}>
                Switch: {c.company}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ABOVE THE FOLD #1: Last thing the client said (never requires scrolling) */}
      <section className="quote-hero" aria-label="Last thing the client said">
        <div className="row-between wrap" style={{ gap: '0.5rem' }}>
          <div className="row" style={{ gap: '0.45rem', color: 'var(--color-primary)' }}>
            <MessageSquareQuote size={17} />
            <span className="text-xs font-semibold" style={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Last thing {client.name.split(' ')[0]} said
            </span>
          </div>
          <div className="row text-xs text-muted" style={{ gap: '0.5rem' }}>
            <StatusTag label={client.lastMessage.channel} tone="neutral" dot={false} />
            <span>{client.lastMessage.time}</span>
          </div>
        </div>
        <blockquote className="quote-text">{client.lastMessage.quote}</blockquote>
        <div className="text-xs text-muted" style={{ marginTop: '0.5rem' }}>
          Account note: {client.healthNote}
        </div>
      </section>

      {/* ABOVE THE FOLD #2: Clear split — Waiting on Client vs. Waiting on Our Team */}
      <div className="grid-2">
        <Card className="wait-column-client">
          <CardHeader
            title={`Waiting on Client (${waitingOnClient.length})`}
            subtitle="Things you need to nudge or confirm on this call"
            action={<WaitingTag owner="client" />}
          />
          <CardBody variant="flush">
            {waitingOnClient.length > 0 ? (
              waitingOnClient.map((item) => (
                <div key={item.id} className="action-row">
                  <div style={{ minWidth: 0 }}>
                    <div className="text-sm font-semibold">{item.title}</div>
                    <div className="text-xs text-muted" style={{ marginTop: 2 }}>
                      {item.detail}
                    </div>
                  </div>
                  <div className="row text-xs text-muted tabular" style={{ flexShrink: 0 }}>
                    <Clock size={12} />
                    {formatShortDate(item.due)}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-sm text-muted row" style={{ padding: '1rem' }}>
                <CheckCircle2 size={15} style={{ color: 'var(--color-success)' }} />
                Nothing pending from {client.company}.
              </div>
            )}
          </CardBody>
        </Card>

        <Card className="wait-column-team">
          <CardHeader
            title={`Waiting on Our Team (${waitingOnUs.length})`}
            subtitle="Commitments we owe before or right after the call"
            action={<WaitingTag owner="team" />}
          />
          <CardBody variant="flush">
            {waitingOnUs.length > 0 ? (
              waitingOnUs.map((item) => (
                <div key={item.id} className="action-row">
                  <div style={{ minWidth: 0 }}>
                    <div className="text-sm font-semibold">{item.title}</div>
                    <div className="text-xs text-muted" style={{ marginTop: 2 }}>
                      {item.detail}
                    </div>
                  </div>
                  <div className="row text-xs text-muted tabular" style={{ flexShrink: 0 }}>
                    <Clock size={12} />
                    {formatShortDate(item.due)}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-sm text-muted row" style={{ padding: '1rem' }}>
                <CheckCircle2 size={15} style={{ color: 'var(--color-success)' }} />
                Our team has no overdue promises for this client.
              </div>
            )}
          </CardBody>
        </Card>
      </div>

      {/* Pulled context across all 4 remaining modules */}
      <div className="grid-2">
        {/* Projects */}
        <Card>
          <CardHeader
            title="Projects"
            subtitle={`${clientProjects.length} linked project(s)`}
            icon={<FolderKanban size={16} />}
            action={
              <Link to="/projects">
                <Button variant="ghost" size="sm">Open Projects</Button>
              </Link>
            }
          />
          <CardBody variant="compact" className="stack">
            {clientProjects.length > 0 ? (
              clientProjects.map((p) => (
                <div
                  key={p.id}
                  style={{
                    padding: '0.75rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--color-surface-subtle)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div className="row-between wrap" style={{ gap: '0.4rem' }}>
                    <span className="text-sm font-semibold">{p.title}</span>
                    <StatusTag label={p.status} />
                  </div>
                  <div className="text-xs text-muted" style={{ margin: '0.25rem 0 0.5rem' }}>
                    Due {formatDate(p.deadline)} · Manager: {p.manager}
                  </div>
                  <ProgressBar
                    value={p.progress}
                    tone={p.status === 'Blocked' ? 'danger' : p.status === 'At Risk' ? 'warning' : 'primary'}
                  />
                  {p.blocker && (
                    <Alert variant="warning" className="text-xs" style={{ marginTop: '0.6rem', padding: '0.5rem 0.65rem' }}>
                      {p.blocker}
                    </Alert>
                  )}
                </div>
              ))
            ) : (
              <div className="text-sm text-muted">No active projects linked.</div>
            )}
          </CardBody>
        </Card>

        {/* Finance */}
        <Card>
          <CardHeader
            title="Finance"
            subtitle={`Monthly retainer: ${formatCurrency(client.retainerMonthly)}`}
            icon={<Wallet size={16} />}
            action={
              <Link to="/finance">
                <Button variant="ghost" size="sm">Open Finance</Button>
              </Link>
            }
          />
          <CardBody variant="compact" className="stack">
            {overdueInvoices.length > 0 && (
              <Alert variant="danger" title={`${overdueInvoices.length} overdue invoice`}>
                {overdueInvoices.map((i) => `${i.id} (${formatCurrency(i.amount)}) due ${formatShortDate(i.dueDate)}`).join(', ')}
              </Alert>
            )}
            <div className="stack-sm">
              {[...overdueInvoices, ...pendingInvoices, ...paidInvoices].map((inv) => (
                <div
                  key={inv.id}
                  className="row-between"
                  style={{
                    padding: '0.6rem 0.75rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div className="text-sm font-semibold tabular">
                      {inv.id} · {formatCurrency(inv.amount)}
                    </div>
                    <div className="text-xs text-muted truncate">{inv.projectTitle}</div>
                  </div>
                  <StatusTag label={inv.status} />
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        {/* Hiring */}
        <Card>
          <CardHeader
            title="Hiring Updates"
            subtitle="Candidates tagged for this account"
            icon={<UserPlus size={16} />}
            action={
              <Link to="/hiring">
                <Button variant="ghost" size="sm">Open Hiring</Button>
              </Link>
            }
          />
          <CardBody variant="compact" className="stack-sm">
            {clientCandidates.length > 0 ? (
              clientCandidates.map((c) => (
                <div
                  key={c.id}
                  className="row-between wrap"
                  style={{
                    padding: '0.65rem 0.75rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div>
                    <div className="text-sm font-semibold">{c.name}</div>
                    <div className="text-xs text-muted">
                      {c.role} · {c.interviewTime}
                    </div>
                  </div>
                  <StatusTag label={c.stage} />
                </div>
              ))
            ) : (
              <div className="text-sm text-muted">No open hiring tied to {client.company}.</div>
            )}
          </CardBody>
        </Card>

        {/* Sales */}
        <Card>
          <CardHeader
            title="Sales & Expansion"
            subtitle="Open opportunities to mention if timing fits"
            icon={<TrendingUp size={16} />}
            action={
              <Link to="/sales">
                <Button variant="ghost" size="sm">Open Sales</Button>
              </Link>
            }
          />
          <CardBody variant="compact" className="stack-sm">
            {clientDeals.length > 0 ? (
              clientDeals.map((d) => (
                <div
                  key={d.id}
                  className="row-between wrap"
                  style={{
                    padding: '0.65rem 0.75rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div>
                    <div className="text-sm font-semibold">{d.title}</div>
                    <div className="text-xs text-muted tabular">
                      {formatCurrency(d.value)} · {d.probability}% likelihood · Follow up {formatShortDate(d.followUpDate)}
                    </div>
                  </div>
                  <StatusTag label={d.stage} />
                </div>
              ))
            ) : (
              <div className="text-sm text-muted">No open expansion deals right now.</div>
            )}
          </CardBody>
        </Card>
      </div>
    </>
  );
}
