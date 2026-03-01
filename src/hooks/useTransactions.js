import { useState, useEffect, useMemo } from 'react';
import { DUMMY_TRANSACTIONS, CATEGORIES, getCategoryById } from '../data/dummyData';

const STORAGE_KEY = 'finans_transactions';

export function useTransactions() {
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : DUMMY_TRANSACTIONS;
    } catch {
      return DUMMY_TRANSACTIONS;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (tx) => {
    setTransactions((prev) => [
      { ...tx, id: crypto.randomUUID() },
      ...prev,
    ]);
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const summary = useMemo(() => {
    const totalIncome  = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const totalExpense = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    return { totalIncome, totalExpense, balance: totalIncome - totalExpense };
  }, [transactions]);

  const pieDataExpense = useMemo(() => {
    const map = {};
    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        map[t.category] = (map[t.category] ?? 0) + t.amount;
      });
    return Object.entries(map).map(([catId, value]) => {
      const cat = getCategoryById(catId);
      return { name: cat.label, value, color: cat.color, icon: cat.icon };
    });
  }, [transactions]);

  const pieDataIncome = useMemo(() => {
    const map = {};
    transactions
      .filter((t) => t.type === 'income')
      .forEach((t) => {
        map[t.category] = (map[t.category] ?? 0) + t.amount;
      });
    return Object.entries(map).map(([catId, value]) => {
      const cat = getCategoryById(catId);
      return { name: cat.label, value, color: cat.color, icon: cat.icon };
    });
  }, [transactions]);

  return {
    transactions,
    addTransaction,
    deleteTransaction,
    summary,
    pieDataExpense,
    pieDataIncome,
  };
}
