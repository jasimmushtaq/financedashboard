import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { mockTransactions } from '../data/mockTransactions';

const initialState = {
  transactions: mockTransactions,
  role: 'viewer', // 'admin' | 'viewer'
  filters: {
    search: '',
    category: 'All',
    type: 'All',
    dateFrom: '',
    dateTo: '',
    sortBy: 'date',
    sortDir: 'desc',
  },
  darkMode: false,
};

export const useFinanceStore = create(
  persist(
    (set) => ({
      ...initialState,

      setRole: (role) => set({ role }),

      addTransaction: (tx) => 
        set((state) => ({ 
          transactions: [tx, ...state.transactions] 
        })),

      editTransaction: (id, updatedTx) =>
        set((state) => ({
          transactions: state.transactions.map((t) => 
            t.id === id ? { ...t, ...updatedTx } : t
          ),
        })),

      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        })),

      setFilter: (key, value) =>
        set((state) => ({
          filters: { ...state.filters, [key]: value },
        })),

      resetFilters: () =>
        set({ filters: initialState.filters }),

      toggleDarkMode: () =>
        set((state) => ({ darkMode: !state.darkMode })),
    }),
    {
      name: 'finance-store',
      partialize: (state) => ({ 
        transactions: state.transactions, 
        role: state.role, 
        darkMode: state.darkMode 
      }),
    }
  )
);
