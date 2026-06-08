import React from 'react';
import { SkeletonLine } from './SkeletonLoader';

export default function ChartCard({ title, subtitle, action, loading = false, children, className = '' }) {
  return (
    <div className={`card ${className}`}>
      <div className="flex items-start justify-between mb-5">
        <div>
          {loading ? (
            <>
              <SkeletonLine w="w-36" h="h-5" className="mb-1.5" />
              <SkeletonLine w="w-24" h="h-4" />
            </>
          ) : (
            <>
              <h3 className="font-display font-semibold text-slate-900 text-base">{title}</h3>
              {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
            </>
          )}
        </div>
        {!loading && action && <div>{action}</div>}
      </div>

      {loading ? (
        <div className="skeleton rounded-xl w-full h-56" />
      ) : (
        children
      )}
    </div>
  );
}
