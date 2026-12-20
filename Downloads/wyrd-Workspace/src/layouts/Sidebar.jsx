import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  Home,
  FolderKanban,
  Building2,
  Wallet,
  UserPlus,
  TrendingUp,
  Palette,
  Settings,
  PhoneCall,
  X,
} from 'lucide-react';
import { useWorkspacePrefs } from '../hooks/useWorkspacePrefs';
import {
  projectsData,
  clientsData,
  invoicesData,
  candidatesData,
  salesLeadsData,
} from '../data/workspaceData';
import { Button } from '../components';

const MODULE_ITEMS = [
  {
    id: 'projects',
    label: 'Projects',
    to: '/projects',
    icon: FolderKanban,
    count: projectsData.filter((p) => p.status !== 'Completed').length,
  },
  {
    id: 'clients',
    label: 'Clients',
    to: '/clients',
    icon: Building2,
    count: clientsData.length,
  },
  {
    id: 'finance',
    label: 'Finance',
    to: '/finance',
    icon: Wallet,
    count: invoicesData.filter((i) => i.status === 'Overdue' || i.status === 'Pending').length,
  },
  {
    id: 'hiring',
    label: 'Hiring',
    to: '/hiring',
    icon: UserPlus,
    count: candidatesData.length,
  },
  {
    id: 'sales',
    label: 'Sales',
    to: '/sales',
    icon: TrendingUp,
    count: salesLeadsData.length,
  },
];

export function Sidebar({ mobileOpen, onCloseMobile }) {
  const { activePersona, enabledModules, isModuleEnabled } = useWorkspacePrefs();

  const visibleModules = MODULE_ITEMS.filter((item) => isModuleEnabled(item.id));

  return (
    <>
      <div
        className={`sidebar-mobile-backdrop ${mobileOpen ? 'open' : ''}`}
        onClick={onCloseMobile}
        aria-hidden="true"
      />
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`} aria-label="Main navigation">
        <div className="sidebar-brand">
          <Link to="/" className="brand-mark" onClick={onCloseMobile}>
            <span className="brand-icon" aria-hidden="true">W</span>
            <div>
              <div className="brand-name">Wyrd Workspace</div>
              <div className="brand-tagline">Five apps, one home</div>
            </div>
          </Link>
          <Button
            variant="ghost"
            iconOnly
            className="mobile-menu-btn"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
          >
            <X size={18} />
          </Button>
        </div>

        <nav className="sidebar-scroll">
          <div>
            <div className="nav-section-label">Workspace</div>
            <div className="nav-list">
              <NavLink
                to="/"
                end
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                onClick={onCloseMobile}
              >
                <span className="nav-item-left">
                  <Home size={16} />
                  <span>Home</span>
                </span>
              </NavLink>

              <NavLink
                to="/clients/c-nykaa/call"
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                onClick={onCloseMobile}
              >
                <span className="nav-item-left">
                  <PhoneCall size={16} />
                  <span>Before the Call</span>
                </span>
                <span className="nav-badge" style={{ color: 'var(--color-danger)' }}>10m</span>
              </NavLink>
            </div>
          </div>

          <div>
            <div className="nav-section-label">
              Apps ({visibleModules.length} of 5)
            </div>
            <div className="nav-list">
              {visibleModules.length > 0 ? (
                visibleModules.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.id}
                      to={item.to}
                      className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                      onClick={onCloseMobile}
                    >
                      <span className="nav-item-left">
                        <Icon size={16} />
                        <span>{item.label}</span>
                      </span>
                      <span className="nav-badge">{item.count}</span>
                    </NavLink>
                  );
                })
              ) : (
                <div
                  className="text-xs text-muted"
                  style={{ padding: '0.5rem 0.65rem', lineHeight: 1.45 }}
                >
                  All modules hidden. Enable apps in Settings.
                </div>
              )}
            </div>
          </div>

          <div>
            <div className="nav-section-label">System</div>
            <div className="nav-list">
              <NavLink
                to="/design-system"
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                onClick={onCloseMobile}
              >
                <span className="nav-item-left">
                  <Palette size={16} />
                  <span>Design System</span>
                </span>
              </NavLink>
              <NavLink
                to="/settings"
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                onClick={onCloseMobile}
              >
                <span className="nav-item-left">
                  <Settings size={16} />
                  <span>Settings</span>
                </span>
              </NavLink>
            </div>
          </div>
        </nav>

        <div className="sidebar-footer">
          <div className="persona-card">
            <div className="persona-card-top">
              <span>Viewing as</span>
              <span className="tabular">{enabledModules.length}/5 apps</span>
            </div>
            <div className="persona-card-name">{activePersona.name}</div>
            <div className="text-xs text-muted">{activePersona.role}</div>
          </div>
        </div>
      </aside>
    </>
  );
}
