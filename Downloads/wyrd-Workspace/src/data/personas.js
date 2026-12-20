export const ALL_MODULE_IDS = ['projects', 'clients', 'finance', 'hiring', 'sales'];

export const MODULE_META = [
  {
    id: 'projects',
    label: 'Projects',
    path: '/projects',
    description: 'Active deliverables, timelines, progress, and blockers.',
  },
  {
    id: 'clients',
    label: 'Clients',
    path: '/clients',
    description: 'Accounts, contacts, conversation history, and call prep.',
  },
  {
    id: 'finance',
    label: 'Finance',
    path: '/finance',
    description: 'Revenue trends, pending invoices, and overdue payments.',
  },
  {
    id: 'hiring',
    label: 'Hiring',
    path: '/hiring',
    description: 'Candidate pipeline, interview stages, and staffing updates.',
  },
  {
    id: 'sales',
    label: 'Sales',
    path: '/sales',
    description: 'Open leads, deal stages, follow-ups, and expansion revenue.',
  },
];

export const PERSONA_PRESETS = [
  {
    id: 'full',
    label: 'All 5 Modules (Lead)',
    name: 'Rohan Mehta',
    role: 'Account Director',
    description: 'Sees all five business modules across delivery, accounts, finance, hiring, and sales.',
    modules: ['projects', 'clients', 'finance', 'hiring', 'sales'],
  },
  {
    id: 'editor',
    label: 'Editor (Projects & Clients)',
    name: 'Meera Nair',
    role: 'Senior Video Editor',
    description: 'Official 2-module example: focused solely on active Projects and Client feedback.',
    modules: ['projects', 'clients'],
  },
  {
    id: 'revenue',
    label: 'Revenue (Finance & Sales)',
    name: 'Kabir Sen',
    role: 'Finance & Growth Lead',
    description: 'Tracks incoming revenue, overdue invoices, and open sales deals without delivery noise.',
    modules: ['finance', 'sales'],
  },
];
