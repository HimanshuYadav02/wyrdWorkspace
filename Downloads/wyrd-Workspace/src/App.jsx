import React from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { WorkspaceProvider, useWorkspacePrefs } from './hooks/useWorkspacePrefs';
import { AppLayout } from './layouts/AppLayout';
import { HomePage } from './pages/HomePage';
import { ClientCallPage } from './pages/ClientCallPage';
import { DesignSystemPage } from './pages/DesignSystemPage';
import { SettingsPage } from './pages/SettingsPage';
import { ProjectsPage } from './modules/projects/ProjectsPage';
import { ClientsPage } from './modules/clients/ClientsPage';
import { FinancePage } from './modules/finance/FinancePage';
import { HiringPage } from './modules/hiring/HiringPage';
import { SalesPage } from './modules/sales/SalesPage';
import { Card, EmptyState, Button } from './components';

function ModuleGate({ moduleId, label, children }) {
  const { isModuleEnabled } = useWorkspacePrefs();
  if (isModuleEnabled(moduleId)) return children;

  return (
    <Card>
      <EmptyState
        icon={<Lock size={20} />}
        title={`${label} is hidden for this employee view`}
        description={`This workspace persona does not have ${label} enabled in the sidebar. Switch roles or customize visible apps in Settings.`}
        action={
          <div className="row">
            <Link to="/settings">
              <Button variant="primary">Customize Modules</Button>
            </Link>
            <Link to="/">
              <Button variant="secondary">Back to Home</Button>
            </Link>
          </div>
        }
      />
    </Card>
  );
}

export default function App() {
  return (
    <WorkspaceProvider>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/clients/:clientId/call" element={<ClientCallPage />} />
          <Route path="/call-prep" element={<Navigate to="/clients/c-nykaa/call" replace />} />
          <Route
            path="/projects"
            element={
              <ModuleGate moduleId="projects" label="Projects">
                <ProjectsPage />
              </ModuleGate>
            }
          />
          <Route
            path="/clients"
            element={
              <ModuleGate moduleId="clients" label="Clients">
                <ClientsPage />
              </ModuleGate>
            }
          />
          <Route
            path="/finance"
            element={
              <ModuleGate moduleId="finance" label="Finance">
                <FinancePage />
              </ModuleGate>
            }
          />
          <Route
            path="/hiring"
            element={
              <ModuleGate moduleId="hiring" label="Hiring">
                <HiringPage />
              </ModuleGate>
            }
          />
          <Route
            path="/sales"
            element={
              <ModuleGate moduleId="sales" label="Sales">
                <SalesPage />
              </ModuleGate>
            }
          />
          <Route path="/design-system" element={<DesignSystemPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </WorkspaceProvider>
  );
}
