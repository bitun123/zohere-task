

import { Transaction } from '../types';
import { mockTransactions } from '../data/mockData';

const STORAGE_KEY = 'finance_dashboard_transactions';

export function loadTransactions(): Transaction[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as Transaction[];
  } catch {
    throw new Error('Failed to load transactions');
  }

  saveTransactions(mockTransactions);
  return mockTransactions;
}


export function saveTransactions(transactions: Transaction[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}
export function addTransaction(
  transactions: Transaction[],
  tx: Omit<Transaction, 'id'>
): Transaction[] {
  const newTx: Transaction = { ...tx, id: crypto.randomUUID() };
  const updated = [newTx, ...transactions];
  saveTransactions(updated);
  return updated;
}


export function updateTransaction(
  transactions: Transaction[],
  id: string,
  patch: Partial<Omit<Transaction, 'id'>>
): Transaction[] {
  const updated = transactions.map((t) => (t.id === id ? { ...t, ...patch } : t));
  saveTransactions(updated);
  return updated;
}

export function deleteTransaction(
  transactions: Transaction[],
  id: string
): Transaction[] {
  const updated = transactions.filter((t) => t.id !== id);
  saveTransactions(updated);
  return updated;
}

export function exportAsCSV(transactions: Transaction[]): string {
  const header = 'id,date,amount,category,type,description';
  const rows = transactions.map((t) =>
    [t.id, t.date, t.amount, t.category, t.type, `"${t.description}"`].join(',')
  );
  return [header, ...rows].join('\n');
}


export function exportAsJSON(transactions: Transaction[]): string {
  return JSON.stringify(transactions, null, 2);
}
