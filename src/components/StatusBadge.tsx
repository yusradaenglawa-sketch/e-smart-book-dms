import React from 'react';
import { DriverStatus } from '../types';
import { STATUS_STYLE } from '../data/mockData';

interface StatusBadgeProps {
  status: DriverStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const s = STATUS_STYLE[status] || STATUS_STYLE["Belum Mulai"];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium"
      style={{ background: s.bg, color: s.fg }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: s.dot }} />
      {status}
    </span>
  );
};
