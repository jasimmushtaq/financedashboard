import React, { useState, useEffect } from 'react';
import { Layout } from './components/layout/Layout';
import { SummaryCard } from './components/dashboard/SummaryCard';
// import { BalanceTrendChart } from './components/dashboard/BalanceTrendChart';
// import { SpendingBreakdownChart } from './components/dashboard/SpendingBreakdownChart';
import { TransactionTable } from './components/transactions/TransactionTable';
import { TransactionFilters } from './components/transactions/TransactionFilters';
import { AddEditTransactionModal } from './components/transactions/AddEditTransactionModal';
// import { InsightsSection } from './components/insights/InsightsSection';
import { Button } from './components/ui/Button';
import { Plus, Wallet, TrendingUp, TrendingDown, Sparkles, Filter } from 'lucide-react';
import { useFinanceStore } from './store/useFinanceStore';
import { useFilteredTransactions } from './hooks/useFilteredTransactions';
import { computeSummary, getCategoryTotals, getMonthlyTotals } from './utils/helpers';


const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const transactions = useFinanceStore((state) => state.transactions);
  const role = useFinanceStore((state) => state.role);
  const deleteTransaction = useFinanceStore((state) => state.deleteTransaction);
  const resetFilters = useFinanceStore((state) => state.resetFilters);
  
  const filteredTransactions = useFilteredTransactions();
  
  const summary = computeSummary(transactions);
  const categoryTotals = getCategoryTotals(transactions);
  const monthlyTotals = getMonthlyTotals(transactions);

  const isAdmin = role === 'admin';

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  const handleExportCSV = () => {
    const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
    const rows = filteredTransactions.map(t => [
      t.date, 
      t.description.replace(/,/g, ''), 
      t.category, 
      t.type, 
      t.amount
    ]);
    
    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `finery_transactions_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportJSON = () => {
    const dataStr = JSON.stringify(filteredTransactions, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `finery_transactions_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      
      {/* 1. Dashboard View */}
      {activeTab === 'dashboard' && (
        <div className="space-y-12">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
               <h2 className="text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tight">
                  Economic Capital <span className="text-indigo-600">.</span>
               </h2>
               <p className="text-lg font-medium text-slate-400 dark:text-slate-500 max-w-xl leading-relaxed">
                  Deep intelligence regarding your liquidity and resource allocation.
               </p>
            </div>
            {isAdmin && (
               <Button onClick={handleAdd} size="lg" className="rounded-2xl gap-3 shadow-2xl shadow-indigo-600/30">
                  <Plus size={20} className="text-white" />
                  <span className="font-black uppercase tracking-widest text-[12px]">Initialize Record</span>
               </Button>
            )}
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <SummaryCard 
              title="Liquidity Index" 
              value={summary.totalBalance} 
              icon={Wallet} 
              change={summary.changePercent} 
              type="info" 
            />
            <SummaryCard 
              title="Accumulated Inflow" 
              value={summary.totalIncome} 
              icon={TrendingUp} 
              change="12.5" 
              type="success" 
            />
            <SummaryCard 
              title="Resource Burn" 
              value={summary.totalExpenses} 
              icon={TrendingDown} 
              change={summary.changePercent} 
              type="danger" 
            />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-5 gap-10">
            <div className="xl:col-span-3">
              {/* <BalanceTrendChart data={monthlyTotals} /> */}
              <div className="h-96 bg-slate-800 rounded-3xl flex items-center justify-center text-slate-500">Charts temporarily disabled for diagnostics</div>
            </div>
            <div className="xl:col-span-2">
              {/* <SpendingBreakdownChart data={categoryTotals} /> */}
              <div className="h-96 bg-slate-800 rounded-3xl flex items-center justify-center text-slate-500">Charts temporarily disabled for diagnostics</div>
            </div>
          </div>
          
          {/* Quick Insights Banner */}
          <div className="relative overflow-hidden bg-indigo-600 rounded-[40px] p-12 text-white shadow-2xl">
             <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-xl rounded-3xl flex items-center justify-center shrink-0 shadow-2xl">
                   <Sparkles size={40} className="text-white" />
                </div>
                <div className="space-y-2 flex-1">
                   <h3 className="text-2xl font-black tracking-tight leading-tight">Financial optimization identified.</h3>
                   <p className="text-indigo-100 font-medium">Your current savings rate is trending 15.4% above last quarter's average performance.</p>
                </div>
                <Button variant="secondary" onClick={() => setActiveTab('insights')} className="bg-white text-indigo-600">
                   Review Analysis
                </Button>
             </div>
          </div>
        </div>
      )}

      {activeTab === 'transactions' && (
        <div className="space-y-10">
           <TransactionFilters 
             onExportCSV={handleExportCSV} 
             onExportJSON={handleExportJSON}
           />
           <TransactionTable 
             transactions={filteredTransactions} 
             onEdit={handleEdit} 
             onDelete={deleteTransaction} 
           />
        </div>
      )}

      {activeTab === 'insights' && (
        // <InsightsSection />
        <div className="h-96 bg-slate-800 rounded-3xl flex items-center justify-center text-slate-500">Insights temporarily disabled for diagnostics</div>
      )}

      <AddEditTransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        transactionToEdit={editingTransaction} 
      />
    </Layout>
  );
};

export default App;
