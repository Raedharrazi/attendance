import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Topbar  from './Topbar';

export default function Layout({ children, pendingCount = 0 }) {
  const [search, setSearch] = useState('');

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar pendingCount={pendingCount} />

      {/* Content area — offset by sidebar width */}
      <div className="flex-1 flex flex-col min-w-0" style={{ paddingLeft: '220px', transition: 'padding-left 0.25s cubic-bezier(0.4,0,0.2,1)' }}>
        <Topbar onSearch={setSearch} pendingCount={pendingCount} />

        <main className="flex-1 p-6 lg:p-7 animate-fade-in">
          <div className="max-w-[1440px] mx-auto">
            {typeof children === 'function' ? children({ search }) : children}
          </div>
        </main>
      </div>
    </div>
  );
}
