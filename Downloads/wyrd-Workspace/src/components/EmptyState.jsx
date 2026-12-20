import React from 'react';
import { Inbox } from 'lucide-react';

export function EmptyState({
  icon,
  title = 'Nothing here yet',
  description = 'Try adjusting your filters or search query to see matching records.',
  action,
}) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">{icon || <Inbox size={20} />}</div>
      <div className="empty-state-title">{title}</div>
      <div className="empty-state-desc">{description}</div>
      {action && <div style={{ marginTop: '0.25rem' }}>{action}</div>}
    </div>
  );
}
