import React, { useState } from 'react';
import { format } from 'date-fns';
import { Search, Bell, ChevronDown, Calendar } from 'lucide-react';
import Avatar from '../ui/Avatar';
import { useAuth } from '../../context/AuthContext';

export default function Topbar({ onSearch, pendingCount = 0 }) {
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, logout } = useAuth();
  const today = format(new Date(), 'EEEE, MMMM d yyyy');

  const displayName = user?.displayName || user?.email?.split('@')[0] || 'Admin';
  const email       = user?.email || 'admin@company.com';

  return (
    <header className="h-16 bg-white/80 backdrop-blur-sm border-b border-slate-100 flex items-center px-6 gap-4 sticky top-0 z-20">
      {/* Search */}
      <div className="relative flex-1 max-w-sm">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search employees, IDs..."
          onChange={(e) => onSearch?.(e.target.value)}
          className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm
                     text-slate-700 placeholder-slate-400
                     focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100
                     transition-all duration-200"
        />
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3 ml-auto">
        {/* Date */}
        <div className="hidden lg:flex items-center gap-1.5 text-xs text-slate-500 font-medium">
          <Calendar size={13} className="text-slate-400" />
          {today}
        </div>

        <div className="w-px h-5 bg-slate-200" />

        {/* Notifications */}
        <button className="relative p-2 rounded-xl text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-colors">
          <Bell size={16} />
          {pendingCount > 0 && (
            <span className="absolute top-1 right-1 w-2 h-2 bg-amber-500 rounded-full" />
          )}
        </button>

        {/* Profile dropdown */}
        <div className="relative">
          <button
            onClick={() => setProfileOpen(o => !o)}
            className="flex items-center gap-2.5 pl-1 pr-2.5 py-1.5 rounded-xl hover:bg-slate-100 transition-colors"
          >
            <Avatar name={displayName} size="sm" />
            <div className="hidden md:block text-left">
              <p className="text-xs font-semibold text-slate-800 leading-tight">{displayName}</p>
              <p className="text-[10px] text-slate-400 leading-tight truncate max-w-[110px]">{email}</p>
            </div>
            <ChevronDown size={13} className="text-slate-400" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-card-hover border border-slate-100 py-1.5 animate-slide-up z-50">
              <div className="px-4 py-2.5 border-b border-slate-100 mb-1">
                <p className="text-xs font-semibold text-slate-800">{displayName}</p>
                <p className="text-[10px] text-slate-400 truncate">{email}</p>
              </div>
              <button
                onClick={() => { setProfileOpen(false); logout(); }}
                className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
