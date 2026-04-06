import React from 'react';
import { useFilteredTransactions } from '../../hooks/useFilteredTransactions';
import { useTransactionStore } from '../../state/useTransactionStore';
import { Pencil, Trash2, AlertCircle } from 'lucide-react';

function formatCurrency(v) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(v);
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export default function TransactionTable({ isAdmin, onEdit }) {
  const transactions = useFilteredTransactions();
  const deleteTransaction = useTransactionStore((s) => s.deleteTransaction);
  const [confirmDelete, setConfirmDelete] = React.useState(null);

  if (!transactions.length) {
    return (
      <div className="card p-12 flex flex-col items-center gap-3 text-gray-400 dark:text-gray-600">
        <AlertCircle size={36} strokeWidth={1.5} />
        <p className="font-medium">No transactions found</p>
        <p className="text-sm">Try adjusting your filters or add a new transaction.</p>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden">
      {/* Desktop table */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Date</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Description</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Category</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Type</th>
              <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Amount</th>
              {isAdmin && (
                <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Actions</th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
            {transactions.map((t) => (
              <tr key={t.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors">
                <td className="px-5 py-3.5 text-gray-600 dark:text-gray-400 whitespace-nowrap">{formatDate(t.date)}</td>
                <td className="px-5 py-3.5 text-gray-900 dark:text-white font-medium max-w-[200px] truncate">{t.description}</td>
                <td className="px-5 py-3.5">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                    {t.category}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <span className={t.type === 'income' ? 'badge-income' : 'badge-expense'}>
                    {t.type}
                  </span>
                </td>
                <td className={`px-5 py-3.5 text-right font-semibold ${
                  t.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
                }`}>
                  {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                </td>
                {isAdmin && (
                  <td className="px-5 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => onEdit(t)}
                        className="p-1.5 rounded-md hover:bg-brand-50 dark:hover:bg-brand-900/20 text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                        title="Edit"
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        onClick={() => setConfirmDelete(t.id)}
                        className="p-1.5 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-500 transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile card list */}
      <div className="sm:hidden divide-y divide-gray-100 dark:divide-gray-800">
        {transactions.map((t) => (
          <div key={t.id} className="p-4 flex items-start gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className={t.type === 'income' ? 'badge-income' : 'badge-expense'}>{t.type}</span>
                <span className="text-xs text-gray-400 dark:text-gray-500">{formatDate(t.date)}</span>
              </div>
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{t.description}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{t.category}</p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className={`text-sm font-bold ${
                t.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
              }`}>
                {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
              </span>
              {isAdmin && (
                <div className="flex gap-1">
                  <button onClick={() => onEdit(t)} className="p-1 rounded text-gray-400 hover:text-brand-500 transition-colors">
                    <Pencil size={12} />
                  </button>
                  <button onClick={() => setConfirmDelete(t.id)} className="p-1 rounded text-gray-400 hover:text-red-500 transition-colors">
                    <Trash2 size={12} />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Footer count */}
      <div className="px-5 py-3 border-t border-gray-100 dark:border-gray-800 text-xs text-gray-400 dark:text-gray-600">
        Showing {transactions.length} transaction{transactions.length !== 1 ? 's' : ''}
      </div>

      {/* Delete confirmation */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setConfirmDelete(null)} />
          <div className="relative bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-2xl max-w-sm w-full border border-gray-100 dark:border-gray-800 animate-fade-in">
            <h4 className="text-base font-semibold text-gray-900 dark:text-white mb-2">Delete Transaction?</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">This action cannot be undone.</p>
            <div className="flex gap-2">
              <button className="btn-secondary flex-1" onClick={() => setConfirmDelete(null)}>Cancel</button>
              <button
                className="btn-danger flex-1"
                onClick={() => { deleteTransaction(confirmDelete); setConfirmDelete(null); }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
