import React from 'react';
import { Edit2, Trash2, ArrowUpRight, ArrowDownLeft, MoreVertical, CreditCard, ShoppingBag, Utensils, Briefcase, Heart, Home, Zap, Film, Car, TrendingUp } from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/helpers';
import { Badge } from '../ui/Badge';
import { twMerge } from 'tailwind-merge';

const getCategoryIcon = (category) => {
  switch (category) {
    case 'Food & Dining': return <Utensils size={18} />;
    case 'Shopping': return <ShoppingBag size={18} />;
    case 'Salary': return <TrendingUp size={18} />;
    case 'Freelance': return <Briefcase size={18} />;
    case 'Healthcare': return <Heart size={18} />;
    case 'Rent': return <Home size={18} />;
    case 'Utilities': return <Zap size={18} />;
    case 'Entertainment': return <Film size={18} />;
    case 'Transport': return <Car size={18} />;
    case 'Investment': return <TrendingUp size={18} />;
    default: return <CreditCard size={18} />;
  }
};

const getCategoryColor = (category) => {
  switch (category) {
    case 'Food & Dining': return 'bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400';
    case 'Shopping': return 'bg-pink-100 text-pink-600 dark:bg-pink-500/10 dark:text-pink-400';
    case 'Salary': return 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400';
    case 'Freelance': return 'bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400';
    case 'Healthcare': return 'bg-rose-100 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400';
    case 'Rent': return 'bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400';
    case 'Utilities': return 'bg-yellow-100 text-yellow-600 dark:bg-yellow-500/10 dark:text-yellow-400';
    case 'Entertainment': return 'bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400';
    case 'Transport': return 'bg-cyan-100 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400';
    case 'Investment': return 'bg-indigo-100 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400';
    default: return 'bg-slate-100 text-slate-600 dark:bg-slate-500/10 dark:text-slate-400';
  }
};

export const TransactionRow = ({ transaction, onEdit, onDelete, isAdmin }) => {
  const isIncome = transaction.type === 'income';

  return (
    <tr className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-all duration-200 border-b border-slate-50 dark:border-slate-800/50">
      <td className="px-8 py-6">
        <div className="flex items-center gap-4">
          <div className={twMerge(
            "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 shadow-sm shadow-transparent group-hover:shadow-indigo-500/5",
            getCategoryColor(transaction.category)
          )}>
            {getCategoryIcon(transaction.category)}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-black text-slate-900 dark:text-slate-100 tracking-tight truncate max-w-[200px] lg:max-w-[400px]">
              {transaction.description}
            </span>
            <span className="text-[10px] uppercase font-black tracking-[0.1em] text-slate-400 dark:text-slate-500 mt-0.5">
              Ref: {transaction.id.split('_')[1] || '0000'}
            </span>
          </div>
        </div>
      </td>

      <td className="px-8 py-6">
        <div className="flex flex-col">
          <span className="font-bold text-slate-600 dark:text-slate-300 text-sm">
            {formatDate(transaction.date)}
          </span>
          <span className="text-[10px] uppercase font-black tracking-widest text-slate-400 dark:text-slate-500 mt-0.5">
            {new Date(transaction.date).toLocaleDateString('en-US', { weekday: 'short' })}
          </span>
        </div>
      </td>

      <td className="px-8 py-6">
        <Badge variant={isIncome ? 'success' : 'danger'} className="gap-1.5 px-3 py-1 text-[10px] ring-2 ring-transparent group-hover:ring-offset-1 dark:ring-offset-slate-900">
          {isIncome ? <ArrowUpRight size={10} /> : <ArrowDownLeft size={10} />}
          {transaction.type}
        </Badge>
      </td>

      <td className="px-8 py-6">
        <span className={twMerge(
          "font-black text-lg tracking-tight tabular-nums",
          isIncome ? "text-emerald-600 dark:text-emerald-400" : "text-slate-900 dark:text-slate-100"
        )}>
          {isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
        </span>
      </td>

      <td className="px-8 py-6 text-right">
        {isAdmin ? (
          <div className="flex items-center justify-end gap-2 pr-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
            <button
              onClick={() => onEdit(transaction)}
              className="p-3 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 rounded-2xl transition-all hover:scale-110 active:scale-95"
            >
              <Edit2 size={18} strokeWidth={2.5} />
            </button>
            <button
              onClick={() => onDelete(transaction.id)}
              className="p-3 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-2xl transition-all hover:scale-110 active:scale-95"
            >
              <Trash2 size={18} strokeWidth={2.5} />
            </button>
          </div>
        ) : (
          <div className="flex justify-end p-2">
             <MoreVertical className="text-slate-200 dark:text-slate-800" size={20} />
          </div>
        )}
      </td>
    </tr>
  );
};
