import React from 'react';

const PALETTE = ['#0D7377', '#1D4ED8', '#0F766E', '#4338CA', '#0369A1', '#B45309', '#6D28D9'];

export function Avatar({ name = '?', size = 32, color }) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');

  const idx = name.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % PALETTE.length;
  const bg = color || PALETTE[idx];

  return (
    <span
      className="avatar"
      style={{
        width: size,
        height: size,
        background: bg,
        fontSize: Math.max(10, Math.round(size * 0.36)),
      }}
      title={name}
      aria-label={name}
    >
      {initials}
    </span>
  );
}

export function ProgressBar({ value = 0, tone = 'primary' }) {
  const clamped = Math.max(0, Math.min(100, value));
  const colorMap = {
    primary: 'var(--color-primary)',
    success: 'var(--color-success)',
    warning: 'var(--color-warning)',
    danger: 'var(--color-danger)',
    info: 'var(--color-info)',
  };
  return (
    <div className="progress-track" role="progressbar" aria-valuenow={clamped} aria-valuemin={0} aria-valuemax={100}>
      <div
        className="progress-fill"
        style={{
          width: `${clamped}%`,
          background: colorMap[tone] || colorMap.primary,
        }}
      />
    </div>
  );
}
