import React from 'react';
import { LayoutDashboard, Receipt, BarChart3, Settings, LogOut, Menu, X } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const NavItem = ({ icon: Icon, label, isActive, onClick, collapsed }) => (
  <button
    onClick={onClick}
    className={twMerge(
      "flex items-center gap-3 w-full p-3 rounded-xl transition-all duration-200 group relative",
      isActive 
        ? "bg-indigo-600/10 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400" 
        : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 dark:text-slate-400"
    )}
  >
    <div className={isActive ? "text-indigo-600 dark:text-indigo-400 scale-110" : ""}>
      <Icon size={22} className="shrink-0 transition-transform group-hover:scale-110" />
    </div>
    {!collapsed && (
      <span className={twMerge("font-medium text-sm transition-opacity duration-300", isActive ? "opacity-100" : "opacity-80")}>
        {label}
      </span>
    )}
    {isActive && (
      <div className="absolute left-0 w-1 h-6 bg-indigo-600 dark:bg-indigo-500 rounded-r-full" />
    )}
  </button>
);

export const Sidebar = ({ activeTab, onTabChange, collapsed, setCollapsed }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: Receipt },
    { id: 'insights', label: 'Insights', icon: BarChart3 },
  ];

  return (
    <aside
      className={twMerge(
        "bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-all duration-300 fixed h-screen z-40 flex flex-col",
        collapsed ? "w-20" : "w-64"
      )}
    >
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shrink-0 shadow-lg shadow-indigo-600/20">
          <Receipt size={24} />
        </div>
        {!collapsed && (
          <h2 className="font-bold text-xl tracking-tight text-slate-900 dark:text-slate-100 truncate animate-in fade-in slide-in-from-left-4 duration-500">
            Finery<span className="text-indigo-600">.</span>
          </h2>
        )}
      </div>

      <nav className="flex-1 px-4 py-6 flex flex-col gap-2">
        {menuItems.map((item) => (
          <NavItem
            key={item.id}
            {...item}
            isActive={activeTab === item.id}
            onClick={() => onTabChange(item.id)}
            collapsed={collapsed}
          />
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100 dark:border-slate-800">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center gap-3 w-full p-3 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all group"
        >
          {collapsed ? <Menu size={22} /> : <X size={22} />}
          {!collapsed && <span className="font-medium text-sm">Collapse Menu</span>}
        </button>
      </div>
    </aside>
  );
};
