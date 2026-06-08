@tailwind base;
@tailwind components;
@tailwind utilities;

/* ─── Global Resets ──────────────────────────────────────── */
*, *::before, *::after { box-sizing: border-box; }

body {
  margin: 0;
  font-family: 'Plus Jakarta Sans', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background-color: #f1f5f9;
  color: #0f172a;
}

/* ─── Scrollbar Styling ──────────────────────────────────── */
::-webkit-scrollbar { width: 5px; height: 5px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 99px; }
::-webkit-scrollbar-thumb:hover { background: #94a3b8; }

/* ─── Shimmer Skeleton ───────────────────────────────────── */
.skeleton {
  background: linear-gradient(
    90deg,
    #f1f5f9 25%,
    #e2e8f0 37%,
    #f1f5f9 63%
  );
  background-size: 600px 100%;
  animation: shimmer 1.8s infinite linear;
}

/* ─── Sidebar transition ─────────────────────────────────── */
.sidebar-transition {
  transition: width 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

/* ─── Chart tooltip ──────────────────────────────────────── */
.recharts-tooltip-wrapper .recharts-default-tooltip {
  border: 1px solid #e2e8f0 !important;
  border-radius: 12px !important;
  box-shadow: 0 4px 24px rgba(0,0,0,0.08) !important;
  font-family: 'Plus Jakarta Sans', sans-serif !important;
}

/* ─── Custom focus ring ──────────────────────────────────── */
.focus-ring:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
}

/* ─── Status badge glow ──────────────────────────────────── */
.status-present { color: #16a34a; background: #f0fdf4; border: 1px solid #bbf7d0; }
.status-absent  { color: #dc2626; background: #fff1f2; border: 1px solid #fecdd3; }
.status-late    { color: #d97706; background: #fffbeb; border: 1px solid #fde68a; }
.status-pending { color: #7c3aed; background: #f5f3ff; border: 1px solid #ddd6fe; }

/* ─── Toast animation ────────────────────────────────────── */
.toast-enter {
  animation: slideInRight 0.3s ease-out forwards;
}
.toast-exit {
  animation: slideInRight 0.3s ease-in reverse forwards;
}

/* ─── Table row hover ────────────────────────────────────── */
.table-row-hover:hover {
  background-color: #f8fafc;
  transition: background-color 0.15s ease;
}

/* ─── Modal backdrop ─────────────────────────────────────── */
.modal-backdrop {
  backdrop-filter: blur(4px);
  background: rgba(15, 23, 42, 0.45);
}

/* ─── Input base ─────────────────────────────────────────── */
.input-base {
  @apply w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800
         bg-white placeholder-slate-400
         focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100
         transition-all duration-200;
}

/* ─── Button variants ────────────────────────────────────── */
.btn-primary {
  @apply inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 text-white
         text-sm font-semibold
         hover:bg-brand-700 active:scale-95
         transition-all duration-150 shadow-sm;
}

.btn-secondary {
  @apply inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-slate-700
         text-sm font-medium border border-slate-200
         hover:bg-slate-50 active:scale-95
         transition-all duration-150 shadow-sm;
}

.btn-danger {
  @apply inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 text-white
         text-sm font-semibold
         hover:bg-red-700 active:scale-95
         transition-all duration-150;
}

.btn-success {
  @apply inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white
         text-sm font-semibold
         hover:bg-emerald-700 active:scale-95
         transition-all duration-150;
}

/* ─── Card base ──────────────────────────────────────────── */
.card {
  @apply bg-white rounded-2xl shadow-card border border-slate-100/80 p-6;
}

.card-hover {
  @apply transition-all duration-200 hover:shadow-card-hover hover:-translate-y-0.5;
}
