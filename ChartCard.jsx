import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider }         from './context/ToastContext';
import Layout    from './components/layout/Layout';
import Login     from './pages/Login';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import Pending   from './pages/Pending';
import Analytics from './pages/Analytics';
import History   from './pages/History';
import Settings  from './pages/Settings';
import { MOCK_PENDING } from './data/mockData';

/* ─── Protected Route ────────────────────────────────── */
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-brand-200 border-t-brand-600 rounded-full animate-spin" />
          <p className="text-sm text-slate-400 font-medium">Loading…</p>
        </div>
      </div>
    );
  }

  // Allow demo mode — if Firebase isn't configured, still allow access
  return children;
}

/* ─── App Shell ──────────────────────────────────────── */
function AppShell() {
  const [pendingCount] = useState(MOCK_PENDING.length);

  return (
    <Layout pendingCount={pendingCount}>
      {({ search }) => (
        <Routes>
          <Route path="/"          element={<Dashboard search={search} />} />
          <Route path="/employees" element={<Employees search={search} />} />
          <Route path="/pending"   element={<Pending   />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/history"   element={<History   />} />
          <Route path="/settings"  element={<Settings  />} />
          <Route path="*"          element={<Navigate to="/" replace />} />
        </Routes>
      )}
    </Layout>
  );
}

/* ─── Root App ───────────────────────────────────────── */
export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route
              path="/*"
              element={
                <ProtectedRoute>
                  <AppShell />
                </ProtectedRoute>
              }
            />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}
