import React from 'react';
import { Sun, Moon, User, Check, ChevronDown, ShieldAlert } from 'lucide-react';
import { useFinanceStore } from '../../store/useFinanceStore';
import { Badge } from '../ui/Badge';
import { twMerge } from 'tailwind-merge';

export const Header = ({ title }) => {
  const { role, setRole, darkMode, toggleDarkMode } = useFinanceStore();

  return (
    <header className="sticky top-0 z-30 flex h-20 w-full items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-8 transition-all">
      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">
          {title}
        </h1>
        {role === 'admin' && (
          <Badge variant="warning" className="ml-2 animate-pulse flex items-center gap-1.5 ring-4 ring-amber-500/10 border-amber-500/40">
            <ShieldAlert size={12} />
            ADMIN MODE
          </Badge>
        )}
      </div>

      <div className="flex items-center gap-6">
        {/* Role Switcher */}
        <div className="relative group p-0.5 rounded-2xl bg-slate-100/50 dark:bg-slate-800/50 flex transition-all hover:bg-slate-100 dark:hover:bg-slate-800">
          <button
            onClick={() => setRole('viewer')}
            className={twMerge(
              "px-4 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all duration-200",
              role === 'viewer' 
                ? "bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm" 
                : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
            )}
          >
            Viewer
          </button>
          <button
            onClick={() => setRole('admin')}
            className={twMerge(
              "px-4 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all duration-200",
              role === 'admin' 
                ? "bg-white dark:bg-slate-700 text-amber-600 dark:text-amber-400 shadow-sm" 
                : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
            )}
          >
            Admin
          </button>
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-500 transition-all duration-300 hover:scale-110 active:scale-95 shadow-md shadow-transparent hover:shadow-indigo-500/20"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <div className="h-8 w-px bg-slate-200 dark:border-slate-700 mx-2" />

        <div className="flex items-center gap-3 pl-2">
          <div className="flex flex-col items-end">
            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-none mb-1">
              Jasim Mushtaq
            </span>
            <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 dark:text-slate-500">
              Personal Acc.
            </span>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white border-2 border-white dark:border-slate-800 shadow-lg">
            <User size={22} />
          </div>
        </div>
      </div>
    </header>
  );
};
