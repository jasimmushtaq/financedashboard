import React from 'react';
import { Search, Filter, RotateCcw, ArrowUpDown, ChevronDown, Calendar, Database, Download } from 'lucide-react';
import { useFinanceStore } from '../../store/useFinanceStore';
import { Button } from '../ui/Button';

const CATEGORIES = [
  'All', 'Food & Dining', 'Transport', 'Entertainment', 'Healthcare',
  'Shopping', 'Utilities', 'Salary', 'Freelance', 'Investment', 'Rent'
];

export const TransactionFilters = ({ onExportCSV, onExportJSON }) => {
  const { filters, setFilter, resetFilters, role } = useFinanceStore();

  const handleSearchChange = (e) => setFilter('search', e.target.value);
  const handleCategoryChange = (e) => setFilter('category', e.target.value);
  const handleTypeChange = (e) => setFilter('type', e.target.value);
  const handleDateFromChange = (e) => setFilter('dateFrom', e.target.value);
  const handleDateToChange = (e) => setFilter('dateTo', e.target.value);
  
  const toggleSort = () => {
    setFilter('sortDir', filters.sortDir === 'asc' ? 'desc' : 'asc');
  };

  const handleSortByChange = (e) => setFilter('sortBy', e.target.value);

  return (
    <div className="flex flex-col gap-6 p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-xl transition-all hover:shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-6">
        {/* Search */}
        <div className="relative group flex-1 min-w-[280px]">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={20} />
          <input
            type="text"
            placeholder="Search by description or category..."
            value={filters.search}
            onChange={handleSearchChange}
            className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-indigo-500/30 focus:bg-white dark:focus:bg-slate-800 rounded-2xl outline-none text-slate-900 dark:text-slate-100 placeholder-slate-400 font-medium transition-all shadow-sm"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <Button variant="outline" size="md" onClick={resetFilters} className="rounded-2xl px-6 gap-2 border-slate-200 dark:border-slate-800">
            <RotateCcw size={18} className="text-slate-400" />
            <span className="font-bold tracking-tight text-slate-600 dark:text-slate-400 uppercase text-xs">Reset Filters</span>
          </Button>

          {role === 'admin' && (
            <div className="relative group">
              <Button variant="secondary" size="md" className="rounded-2xl px-6 gap-2 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/20">
                <Download size={18} />
                <span className="font-bold tracking-tight uppercase text-xs">Export Report</span>
                <ChevronDown size={14} />
              </Button>
              {/* Dropdown Menu */}
              <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-2xl p-2 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all z-20 translate-y-2 group-hover:translate-y-0">
                <button onClick={onExportCSV} className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-semibold text-slate-600 dark:text-slate-300 transition-colors">
                  <Database size={16} className="text-emerald-500" />
                  Excel (CSV)
                </button>
                <button onClick={onExportJSON} className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-semibold text-slate-600 dark:text-slate-300 transition-colors">
                  <Database size={16} className="text-amber-500" />
                  JS Object (JSON)
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-end border-t border-slate-100 dark:border-slate-800 pt-6">
        <div>
          <label className="block text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2.5 ml-1">
            Category
          </label>
          <div className="relative">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
            <select
              value={filters.category}
              onChange={handleCategoryChange}
              className="w-full pl-10 pr-10 py-3 bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-indigo-500/30 rounded-2xl outline-none text-slate-900 dark:text-slate-100 font-bold text-sm appearance-none cursor-pointer transition-all shadow-sm"
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2.5 ml-1">
            Financial Type
          </label>
          <div className="flex p-0.5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border-2 border-transparent shadow-sm">
            {['All', 'Income', 'Expense'].map((type) => (
              <button
                key={type}
                onClick={() => setFilter('type', type)}
                className={`flex-1 py-2.5 rounded-xl text-xs font-black uppercase tracking-tight transition-all ${
                  filters.type === type 
                    ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-xl' 
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div>
           <label className="block text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2.5 ml-1">
            Date Interval
          </label>
          <div className="grid grid-cols-2 gap-2">
            <div className="relative group">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none transition-colors" size={14} />
              <input
                type="date"
                value={filters.dateFrom}
                onChange={handleDateFromChange}
                className="w-full pl-9 pr-3 py-3 bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-indigo-500/30 rounded-2xl outline-none text-[12px] font-bold text-slate-900 dark:text-slate-100 transition-all shadow-sm"
              />
            </div>
            <div className="relative group">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none transition-colors" size={14} />
              <input
                type="date"
                value={filters.dateTo}
                onChange={handleDateToChange}
                className="w-full pl-9 pr-3 py-3 bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-indigo-500/30 rounded-2xl outline-none text-[12px] font-bold text-slate-900 dark:text-slate-100 transition-all shadow-sm"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2.5 ml-1">
            Sort Order
          </label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <select
                value={filters.sortBy}
                onChange={handleSortByChange}
                className="w-full pl-4 pr-10 py-3 bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-indigo-500/30 rounded-2xl outline-none text-slate-900 dark:text-slate-100 font-bold text-sm appearance-none cursor-pointer transition-all shadow-sm"
              >
                <option value="date">Time</option>
                <option value="amount">Amount</option>
                <option value="description">Description</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
            </div>
            <button
              onClick={toggleSort}
              className="p-3 bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent hover:border-indigo-500/30 rounded-2xl text-indigo-600 dark:text-indigo-400 hover:bg-white transition-all shadow-sm active:scale-95"
            >
              <ArrowUpDown size={20} className={filters.sortDir === 'desc' ? 'rotate-180 transition-transform' : 'transition-transform'} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
