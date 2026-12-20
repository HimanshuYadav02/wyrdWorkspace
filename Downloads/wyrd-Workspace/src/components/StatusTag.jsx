import React from 'react';

const STATUS_TONE_MAP = {
  // Projects
  'In Progress': 'info',
  'At Risk': 'warning',
  Blocked: 'danger',
  Completed: 'success',
  'Not Started': 'neutral',

  // Invoices
  Paid: 'success',
  Pending: 'warning',
  Overdue: 'danger',
  Draft: 'neutral',

  // Hiring
  Applied: 'neutral',
  Screening: 'info',
  'Technical Round': 'primary',
  'Final Interview': 'warning',
  Offer: 'success',
  Active: 'info',
  'On Hold': 'warning',
  Hired: 'success',
  Declined: 'neutral',

  // Sales
  Qualified: 'info',
  Proposal: 'primary',
  Negotiation: 'warning',
  'Closed Won': 'success',
  'Closed Lost': 'danger',
  Lead: 'neutral',

  // Priority
  Critical: 'danger',
  High: 'warning',
  Medium: 'info',
  Low: 'neutral',

  // Clients
  Healthy: 'success',
  'Needs Attention': 'warning',
  'At Risk Client': 'danger',
  Onboarding: 'info',

  // Responsibility (Core Requirement)
  'Waiting on Client': 'client',
  'Waiting on Us': 'team',
};

export function StatusTag({ label, tone, dot = true, className = '' }) {
  const resolvedTone = tone || STATUS_TONE_MAP[label] || 'neutral';
  return (
    <span className={`tag tag-${resolvedTone} ${className}`}>
      {dot && <span className="tag-dot" aria-hidden="true" />}
      {label}
    </span>
  );
}

export function WaitingTag({ owner }) {
  const isClient = owner === 'client';
  return (
    <StatusTag
      label={isClient ? 'Waiting on Client' : 'Waiting on Us'}
      tone={isClient ? 'client' : 'team'}
    />
  );
}
