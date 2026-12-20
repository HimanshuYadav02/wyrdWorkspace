import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Menu,
  Search,
  Bell,
  Sun,
  Moon,
  CheckCheck,
  Users,
} from 'lucide-react';
import { useWorkspacePrefs } from '../hooks/useWorkspacePrefs';
import { PERSONA_PRESETS } from '../data/personas';
import { notificationsData } from '../data/workspaceData';
import { Avatar, Button } from '../components';

export function Topbar({ theme, onToggleTheme, onOpenMobileMenu, onOpenSearch }) {
  const navigate = useNavigate();
  const {
    personaId,
    activePersona,
    applyPersona,
    isModuleEnabled,
    readNotifIds,
    markAllNotifsRead,
  } = useWorkspacePrefs();

  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const visibleNotifs = notificationsData.filter((n) => isModuleEnabled(n.module));
  const unreadCount = visibleNotifs.filter((n) => !readNotifIds.includes(n.id)).length;

  return (
    <header className="topbar">
      <div className="topbar-left">
        <Button
          variant="ghost"
          iconOnly
          className="mobile-menu-btn"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
        >
          <Menu size={19} />
        </Button>

        <button
          type="button"
          className="search-trigger"
          onClick={onOpenSearch}
          aria-label="Search across workspace"
        >
          <span className="row" style={{ minWidth: 0 }}>
            <Search size={15} />
            <span className="search-trigger-text truncate">
              Search projects, clients, invoices, deals...
            </span>
          </span>
          <span className="search-kbd">Ctrl K</span>
        </button>
      </div>

      <div className="topbar-right">
        <div className="persona-select-wrap">
          <span className="persona-select-label text-xs text-muted row" style={{ gap: '0.25rem' }}>
            <Users size={13} />
            Role:
          </span>
          <select
            aria-label="Switch employee view"
            className="persona-select"
            value={personaId === 'custom' ? 'custom' : personaId}
            onChange={(e) => {
              if (e.target.value !== 'custom') {
                applyPersona(e.target.value);
              }
            }}
          >
            {PERSONA_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
            {personaId === 'custom' && <option value="custom">Custom Selection</option>}
          </select>
        </div>

        <Button
          variant="ghost"
          iconOnly
          onClick={onToggleTheme}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        >
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </Button>

        <div className="notif-wrap" ref={notifRef}>
          <Button
            variant="ghost"
            iconOnly
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-label="Notifications"
          >
            <Bell size={17} />
            {unreadCount > 0 && <span className="notif-dot" />}
          </Button>

          {notifOpen && (
            <div className="popover" role="dialog" aria-label="Notifications panel">
              <div
                className="row-between"
                style={{
                  padding: '0.75rem 1rem',
                  borderBottom: '1px solid var(--color-border)',
                }}
              >
                <span className="text-sm font-semibold">
                  Notifications {unreadCount > 0 ? `(${unreadCount})` : ''}
                </span>
                {visibleNotifs.length > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => markAllNotifsRead(notificationsData.map((n) => n.id))}
                  >
                    <CheckCheck size={13} />
                    Mark read
                  </Button>
                )}
              </div>
              <div style={{ maxHeight: 320, overflowY: 'auto' }}>
                {visibleNotifs.length > 0 ? (
                  visibleNotifs.map((n) => {
                    const isUnread = !readNotifIds.includes(n.id);
                    return (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => {
                          setNotifOpen(false);
                          navigate(n.href);
                        }}
                        className="action-row"
                        style={{
                          width: '100%',
                          background: isUnread ? 'var(--color-primary-soft)' : 'transparent',
                          border: 'none',
                          borderBottom: '1px solid var(--color-border)',
                          textAlign: 'left',
                          cursor: 'pointer',
                        }}
                      >
                        <div style={{ minWidth: 0 }}>
                          <div className="text-sm font-semibold">{n.title}</div>
                          <div className="text-xs text-muted" style={{ marginTop: 2 }}>
                            {n.detail}
                          </div>
                        </div>
                        <span className="text-xs text-muted" style={{ flexShrink: 0 }}>
                          {n.time}
                        </span>
                      </button>
                    );
                  })
                ) : (
                  <div className="text-sm text-muted" style={{ padding: '1.25rem', textAlign: 'center' }}>
                    No notifications for your currently enabled modules.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <Avatar name={activePersona.name} size={32} />
      </div>
    </header>
  );
}
