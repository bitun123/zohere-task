/**
 * API Layer — transactionsApi.ts
 * Handles all persistence logic. Backed by localStorage with mock data as seed.
 */

import { Transaction } from '../types';
import { mockTransactions } from '../data/mockData';

const STORAGE_KEY = 'finance_dashboard_transactions';

/** Load transactions from localStorage, seeding from mock data on first run */
export function loadTransactions(): Transaction[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as Transaction[];
  } catch {
    // ignore parse errors
  }
  // First run – persist mock data
  saveTransactions(mockTransactions);
  return mockTransactions;
}

/** Persist all transactions to localStorage */
export function saveTransactions(transactions: Transaction[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

/** Add a new transaction */
export function addTransaction(
  transactions: Transaction[],
  tx: Omit<Transaction, 'id'>
): Transaction[] {
  const newTx: Transaction = { ...tx, id: crypto.randomUUID() };
  const updated = [newTx, ...transactions];
  saveTransactions(updated);
  return updated;
}

/** Update an existing transaction by id */
export function updateTransaction(
  transactions: Transaction[],
  id: string,
  patch: Partial<Omit<Transaction, 'id'>>
): Transaction[] {
  const updated = transactions.map((t) => (t.id === id ? { ...t, ...patch } : t));
  saveTransactions(updated);
  return updated;
}

/** Delete a transaction by id */
export function deleteTransaction(
  transactions: Transaction[],
  id: string
): Transaction[] {
  const updated = transactions.filter((t) => t.id !== id);
  saveTransactions(updated);
  return updated;
}

/** Export transactions as CSV string */
export function exportAsCSV(transactions: Transaction[]): string {
  const header = 'id,date,amount,category,type,description';
  const rows = transactions.map((t) =>
    [t.id, t.date, t.amount, t.category, t.type, `"${t.description}"`].join(',')
  );
  return [header, ...rows].join('\n');
}

/** Export transactions as JSON string */
export function exportAsJSON(transactions: Transaction[]): string {
  return JSON.stringify(transactions, null, 2);
}
