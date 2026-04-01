import React, { useState, useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { useFinanceStore } from '../../store/useFinanceStore';
import { twMerge } from 'tailwind-merge';

export const Layout = ({ children, activeTab, onTabChange }) => {
  const [collapsed, setCollapsed] = useState(false);
  const darkMode = useFinanceStore((state) => state.darkMode);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const titles = {
    dashboard: 'Dashboard Overview',
    transactions: 'Transaction history',
    insights: 'Market Insights'
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <Sidebar 
        activeTab={activeTab} 
        onTabChange={onTabChange} 
        collapsed={collapsed} 
        setCollapsed={setCollapsed} 
      />
      
      <main className={twMerge(
        "transition-all duration-300 min-h-screen flex flex-col",
        collapsed ? "pl-20" : "pl-64"
      )}>
        <Header title={titles[activeTab]} />
        
        <div className="flex-1 p-8 overflow-y-auto animate-in fade-in duration-700">
          <div className="max-w-[1400px] mx-auto space-y-12">
            {children}
          </div>
        </div>

        <footer className="py-8 px-8 border-t border-slate-200 dark:border-slate-800 text-center">
          <p className="text-slate-400 dark:text-slate-600 text-xs">
            © 2026 Finery Finance Dashboard. Built for JASIM.
          </p>
        </footer>
      </main>
    </div>
  );
};
