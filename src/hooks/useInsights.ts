

import { useMemo } from 'react';
import { useTransactionStore } from '../state/useTransactionStore';

export interface InsightData {
  highestCategory: { name: string; total: number } | null;
  lowestCategory: { name: string; total: number } | null;
  currentMonthExpenses: number;
  previousMonthExpenses: number;
  currentMonthIncome: number;
  previousMonthIncome: number;
  currentMonthLabel: string;
  previousMonthLabel: string;
  savingsRate: number;         
  avgTransactionAmount: number;
  mostFrequentCategory: { name: string; count: number } | null;
  longestStreakDays: number;  
}

function monthKey(date: string): string {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function monthLabel(key: string): string {
  const [year, month] = key.split('-').map(Number);
  const d = new Date(year, month - 1, 1);
  return d.toLocaleString('default', { month: 'long' }) + ' ' + year;
}

export function useInsights(): InsightData {
  const transactions = useTransactionStore((s) => s.transactions);

  return useMemo(() => {

    const now = new Date('2025-06-01');
    const currentKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const prevDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const prevKey = `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, '0')}`;

    const catExpenses = new Map<string, number>();
    const catCount = new Map<string, number>();
    let currentMonthExpenses = 0;
    let previousMonthExpenses = 0;
    let currentMonthIncome = 0;
    let previousMonthIncome = 0;
    let totalIncome = 0;
    let totalExpenses = 0;

    for (const t of transactions) {
      const key = monthKey(t.date);
      if (t.type === 'expense') {
        catExpenses.set(t.category, (catExpenses.get(t.category) ?? 0) + t.amount);
        catCount.set(t.category, (catCount.get(t.category) ?? 0) + 1);
        totalExpenses += t.amount;
        if (key === currentKey) currentMonthExpenses += t.amount;
        if (key === prevKey) previousMonthExpenses += t.amount;
      } else {
        totalIncome += t.amount;
        if (key === currentKey) currentMonthIncome += t.amount;
        if (key === prevKey) previousMonthIncome += t.amount;
      }
    }


    let highestCategory: InsightData['highestCategory'] = null;
    let lowestCategory: InsightData['lowestCategory'] = null;

    for (const [name, total] of catExpenses) {
      if (!highestCategory || total > highestCategory.total) highestCategory = { name, total };
      if (!lowestCategory || total < lowestCategory.total) lowestCategory = { name, total };
    }


    let mostFrequentCategory: InsightData['mostFrequentCategory'] = null;
    for (const [name, count] of catCount) {
      if (!mostFrequentCategory || count > mostFrequentCategory.count)
        mostFrequentCategory = { name, count };
    }


    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;


    const avgTransactionAmount =
      transactions.length > 0
        ? transactions.reduce((s, t) => s + t.amount, 0) / transactions.length
        : 0;

    return {
      highestCategory,
      lowestCategory,
      currentMonthExpenses,
      previousMonthExpenses,
      currentMonthIncome,
      previousMonthIncome,
      currentMonthLabel: monthLabel(currentKey),
      previousMonthLabel: monthLabel(prevKey),
      savingsRate,
      avgTransactionAmount,
      mostFrequentCategory,
      longestStreakDays: 0, 
    };
  }, [transactions]);
}
