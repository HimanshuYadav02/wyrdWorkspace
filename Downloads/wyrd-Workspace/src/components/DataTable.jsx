import React from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { EmptyState } from './EmptyState';

export function TableRow({ onClick, children, className = '' }) {
  return (
    <tr
      className={`${onClick ? 'clickable' : ''} ${className}`}
      onClick={onClick}
    >
      {children}
    </tr>
  );
}

export function DataTable({
  columns = [],
  rows = [],
  keyField = 'id',
  sortConfig,
  onSort,
  onRowClick,
  emptyTitle,
  emptyDescription,
  emptyAction,
}) {
  if (!rows.length) {
    return (
      <EmptyState
        title={emptyTitle || 'No matching records'}
        description={emptyDescription || 'Adjust your search or filters to see results.'}
        action={emptyAction}
      />
    );
  }

  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((col) => {
              const isSorted = sortConfig?.key === col.key;
              return (
                <th
                  key={col.key}
                  className={col.sortable ? 'sortable' : ''}
                  style={{ width: col.width, textAlign: col.align || 'left' }}
                  onClick={() => col.sortable && onSort && onSort(col.key)}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      justifyContent: col.align === 'right' ? 'flex-end' : 'flex-start',
                    }}
                  >
                    {col.label}
                    {col.sortable &&
                      (isSorted ? (
                        sortConfig.direction === 'asc' ? (
                          <ArrowUp size={12} />
                        ) : (
                          <ArrowDown size={12} />
                        )
                      ) : (
                        <ArrowUpDown size={12} style={{ opacity: 0.45 }} />
                      ))}
                  </span>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <TableRow
              key={row[keyField]}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
            >
              {columns.map((col) => (
                <td key={col.key} style={{ textAlign: col.align || 'left' }}>
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </TableRow>
          ))}
        </tbody>
      </table>
    </div>
  );
}
