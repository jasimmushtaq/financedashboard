import { format, parseISO, startOfMonth, subMonths, isWithinInterval } from 'date-fns';

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const formatDate = (dateStr) => {
  try {
    return format(parseISO(dateStr), 'MMM d, yyyy');
  } catch (e) {
    return dateStr;
  }
};

export const groupByMonth = (transactions) => {
  return transactions.reduce((acc, txn) => {
    const month = txn.date.substring(0, 7); // YYYY-MM
    if (!acc[month]) acc[month] = [];
    acc[month].push(txn);
    return acc;
  }, {});
};

export const getCategoryTotals = (transactions) => {
  const expenses = transactions.filter(t => t.type === 'expense');
  return expenses.reduce((acc, txn) => {
    acc[txn.category] = (acc[txn.category] || 0) + txn.amount;
    return acc;
  }, {});
};

export const getMonthlyTotals = (transactions) => {
  return transactions.reduce((acc, txn) => {
    const month = txn.date.substring(0, 7);
    if (!acc[month]) acc[month] = { income: 0, expense: 0 };
    if (txn.type === 'income') acc[month].income += txn.amount;
    else acc[month].expense += txn.amount;
    return acc;
  }, {});
};

export const computeSummary = (transactions) => {
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalBalance = totalIncome - totalExpenses;

  // Calculate % change vs last month (simplified)
  const now = new Date();
  const currentMonthStr = format(now, 'yyyy-MM');
  const lastMonthStr = format(subMonths(now, 1), 'yyyy-MM');

  const currentMonthTxns = transactions.filter(t => t.date.startsWith(currentMonthStr));
  const lastMonthTxns = transactions.filter(t => t.date.startsWith(lastMonthStr));

  const currentMonthExpenses = currentMonthTxns
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const lastMonthExpenses = lastMonthTxns
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  let changePercent = 0;
  if (lastMonthExpenses > 0) {
    changePercent = ((currentMonthExpenses - lastMonthExpenses) / lastMonthExpenses) * 100;
  }

  return {
    totalBalance,
    totalIncome,
    totalExpenses,
    changePercent: changePercent.toFixed(1)
  };
};
