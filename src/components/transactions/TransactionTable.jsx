import React from 'react';
import { TransactionRow } from './TransactionRow';
import { useFinanceStore } from '../../store/useFinanceStore';
import { EmptyState } from '../ui/EmptyState';
import { Database, TrendingUp, ReceiptText, CalendarSearch } from 'lucide-react';

export const TransactionTable = ({ transactions, onEdit, onDelete }) => {
  const role = useFinanceStore((state) => state.role);
  const isAdmin = role === 'admin';

  if (transactions.length === 0) {
    return (
      <div className="py-20 animate-in fade-in duration-500">
        <EmptyState 
           icon={CalendarSearch}
           title="No matching records FOUND"
           message="We couldn't find any financial activities within these parameters. Try expanding your search or date range."
           action={isAdmin ? { label: "Initialize Data Feed", onClick: () => {} } : null}
        />
      </div>
    );
  }

  return (
    <div className="w-full bg-white dark:bg-slate-900 rounded-[32px] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden transition-all hover:shadow-indigo-500/5">
      <div className="overflow-x-auto scrollbar-hide">
        <table className="w-full text-left border-collapse min-w-[1000px]">
          <thead>
            <tr className="bg-slate-50/50 dark:bg-slate-800/30">
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
                <div className="flex items-center gap-2">
                  <ReceiptText size={14} className="text-indigo-500" />
                  Transaction Asset
                </div>
              </th>
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
                Settlement Date
              </th>
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
                Account Type
              </th>
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
                Nominal Amount
              </th>
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500 text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
            {transactions.map((transaction, index) => (
              <TransactionRow
                key={transaction.id}
                transaction={transaction}
                onEdit={onEdit}
                onDelete={onDelete}
                isAdmin={isAdmin}
              />
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Table Footer / Summary */}
      <div className="p-8 bg-slate-50/50 dark:bg-slate-800/20 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
        <span className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-2">
           <Database size={14} />
           Displaying {transactions.length} Active Records
        </span>
        <div className="flex items-center gap-4 text-xs font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
           Sum Total: 
           <span className="text-indigo-600 dark:text-indigo-400 font-black text-base tracking-tight tabular-nums ml-2">
             ${transactions.reduce((sum, t) => sum + t.amount, 0).toLocaleString()}
           </span>
        </div>
      </div>
    </div>
  );
};
