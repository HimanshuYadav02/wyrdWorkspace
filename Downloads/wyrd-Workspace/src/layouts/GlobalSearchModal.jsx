import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import {
  clientsData,
  projectsData,
  invoicesData,
  candidatesData,
  salesLeadsData,
} from '../data/workspaceData';
import { useWorkspacePrefs } from '../hooks/useWorkspacePrefs';
import { formatCurrency } from '../utils/formatters';
import { Button, StatusTag } from '../components';

export function GlobalSearchModal({ open, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { isModuleEnabled } = useWorkspacePrefs();

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const items = [];

    if (isModuleEnabled('clients')) {
      clientsData.forEach((c) => {
        if (!q || `${c.name} ${c.company} ${c.industry}`.toLowerCase().includes(q)) {
          items.push({
            id: `c-${c.id}`,
            module: 'Client',
            title: c.company,
            subtitle: `${c.name} · ${c.status}`,
            href: `/clients/${c.id}/call`,
          });
        }
      });
    }
    if (isModuleEnabled('projects')) {
      projectsData.forEach((p) => {
        if (!q || `${p.title} ${p.manager} ${p.status}`.toLowerCase().includes(q)) {
          items.push({
            id: `p-${p.id}`,
            module: 'Project',
            title: p.title,
            subtitle: `${p.status} · Due ${p.deadline}`,
            href: '/projects',
          });
        }
      });
    }
    if (isModuleEnabled('finance')) {
      invoicesData.forEach((inv) => {
        if (!q || `${inv.id} ${inv.projectTitle} ${inv.status}`.toLowerCase().includes(q)) {
          items.push({
            id: `inv-${inv.id}`,
            module: 'Invoice',
            title: `${inv.id} — ${formatCurrency(inv.amount)}`,
            subtitle: `${inv.projectTitle} · ${inv.status}`,
            href: '/finance',
          });
        }
      });
    }
    if (isModuleEnabled('hiring')) {
      candidatesData.forEach((c) => {
        if (!q || `${c.name} ${c.role} ${c.stage}`.toLowerCase().includes(q)) {
          items.push({
            id: `cand-${c.id}`,
            module: 'Candidate',
            title: c.name,
            subtitle: `${c.role} · ${c.stage}`,
            href: '/hiring',
          });
        }
      });
    }
    if (isModuleEnabled('sales')) {
      salesLeadsData.forEach((l) => {
        if (!q || `${l.title} ${l.company} ${l.stage}`.toLowerCase().includes(q)) {
          items.push({
            id: `lead-${l.id}`,
            module: 'Deal',
            title: `${l.title} (${l.company})`,
            subtitle: `${formatCurrency(l.value)} · ${l.stage}`,
            href: '/sales',
          });
        }
      });
    }

    return items.slice(0, 12);
  }, [query, isModuleEnabled]);

  if (!open) return null;

  return (
    <div className="overlay-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Global search">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div
          className="row"
          style={{
            padding: '0.85rem 1rem',
            borderBottom: '1px solid var(--color-border)',
          }}
        >
          <Search size={17} className="text-muted" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a client, project, invoice, candidate, or deal..."
            style={{
              flex: 1,
              border: 'none',
              background: 'transparent',
              fontSize: 'var(--text-sm)',
              outline: 'none',
            }}
          />
          <Button variant="ghost" iconOnly onClick={onClose} aria-label="Close search">
            <X size={16} />
          </Button>
        </div>
        <div style={{ maxHeight: 380, overflowY: 'auto' }}>
          {results.length > 0 ? (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                className="action-row"
                style={{
                  width: '100%',
                  background: 'transparent',
                  border: 'none',
                  borderBottom: '1px solid var(--color-border)',
                  textAlign: 'left',
                  cursor: 'pointer',
                }}
                onClick={() => {
                  onClose();
                  navigate(item.href);
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div className="row" style={{ gap: '0.5rem' }}>
                    <StatusTag label={item.module} tone="primary" dot={false} />
                    <span className="text-sm font-semibold truncate">{item.title}</span>
                  </div>
                  <div className="text-xs text-muted" style={{ marginTop: 3 }}>
                    {item.subtitle}
                  </div>
                </div>
                <ArrowRight size={14} className="text-muted" style={{ flexShrink: 0 }} />
              </button>
            ))
          ) : (
            <div className="text-sm text-muted" style={{ padding: '2rem', textAlign: 'center' }}>
              No matching records across your enabled modules.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
