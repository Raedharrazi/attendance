import React from 'react';

const COLORS = [
  ['bg-blue-100 text-blue-700', 'bg-blue-600'],
  ['bg-violet-100 text-violet-700', 'bg-violet-600'],
  ['bg-emerald-100 text-emerald-700', 'bg-emerald-600'],
  ['bg-amber-100 text-amber-700', 'bg-amber-600'],
  ['bg-rose-100 text-rose-700', 'bg-rose-600'],
  ['bg-cyan-100 text-cyan-700', 'bg-cyan-600'],
  ['bg-indigo-100 text-indigo-700', 'bg-indigo-600'],
  ['bg-teal-100 text-teal-700', 'bg-teal-600'],
];

function hashColor(name = '') {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = name.charCodeAt(i) + ((h << 5) - h);
  return COLORS[Math.abs(h) % COLORS.length];
}

function initials(name = '') {
  return name.trim().split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
}

const SIZES = {
  xs: 'w-6 h-6 text-[9px]',
  sm: 'w-8 h-8 text-xs',
  md: 'w-9 h-9 text-sm',
  lg: 'w-11 h-11 text-base',
  xl: 'w-14 h-14 text-lg',
};

export default function Avatar({ name, size = 'md' }) {
  const [light] = hashColor(name);
  return (
    <div className={`rounded-full font-semibold flex items-center justify-center shrink-0 ${SIZES[size]} ${light}`}>
      {initials(name)}
    </div>
  );
}
