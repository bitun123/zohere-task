

import { useMemo } from 'react';
import { useTransactionStore } from '../state/useTransactionStore';
import { Transaction } from '../types';

export interface BalancePoint {
  date: string;   // e.g. "Jan '25"
  income: number;
  expense: number;
  balance: number;
}

export interface CategorySlice {
  name: string;
  value: number;
  fill: string;
}

const CHART_COLORS = [
  '#6366f1', '#22d3ee', '#f59e0b', '#10b981', '#f43f5e',
  '#8b5cf6', '#ec4899', '#14b8a6', '#f97316', '#3b82f6',
  '#a3e635', '#fb7185',
];

function monthKey(date: string): string {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function monthLabel(key: string): string {
  const [year, month] = key.split('-').map(Number);
  const d = new Date(year, month - 1, 1);
  return d.toLocaleString('default', { month: 'short' }) + " '" + String(year).slice(2);
}

export function useChartData() {
  const transactions = useTransactionStore((s) => s.transactions);

  const balanceChartData: BalancePoint[] = useMemo(() => {
    const map = new Map<string, { income: number; expense: number }>();

    for (const t of transactions) {
      const key = monthKey(t.date);
      if (!map.has(key)) map.set(key, { income: 0, expense: 0 });
      const entry = map.get(key)!;
      if (t.type === 'income') entry.income += t.amount;
      else entry.expense += t.amount;
    }

    // Sort by month key
    const sorted = Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));

    return sorted.map(([key, { income, expense }]) => ({
      date: monthLabel(key),
      income,
      expense,
      balance: income - expense,
    }));
  }, [transactions]);

  const categoryChartData: CategorySlice[] = useMemo(() => {
    const map = new Map<string, number>();

    for (const t of transactions) {
      if (t.type === 'expense') {
        map.set(t.category, (map.get(t.category) ?? 0) + t.amount);
      }
    }

    return Array.from(map.entries())
      .sort(([, a], [, b]) => b - a)
      .map(([name, value], i) => ({
        name,
        value,
        fill: CHART_COLORS[i % CHART_COLORS.length],
      }));
  }, [transactions]);

  return { balanceChartData, categoryChartData };
}
