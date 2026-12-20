import React, { createContext, useContext, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { ALL_MODULE_IDS, PERSONA_PRESETS } from '../data/personas';

const WorkspaceContext = createContext(null);

export function WorkspaceProvider({ children }) {
  const [personaId, setPersonaId] = useLocalStorage('wyrd.persona', 'full');
  const [enabledModules, setEnabledModules] = useLocalStorage('wyrd.modules', ALL_MODULE_IDS);
  const [readNotifIds, setReadNotifIds] = useLocalStorage('wyrd.readNotifs', []);

  const applyPersona = (nextPersonaId) => {
    setPersonaId(nextPersonaId);
    const preset = PERSONA_PRESETS.find((p) => p.id === nextPersonaId);
    if (preset) {
      setEnabledModules(preset.modules);
    }
  };

  const toggleModule = (moduleId) => {
    setEnabledModules((prev) => {
      const exists = prev.includes(moduleId);
      const next = exists ? prev.filter((id) => id !== moduleId) : [...prev, moduleId];
      // detect matching preset or custom
      const matched = PERSONA_PRESETS.find(
        (p) =>
          p.modules.length === next.length &&
          p.modules.every((m) => next.includes(m))
      );
      setPersonaId(matched ? matched.id : 'custom');
      return next;
    });
  };

  const markAllNotifsRead = (allIds) => {
    setReadNotifIds(allIds);
  };

  const activePersona = useMemo(() => {
    const preset = PERSONA_PRESETS.find((p) => p.id === personaId);
    if (preset) return preset;
    return {
      id: 'custom',
      label: 'Custom Workspace',
      name: 'Rohan Mehta',
      role: 'Custom Module Selection',
      description: `${enabledModules.length} of ${ALL_MODULE_IDS.length} modules visible.`,
      modules: enabledModules,
    };
  }, [personaId, enabledModules]);

  const isModuleEnabled = (moduleId) => enabledModules.includes(moduleId);

  const value = {
    personaId,
    activePersona,
    enabledModules,
    applyPersona,
    toggleModule,
    isModuleEnabled,
    readNotifIds,
    markAllNotifsRead,
  };

  return (
    <WorkspaceContext.Provider value={value}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspacePrefs() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error('useWorkspacePrefs must be used inside WorkspaceProvider');
  }
  return ctx;
}
