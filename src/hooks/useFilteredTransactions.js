import { useMemo } from 'react';
import { useFinanceStore } from '../store/useFinanceStore';
import { parseISO, isAfter, isBefore, isEqual } from 'date-fns';

export const useFilteredTransactions = () => {
  const transactions = useFinanceStore((state) => state.transactions);
  const filters = useFinanceStore((state) => state.filters);

  return useMemo(() => {
    let filtered = [...transactions];

    // Search
    if (filters.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(t => 
        t.description.toLowerCase().includes(search) || 
        t.category.toLowerCase().includes(search)
      );
    }

    // Category
    if (filters.category !== 'All') {
      filtered = filtered.filter(t => t.category === filters.category);
    }

    // Type
    if (filters.type !== 'All') {
      filtered = filtered.filter(t => t.type === filters.type.toLowerCase());
    }

    // Date range
    if (filters.dateFrom) {
      const from = parseISO(filters.dateFrom);
      filtered = filtered.filter(t => {
        const d = parseISO(t.date);
        return isAfter(d, from) || isEqual(d, from);
      });
    }

    if (filters.dateTo) {
      const to = parseISO(filters.dateTo);
      filtered = filtered.filter(t => {
        const d = parseISO(t.date);
        return isBefore(d, to) || isEqual(d, to);
      });
    }

    // Sort
    filtered.sort((a, b) => {
      let valA, valB;
      if (filters.sortBy === 'date') {
        valA = parseISO(a.date).getTime();
        valB = parseISO(b.date).getTime();
      } else if (filters.sortBy === 'amount') {
        valA = a.amount;
        valB = b.amount;
      } else {
        valA = a[filters.sortBy];
        valB = b[filters.sortBy];
      }

      if (filters.sortDir === 'asc') return valA > valB ? 1 : -1;
      return valA < valB ? 1 : -1;
    });

    return filtered;
  }, [transactions, filters]);
};
