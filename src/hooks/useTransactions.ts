import { useState, useEffect, useCallback } from 'react';
import type { Transaction } from '../types';
import { getTransactions, saveTransactions } from '../utils/storage';

export const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    setTransactions(getTransactions());
  }, []);

  const addTransaction = useCallback((transaction: Transaction) => {
    const updated = [...transactions, transaction];
    setTransactions(updated);
    saveTransactions(updated);
  }, [transactions]);

  const deleteTransaction = useCallback((id: string) => {
    const updated = transactions.filter(t => t.id !== id);
    setTransactions(updated);
    saveTransactions(updated);
  }, [transactions]);

  return {
    transactions,
    addTransaction,
    deleteTransaction,
  };
};
