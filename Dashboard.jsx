import React from 'react';

export function SkeletonLine({ w = 'w-full', h = 'h-4', className = '' }) {
  return (
    <div className={`skeleton rounded-lg ${w} ${h} ${className}`} />
  );
}

export function SkeletonCard({ className = '' }) {
  return (
    <div className={`card ${className}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="skeleton w-10 h-10 rounded-xl" />
        <div className="skeleton w-16 h-5 rounded-lg" />
      </div>
      <SkeletonLine w="w-1/2" h="h-8" className="mb-2" />
      <SkeletonLine w="w-2/3" h="h-4" />
    </div>
  );
}

export function SkeletonTableRow({ cols = 5 }) {
  return (
    <tr className="border-b border-slate-50">
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} className="px-4 py-3.5">
          <div className={`skeleton rounded-md h-4 ${i === 0 ? 'w-32' : 'w-20'}`} />
        </td>
      ))}
    </tr>
  );
}

export function SkeletonTable({ rows = 5, cols = 5 }) {
  return (
    <div className="card p-0 overflow-hidden">
      <div className="p-5 border-b border-slate-100">
        <div className="flex items-center justify-between">
          <SkeletonLine w="w-32" h="h-6" />
          <div className="flex gap-2">
            <SkeletonLine w="w-48" h="h-9" className="rounded-xl" />
            <SkeletonLine w="w-28" h="h-9" className="rounded-xl" />
          </div>
        </div>
      </div>
      <table className="w-full">
        <tbody>
          {Array.from({ length: rows }).map((_, i) => (
            <SkeletonTableRow key={i} cols={cols} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function SkeletonLoader({ variant = 'card', ...props }) {
  if (variant === 'table') return <SkeletonTable {...props} />;
  if (variant === 'card')  return <SkeletonCard  {...props} />;
  return <SkeletonLine {...props} />;
}
