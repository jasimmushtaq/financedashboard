import React from 'react';
import { ArrowUpRight, ArrowDownRight, TrendingUp, TrendingDown } from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';
import { twMerge } from 'tailwind-merge';

export const SummaryCard = ({ title, value, icon: Icon, change, type = 'info' }) => {
  const isPositive = parseFloat(change) >= 0;
  
  const variants = {
    info: 'from-indigo-500/10 to-blue-500/10 text-indigo-600 dark:text-indigo-400',
    success: 'from-emerald-500/10 to-teal-500/10 text-emerald-600 dark:text-emerald-400',
    danger: 'from-rose-500/10 to-pink-500/10 text-rose-600 dark:text-rose-400',
  };

  const ringStyles = {
    info: 'ring-indigo-500/20 shadow-indigo-500/5',
    success: 'ring-emerald-500/20 shadow-emerald-500/5',
    danger: 'ring-rose-500/20 shadow-rose-500/5',
  };

  return (
    <div className={twMerge(
      "group relative overflow-hidden bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 hover:border-transparent ring-1 shadow-md",
      ringStyles[type]
    )}>
      {/* Decorative gradient background */}
      <div className={twMerge("absolute -right-4 -top-4 w-32 h-32 blur-3xl opacity-20 bg-gradient-to-br transition-all duration-500 group-hover:scale-150", variants[type])} />
      
      <div className="flex justify-between items-start mb-6">
        <div className={twMerge(
          "w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br shadow-sm transition-transform duration-500 group-hover:scale-110",
          variants[type]
        )}>
          <Icon size={26} strokeWidth={2.5} />
        </div>
        
        <div className={twMerge(
          "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300",
          isPositive 
            ? "bg-emerald-100/50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400" 
            : "bg-rose-100/50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400"
        )}>
          {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {Math.abs(change)}%
        </div>
      </div>

      <div className="space-y-1 relative z-10">
        <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 truncate">
          {title}
        </h3>
        <p className="text-3xl font-black text-slate-800 dark:text-slate-100 tracking-tight">
          {formatCurrency(value)}
        </p>
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs font-medium text-slate-400 dark:text-slate-500">
        <span className="flex items-center gap-1">
          {isPositive ? <TrendingUp size={12} className="text-emerald-500" /> : <TrendingDown size={12} className="text-rose-500" />}
          Compared to last month
        </span>
      </div>
    </div>
  );
};
