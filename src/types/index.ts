export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  date: string;       // ISO date string, e.g. "2024-03-15"
  amount: number;
  category: string;
  type: TransactionType;
  description: string;
}

export type Role = 'admin' | 'viewer';

export type Page = 'dashboard' | 'transactions' | 'insights';

export interface Filters {
  search: string;
  category: string;
  type: TransactionType | 'all';
  sortBy: 'date' | 'amount';
  sortOrder: 'asc' | 'desc';
}
