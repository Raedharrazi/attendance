import React from 'react';

const CONFIG = {
  present: { label: 'Present', cls: 'status-present' },
  absent:  { label: 'Absent',  cls: 'status-absent'  },
  late:    { label: 'Late',    cls: 'status-late'     },
  pending: { label: 'Pending', cls: 'status-pending'  },
  active:  { label: 'Active',  cls: 'status-present'  },
  inactive:{ label: 'Inactive',cls: 'status-absent'   },
};

export default function StatusBadge({ status, size = 'sm' }) {
  const cfg = CONFIG[status?.toLowerCase()] ?? CONFIG.pending;
  const sz  = size === 'xs' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs';
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full font-semibold tracking-wide ${sz} ${cfg.cls}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
      {cfg.label}
    </span>
  );
}
