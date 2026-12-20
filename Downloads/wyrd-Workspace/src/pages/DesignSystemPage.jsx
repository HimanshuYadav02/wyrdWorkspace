import React, { useState } from 'react';
import { Search, Plus, Inbox, Palette } from 'lucide-react';
import {
  Card,
  CardHeader,
  CardBody,
  Button,
  Input,
  Select,
  StatusTag,
  WaitingTag,
  Tabs,
  Alert,
  EmptyState,
  DataTable,
} from '../components';

const COLOR_SWATCHES = [
  { name: 'Primary', token: '--color-primary', hex: '#0D7377' },
  { name: 'Secondary', token: '--color-secondary', hex: '#1D4ED8' },
  { name: 'Surface', token: '--color-surface', hex: '#FFFFFF' },
  { name: 'Background', token: '--color-bg', hex: '#F6F8FA' },
  { name: 'Ink / Navy', token: '--color-text', hex: '#0F1F38' },
  { name: 'Muted Slate', token: '--color-text-muted', hex: '#64748B' },
  { name: 'Waiting on Client', token: '--color-client-wait', hex: '#B45309' },
  { name: 'Waiting on Us', token: '--color-team-wait', hex: '#1D4ED8' },
  { name: 'Success', token: '--color-success', hex: '#047857' },
  { name: 'Danger', token: '--color-danger', hex: '#BE123C' },
];

const TYPE_SCALE = [
  { token: '--text-2xl', size: '24px / 700', sample: 'Before the client call' },
  { token: '--text-xl', size: '20px / 700', sample: 'What needs your attention' },
  { token: '--text-lg', size: '17px / 500', sample: 'Last thing the client said' },
  { token: '--text-base', size: '14px / 600', sample: 'Card heading & primary copy' },
  { token: '--text-sm', size: '13px / 400', sample: 'Table cell, filter label, and body copy' },
  { token: '--text-xs', size: '12px / 500', sample: 'Status tags, timestamps, and metadata' },
];

const SPACING = [4, 8, 12, 16, 20, 24, 32, 40, 48];

const DEMO_ROWS = [
  { id: 'r1', item: 'Festival Launch Reel V3', owner: 'client', status: 'Blocked', amount: '₹2,80,000' },
  { id: 'r2', item: 'Showroom Teaser Film', owner: 'team', status: 'In Progress', amount: '₹6,50,000' },
  { id: 'r3', item: 'Q4 Product Walkthrough', owner: 'team', status: 'Completed', amount: '₹5,20,000' },
];

