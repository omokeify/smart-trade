import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BookOpen, BarChart2, Calendar, Settings, LogOut, Layers } from 'lucide-react';
import { cn } from '../utils';

const Sidebar = () => {
  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: BookOpen, label: 'Journal', path: '/journal' },
    { icon: BarChart2, label: 'Analytics', path: '/analytics' },
    { icon: Calendar, label: 'Calendar', path: '/calendar' },
  ];

  return (
    <aside className="w-64 bg-[var(--color-navy-deep)] text-[var(--color-accent-cream)] h-screen fixed left-0 top-0 flex flex-col p-6 space-y-8 shadow-2xl z-50">
      <div className="flex items-center gap-3 px-2">
        <div className="w-10 h-10 bg-[var(--color-accent-cream)] rounded-xl flex items-center justify-center shadow-lg">
          <Layers className="w-6 h-6 text-[var(--color-navy-deep)]" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--color-accent-cream)]">
          SmartTrade
        </h1>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 font-medium",
                isActive
                  ? "bg-[var(--color-accent-cream)] text-[var(--color-navy-deep)] shadow-md transform scale-[1.02]"
                  : "text-[var(--color-accent-cream)]/70 hover:bg-white/10 hover:text-[var(--color-accent-cream)]"
              )
            }
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
        
        <div className="pt-8 pb-4 px-4 text-xs font-bold uppercase tracking-widest opacity-50">Management</div>
        
        <button className="flex items-center gap-4 px-4 py-3 w-full text-left text-[var(--color-accent-cream)]/70 hover:bg-white/10 hover:text-[var(--color-accent-cream)] rounded-xl transition-all font-medium">
          <Settings className="w-5 h-5" />
          <span className="font-medium">Settings</span>
        </button>
      </nav>

      <div className="bg-[var(--color-navy-mid)]/50 p-4 rounded-2xl flex flex-col gap-3 border border-white/5">
        <div className="text-xs opacity-70">Trader Account</div>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[var(--color-primary)] rounded-full border-2 border-[var(--color-accent-cream)]/20 flex items-center justify-center text-xs font-bold">
            TR
          </div>
          <div className="text-sm font-semibold truncate">Active Trader</div>
          <LogOut className="w-4 h-4 ml-auto opacity-50 hover:opacity-100 cursor-pointer" />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
