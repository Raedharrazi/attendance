import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function StatCard({
  icon: Icon,
  iconBg = 'bg-brand-50',
  iconColor = 'text-brand-600',
  label,
  value,
  trend,        // { value: "+5%", direction: "up" | "down" | "neutral" }
  loading = false,
  accent,       // Optional left-border color class e.g. "border-l-brand-500"
}) {
  if (loading) {
    return (
      <div className="card card-hover">
        <div className="skeleton w-10 h-10 rounded-xl mb-4" />
        <div className="skeleton w-1/2 h-8 rounded-lg mb-2" />
        <div className="skeleton w-2/3 h-4 rounded-md" />
      </div>
    );
  }

  const trendColor = {
    up:      'text-emerald-600 bg-emerald-50',
    down:    'text-red-500 bg-red-50',
    neutral: 'text-slate-500 bg-slate-100',
  }[trend?.direction ?? 'neutral'];

  const TrendIcon = { up: TrendingUp, down: TrendingDown, neutral: Minus }[trend?.direction ?? 'neutral'];

  return (
    <div className={`card card-hover relative overflow-hidden ${accent ? `border-l-4 ${accent}` : ''}`}>
      {/* Subtle background blob */}
      <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-[0.06] ${iconBg}`} />

      <div className="flex items-start justify-between mb-3">
        <div className={`p-2.5 rounded-xl ${iconBg}`}>
          <Icon size={18} className={iconColor} />
        </div>
        {trend && (
          <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${trendColor}`}>
            <TrendIcon size={11} />
            {trend.value}
          </span>
        )}
      </div>

      <div>
        <p className="text-3xl font-display font-bold text-slate-900 tracking-tight">{value}</p>
        <p className="text-sm text-slate-500 mt-1 font-medium">{label}</p>
      </div>
    </div>
  );
}