export function DesignSystemPage() {
  const [demoTab, setDemoTab] = useState('all');
  const [demoInput, setDemoInput] = useState('');
  const [demoSelect, setDemoSelect] = useState('all');
  const [clickedNote, setClickedNote] = useState('');

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-eyebrow">Foundations & UI Kit</div>
          <h1 className="page-title">Design System</h1>
          <p className="page-subtitle">
            Every screen in Wyrd Workspace — including Home, Before the Client Call, and all five
            apps — is composed exclusively from these tokens and 8 core components.
          </p>
        </div>
        <StatusTag label="8 Core Components" tone="primary" dot={false} />
      </div>

      {/* Colors */}
      <Card>
        <CardHeader
          title="Color Palette"
          subtitle="CSS custom properties adapt automatically between light and dark themes."
          icon={<Palette size={16} />}
        />
        <CardBody>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))',
              gap: '0.75rem',
            }}
          >
            {COLOR_SWATCHES.map((s) => (
              <div
                key={s.token}
                style={{
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  background: 'var(--color-surface)',
                }}
              >
                <div
                  style={{
                    height: 52,
                    background: `var(${s.token})`,
                    borderBottom: '1px solid var(--color-border)',
                  }}
                />
                <div style={{ padding: '0.6rem 0.7rem' }}>
                  <div className="text-xs font-semibold">{s.name}</div>
                  <div className="text-xs text-muted" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem' }}>
                    {s.token}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      {/* Type Scale & Spacing */}
      <div className="grid-2">
        <Card>
          <CardHeader title="Type Scale" subtitle="Plus Jakarta Sans headings + Inter UI & tabular figures" />
          <CardBody className="stack">
            {TYPE_SCALE.map((t) => (
              <div
                key={t.token}
                className="row-between wrap"
                style={{
                  paddingBottom: '0.6rem',
                  borderBottom: '1px solid var(--color-border)',
                  gap: '0.5rem',
                }}
              >
                <span style={{ fontSize: `var(${t.token})`, fontWeight: t.token === '--text-2xl' || t.token === '--text-xl' ? 700 : 500 }}>
                  {t.sample}
                </span>
                <span className="text-xs text-muted tabular" style={{ fontFamily: 'var(--font-mono)' }}>
                  {t.size}
                </span>
              </div>
            ))}
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Spacing Scale & Radii" subtitle="Consistent 4px rhythm across cards, tables, and layouts" />
          <CardBody className="stack">
            {SPACING.map((px) => (
              <div key={px} className="row" style={{ gap: '0.75rem' }}>
                <span className="text-xs text-muted tabular" style={{ width: 42, fontFamily: 'var(--font-mono)' }}>
                  {px}px
                </span>
                <div
                  style={{
                    height: 12,
                    width: `${Math.min(px * 4, 240)}px`,
                    maxWidth: '100%',
                    borderRadius: 4,
                    background: 'var(--color-primary)',
                  }}
                />
              </div>
            ))}
            <div className="row wrap" style={{ gap: '0.75rem', marginTop: '0.5rem', paddingTop: '0.75rem', borderTop: '1px solid var(--color-border)' }}>
              {['sm: 6px', 'md: 8px', 'lg: 12px', 'xl: 16px'].map((r) => (
                <div
                  key={r}
                  className="text-xs text-muted"
                  style={{
                    padding: '0.5rem 0.75rem',
                    border: '1px solid var(--color-border-strong)',
                    borderRadius: r.split(': ')[1],
                    background: 'var(--color-surface-subtle)',
                  }}
                >
                  radius-{r}
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>

      {/* 1. Button & 2. Status Tag */}
      <div className="grid-2">
        <Card>
          <CardHeader title="1. Button" subtitle="Primary, secondary, ghost, danger, and sizing variants" />
          <CardBody className="stack">
            <div className="row wrap" style={{ gap: '0.5rem' }}>
              <Button variant="primary" onClick={() => setClickedNote('Clicked Primary button')}>
                <Plus size={15} /> Primary
              </Button>
              <Button variant="secondary" onClick={() => setClickedNote('Clicked Secondary button')}>
                Secondary
              </Button>
              <Button variant="ghost" onClick={() => setClickedNote('Clicked Ghost button')}>
                Ghost
              </Button>
              <Button variant="danger" onClick={() => setClickedNote('Clicked Danger button')}>
                Danger
              </Button>
              <Button variant="primary" disabled>
                Disabled
              </Button>
            </div>
            <div className="row wrap" style={{ gap: '0.5rem' }}>
              <Button size="sm" variant="secondary">Small</Button>
              <Button size="md" variant="secondary">Medium</Button>
              <Button size="lg" variant="secondary">Large</Button>
            </div>
            {clickedNote && (
              <div className="text-xs text-muted">Last action: {clickedNote}</div>
            )}
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="2. Status Tag" subtitle="Semantic pills including Waiting on Client vs. Waiting on Us" />
          <CardBody className="stack">
            <div className="row wrap" style={{ gap: '0.45rem' }}>
              <WaitingTag owner="client" />
              <WaitingTag owner="team" />
            </div>
            <div className="row wrap" style={{ gap: '0.45rem' }}>
              <StatusTag label="In Progress" />
              <StatusTag label="At Risk" />
              <StatusTag label="Blocked" />
              <StatusTag label="Completed" />
              <StatusTag label="Not Started" />
            </div>
            <div className="row wrap" style={{ gap: '0.45rem' }}>
              <StatusTag label="Paid" />
              <StatusTag label="Pending" />
              <StatusTag label="Overdue" />
              <StatusTag label="Critical" />
              <StatusTag label="Negotiation" />
            </div>
          </CardBody>
        </Card>
      </div>

      {/* 3. Input / Select & 4. Tabs */}
      <div className="grid-2">
        <Card>
          <CardHeader title="3. Input & Dropdown" subtitle="Accessible labels, icon slots, hint & error states" />
          <CardBody className="stack">
            <Input
              label="Search workspace"
              placeholder="Type a client or project name..."
              icon={<Search size={15} />}
              value={demoInput}
              onChange={(e) => setDemoInput(e.target.value)}
            />
            <div className="grid-2">
              <Select
                label="Filter status"
                value={demoSelect}
                onChange={(e) => setDemoSelect(e.target.value)}
                options={[
                  { value: 'all', label: 'All Statuses' },
                  { value: 'blocked', label: 'Blocked' },
                  { value: 'active', label: 'In Progress' },
                ]}
              />
              <Input
                label="Validation state"
                defaultValue="invalid-email"
                error="Enter a valid work email."
              />
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="4. Tabs" subtitle="Segmented switchers with optional numeric counts" />
          <CardBody className="stack">
            <Tabs
              activeId={demoTab}
              onChange={setDemoTab}
              items={[
                { id: 'all', label: 'All Items', count: 12 },
                { id: 'client', label: 'Waiting on Client', count: 5 },
                { id: 'team', label: 'Waiting on Us', count: 7 },
              ]}
            />
            <div className="text-xs text-muted">
              Active tab id: <code style={{ fontFamily: 'var(--font-mono)' }}>{demoTab}</code>
            </div>
            <CardBody variant="compact" style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', background: 'var(--color-surface-subtle)' }}>
              <div className="text-xs font-semibold">5. Card Primitive</div>
              <div className="text-xs text-muted" style={{ marginTop: 2 }}>
                Bordered surface container with header, compact, flush, and interactive hover variants.
              </div>
            </CardBody>
          </CardBody>
        </Card>
      </div>

      {/* 6. Alerts */}
      <Card>
        <CardHeader title="6. Alert" subtitle="Contextual notices for calls, blockers, payments, and confirmations" />
        <CardBody className="stack-sm">
          <Alert variant="info" title="Upcoming client call">
            Call brief pulls live context from Projects, Finance, Hiring, and Sales.
          </Alert>
          <Alert variant="success" title="Payment received">
            INV-2404 from Krono Mobility (₹6,50,000) was settled on Dec 15.
          </Alert>
          <Alert variant="warning" title="Waiting on client">
            Festival Launch Reel V3 needs legal disclaimer copy before final export.
          </Alert>
          <Alert variant="danger" title="Overdue invoice">
            INV-2409 is 9 days past due. Follow up with Verma Botanics accounts payable.
          </Alert>
        </CardBody>
      </Card>

      {/* 7. Table Row & 8. Empty State */}
      <div className="grid-main-side">
        <Card>
          <CardHeader title="7. Table & Table Row" subtitle="Consistent hover states, tabular numbers, and mobile horizontal scroll" />
          <CardBody variant="flush">
            <DataTable
              rows={DEMO_ROWS}
              columns={[
                { key: 'item', label: 'Deliverable' },
                { key: 'owner', label: 'Responsibility', render: (r) => <WaitingTag owner={r.owner} /> },
                { key: 'status', label: 'Status', render: (r) => <StatusTag label={r.status} /> },
                { key: 'amount', label: 'Value', align: 'right', render: (r) => <span className="tabular font-medium">{r.amount}</span> },
              ]}
            />
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="8. Empty State" subtitle="Helpful recovery path when filters return zero results" />
          <CardBody variant="flush">
            <EmptyState
              icon={<Inbox size={20} />}
              title="No overdue items"
              description="Everything in this view is up to date. Adjust filters to inspect completed work."
              action={<Button variant="secondary" size="sm">Reset Filters</Button>}
            />
          </CardBody>
        </Card>
      </div>
    </>
  );
}
