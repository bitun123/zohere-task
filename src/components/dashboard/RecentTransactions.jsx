import { useNavigate } from 'react-router-dom';
import { useTransactionStore } from '../../state/useTransactionStore';
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react';

function formatCurrency(v) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(v);
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function RecentTransactions() {
  const transactions = useTransactionStore((s) => s.transactions);
  const navigate = useNavigate();

  const recent = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  if (!recent.length) {
    return (
      <div className="card p-6 text-center text-gray-400 dark:text-gray-600">
        No transactions yet
      </div>
    );
  }

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-semibold text-gray-900 dark:text-white">Recent Transactions</h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Latest 5 entries</p>
        </div>
        <button
          onClick={() => navigate('/transactions')}
          className="text-xs text-brand-600 dark:text-brand-400 font-medium hover:underline"
        >
          View all →
        </button>
      </div>

      <div className="space-y-1">
        {recent.map((t) => (
          <div
            key={t.id}
            className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
              t.type === 'income'
                ? 'bg-emerald-100 dark:bg-emerald-900/30'
                : 'bg-red-100 dark:bg-red-900/30'
            }`}>
              {t.type === 'income'
                ? <ArrowUpRight size={14} className="text-emerald-600 dark:text-emerald-400" />
                : <ArrowDownLeft size={14} className="text-red-600 dark:text-red-400" />
              }
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{t.description}</p>
              <p className="text-xs text-gray-400 dark:text-gray-500">{t.category} · {formatDate(t.date)}</p>
            </div>
            <span className={`text-sm font-semibold ${
              t.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
            }`}>
              {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
