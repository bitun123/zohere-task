

import { useMemo } from 'react';
import { useTransactionStore } from '../state/useTransactionStore';

export interface SummaryStats {
  totalIncome: number;
  totalExpenses: number;
  totalBalance: number;
  transactionCount: number;
}

export function useSummaryStats(): SummaryStats {
  const transactions = useTransactionStore((s) => s.transactions);

  return useMemo(() => {
    let totalIncome = 0;
    let totalExpenses = 0;

    for (const t of transactions) {
      if (t.type === 'income') totalIncome += t.amount;
      else totalExpenses += t.amount;
    }

    return {
      totalIncome,
      totalExpenses,
      totalBalance: totalIncome - totalExpenses,
      transactionCount: transactions.length,
    };
  }, [transactions]);
}
