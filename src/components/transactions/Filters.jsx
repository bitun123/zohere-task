import React from 'react';
import { useTransactionStore } from '../../state/useTransactionStore';
import { Search, RotateCcw } from 'lucide-react';
import { CATEGORIES } from '../../data/mockData';

export default function Filters() {
  const {
    filters,
    setSearch,
    setCategory,
    setType,
    setSortBy,
    setSortOrder,
    resetFilters,
  } = useTransactionStore();

  const hasActiveFilters =
    filters.search || filters.category || filters.type !== 'all';

  return (
    <div className="card p-4">
      <div className="flex flex-wrap gap-3 items-end">
        {/* Search */}
        <div className="flex-1 min-w-[200px]">
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Search</label>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={filters.search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Category, description..."
              className="input pl-8"
            />
          </div>
        </div>

        {/* Category */}
        <div className="min-w-[150px]">
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Category</label>
          <select
            value={filters.category}
            onChange={(e) => setCategory(e.target.value)}
            className="select"
          >
            <option value="">All categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Type */}
        <div className="min-w-[120px]">
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Type</label>
          <select
            value={filters.type}
            onChange={(e) => setType(e.target.value)}
            className="select"
          >
            <option value="all">All types</option>
            <option value="income">Income</option>
task            <option value="expense">Expense</option>
          </select>
        </div>

        {/* Sort */}
        <div className="min-w-[130px]">
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Sort by</label>
          <select
            value={`${filters.sortBy}_${filters.sortOrder}`}
            onChange={(e) => {
              const [by, order] = e.target.value.split('_');
              setSortBy(by);
              setSortOrder(order);
            }}
            className="select"
          >
            <option value="date_desc">Date (Newest)</option>
            <option value="date_asc">Date (Oldest)</option>
            <option value="amount_desc">Amount (High→Low)</option>
            <option value="amount_asc">Amount (Low→High)</option>
          </select>
        </div>

        {/* Reset */}
        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="btn-secondary flex items-center gap-1.5 self-end"
          >
            <RotateCcw size={13} />
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
