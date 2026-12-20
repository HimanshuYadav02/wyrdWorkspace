import React from 'react';

export function Card({ interactive = false, className = '', children, ...props }) {
  return (
    <div
      className={`card ${interactive ? 'card-interactive' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action, icon }) {
  return (
    <div className="card-header">
      <div style={{ minWidth: 0 }}>
        <div className="card-title">
          {icon}
          <span>{title}</span>
        </div>
        {subtitle && <div className="card-subtitle">{subtitle}</div>}
      </div>
      {action && <div style={{ flexShrink: 0 }}>{action}</div>}
    </div>
  );
}

export function CardBody({ variant = 'default', className = '', children, ...props }) {
  const variantClass =
    variant === 'compact'
      ? 'card-body-compact'
      : variant === 'flush'
        ? 'card-body-flush'
        : 'card-body';
  return (
    <div className={`${variantClass} ${className}`} {...props}>
      {children}
    </div>
  );
}
