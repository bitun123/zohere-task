

import { create } from 'zustand';
import { Transaction, Filters } from '../types';
import {
  loadTransactions,
  addTransaction,
  updateTransaction,
  deleteTransaction,
} from '../api/transactionsApi';

interface TransactionState {
  transactions: Transaction[];
  filters: Filters;

  // CRUD actions
  addTransaction: (tx: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, patch: Partial<Omit<Transaction, 'id'>>) => void;
  deleteTransaction: (id: string) => void;

  // Filter actions
  setSearch: (search: string) => void;
  setCategory: (category: string) => void;
  setType: (type: Filters['type']) => void;
  setSortBy: (sortBy: Filters['sortBy']) => void;
  setSortOrder: (order: Filters['sortOrder']) => void;
  resetFilters: () => void;
}

const defaultFilters: Filters = {
  search: '',
  category: '',
  type: 'all',
  sortBy: 'date',
  sortOrder: 'desc',
};

export const useTransactionStore = create<TransactionState>((set, get) => ({
  transactions: loadTransactions(),
  filters: defaultFilters,

  addTransaction: (tx) =>
    set((s) => ({ transactions: addTransaction(s.transactions, tx) })),

  updateTransaction: (id, patch) =>
    set((s) => ({ transactions: updateTransaction(s.transactions, id, patch) })),

  deleteTransaction: (id) =>
    set((s) => ({ transactions: deleteTransaction(s.transactions, id) })),

  setSearch: (search) => set((s) => ({ filters: { ...s.filters, search } })),
  setCategory: (category) => set((s) => ({ filters: { ...s.filters, category } })),
  setType: (type) => set((s) => ({ filters: { ...s.filters, type } })),
  setSortBy: (sortBy) => set((s) => ({ filters: { ...s.filters, sortBy } })),
  setSortOrder: (sortOrder) => set((s) => ({ filters: { ...s.filters, sortOrder } })),
  resetFilters: () => set({ filters: defaultFilters }),
}));
