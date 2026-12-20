import React from 'react';
import { Sun, Moon, Check, RotateCcw } from 'lucide-react';
import {
  Card,
  CardHeader,
  CardBody,
  Button,
  StatusTag,
  Alert,
} from '../components';
import { useWorkspacePrefs } from '../hooks/useWorkspacePrefs';
import { useTheme } from '../hooks/useTheme';
import { ALL_MODULE_IDS, MODULE_META, PERSONA_PRESETS } from '../data/personas';

export function SettingsPage() {
  const {
    personaId,
    enabledModules,
    applyPersona,
    toggleModule,
  } = useWorkspacePrefs();
  const { theme, setTheme } = useTheme();

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-eyebrow">Personalization</div>
          <h1 className="page-title">Settings & Module Visibility</h1>
          <p className="page-subtitle">
            Demonstrate how Wyrd Workspace adapts for different employees. Changes persist in
            localStorage and update the sidebar immediately.
          </p>
        </div>
        <Button variant="secondary" size="sm" onClick={() => applyPersona('full')}>
          <RotateCcw size={14} />
          Reset to All 5 Apps
        </Button>
      </div>

      <Alert variant="info" title="Frontend Role Demo">
        This demonstrates personalized navigation (for example, an Editor who only sees Projects &
        Clients). It is a client-side UX demonstration, not backend authorization.
      </Alert>

      {/* Preset Personas */}
      <Card>
        <CardHeader
          title="Employee View Presets"
          subtitle="Switch instantly between realistic employee setups."
        />
        <CardBody>
          <div className="grid-3">
            {PERSONA_PRESETS.map((preset) => {
              const isSelected = personaId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPersona(preset.id)}
                  className="card card-interactive"
                  style={{
                    textAlign: 'left',
                    padding: '1rem',
                    cursor: 'pointer',
                    borderColor: isSelected ? 'var(--color-primary)' : 'var(--color-border)',
                    background: isSelected ? 'var(--color-primary-soft)' : 'var(--color-surface)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem',
                  }}
                >
                  <div className="row-between">
                    <span className="text-sm font-semibold">{preset.label}</span>
                    {isSelected && (
                      <span
                        className="row"
                        style={{
                          width: 20,
                          height: 20,
                          borderRadius: '50%',
                          background: 'var(--color-primary)',
                          color: 'var(--color-primary-contrast)',
                          justifyContent: 'center',
                        }}
                      >
                        <Check size={12} />
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-muted">{preset.description}</div>
                  <div className="row wrap" style={{ gap: '0.35rem', marginTop: '0.25rem' }}>
                    {preset.modules.map((m) => (
                      <StatusTag
                        key={m}
                        label={MODULE_META.find((meta) => meta.id === m)?.label || m}
                        tone={isSelected ? 'primary' : 'neutral'}
                        dot={false}
                      />
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </CardBody>
      </Card>

      {/* Individual Module Toggles */}
      <Card>
        <CardHeader
          title="Customize Visible Modules"
          subtitle={`Home is always visible. ${enabledModules.length} of ${ALL_MODULE_IDS.length} apps enabled.`}
        />
        <CardBody variant="flush">
          <div className="action-row">
            <div>
              <div className="row" style={{ gap: '0.5rem' }}>
                <span className="text-sm font-semibold">Home</span>
                <StatusTag label="Always On" tone="success" dot={false} />
              </div>
              <div className="text-xs text-muted" style={{ marginTop: 2 }}>
                Unified daily attention dashboard across all enabled apps.
              </div>
            </div>
            <label className="switch" aria-label="Home always enabled">
              <input type="checkbox" checked readOnly disabled />
              <span className="switch-track" />
            </label>
          </div>

          {MODULE_META.map((mod) => {
            const checked = enabledModules.includes(mod.id);
            return (
              <div key={mod.id} className="action-row">
                <div>
                  <div className="text-sm font-semibold">{mod.label}</div>
                  <div className="text-xs text-muted" style={{ marginTop: 2 }}>
                    {mod.description}
                  </div>
                </div>
                <label className="switch" aria-label={`Toggle ${mod.label} module`}>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleModule(mod.id)}
                  />
                  <span className="switch-track" />
                </label>
              </div>
            );
          })}
        </CardBody>
      </Card>

      {/* Appearance */}
      <Card>
        <CardHeader title="Appearance" subtitle="Choose light or dark workspace theme." />
        <CardBody>
          <div className="row wrap" style={{ gap: '0.75rem' }}>
            <Button
              variant={theme === 'light' ? 'primary' : 'secondary'}
              onClick={() => setTheme('light')}
            >
              <Sun size={15} />
              Light Theme
            </Button>
            <Button
              variant={theme === 'dark' ? 'primary' : 'secondary'}
              onClick={() => setTheme('dark')}
            >
              <Moon size={15} />
              Dark Theme
            </Button>
          </div>
        </CardBody>
      </Card>
    </>
  );
}
