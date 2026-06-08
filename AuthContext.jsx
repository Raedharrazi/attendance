import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Users, Clock, BarChart3, Settings,
  ChevronLeft, ChevronRight, Wifi, LogOut,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const NAV = [
  { to: '/',          icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/employees', icon: Users,           label: 'Employees' },
  { to: '/pending',   icon: Clock,           label: 'Pending',   badge: true },
  { to: '/analytics', icon: BarChart3,       label: 'Analytics' },
  { to: '/settings',  icon: Settings,        label: 'Settings'  },
];

export default function Sidebar({ pendingCount = 0 }) {
  const [collapsed, setCollapsed] = useState(false);
  const { logout } = useAuth();
  const location = useLocation();

  return (
    <aside
      className={`fixed left-0 top-0 h-full z-30 flex flex-col sidebar-transition
                  bg-navy-900 text-white select-none
                  ${collapsed ? 'w-[64px]' : 'w-[220px]'}`}
      style={{ boxShadow: '4px 0 32px rgba(0,0,0,0.2)' }}
    >
      {/* Logo */}
      <div className={`flex items-center gap-3 px-4 h-16 border-b border-white/5 shrink-0`}>
        <div className="w-8 h-8 rounded-xl bg-brand-600 flex items-center justify-center shrink-0">
          <Wifi size={15} className="text-white" />
        </div>
        {!collapsed && (
          <span className="font-display font-bold text-[15px] tracking-tight text-white truncate">
            AttendIQ
          </span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
        {!collapsed && (
          <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest px-2 pt-2 pb-1.5">
            Menu
          </p>
        )}
        {NAV.map(({ to, icon: Icon, label, badge }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `relative flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-sm font-medium
               transition-all duration-150 group
               ${isActive
                 ? 'bg-brand-600 text-white shadow-lg shadow-brand-900/30'
                 : 'text-slate-400 hover:text-white hover:bg-white/8'
               }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={16} className={`shrink-0 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'}`} />
                {!collapsed && (
                  <span className="truncate">{label}</span>
                )}
                {!collapsed && badge && pendingCount > 0 && (
                  <span className="ml-auto text-[10px] font-bold bg-amber-500 text-white rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                    {pendingCount > 9 ? '9+' : pendingCount}
                  </span>
                )}
                {collapsed && badge && pendingCount > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-amber-500 rounded-full" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-white/5 p-2 space-y-0.5">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-sm font-medium
                     text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-150"
        >
          <LogOut size={16} className="shrink-0" />
          {!collapsed && <span>Sign Out</span>}
        </button>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(c => !c)}
          className="w-full flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-sm font-medium
                     text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-all duration-150"
        >
          {collapsed
            ? <ChevronRight size={15} className="shrink-0" />
            : <><ChevronLeft size={15} className="shrink-0" /><span>Collapse</span></>
          }
        </button>
      </div>
    </aside>
  );
}
