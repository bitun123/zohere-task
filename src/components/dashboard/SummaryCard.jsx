import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * @param {{ title: string, value: number, type: 'income'|'expense'|'balance'|'count', icon: React.ElementType, subtitle?: string }} props
 */
export default function SummaryCard({ title, value, type, icon: Icon, subtitle }) {
  const colorMap = {
    income: {
      bg: 'bg-emerald-50 dark:bg-emerald-900/20',
      iconBg: 'bg-emerald-100 dark:bg-emerald-800/40',
      iconColor: 'text-emerald-600 dark:text-emerald-400',
      value: 'text-emerald-600 dark:text-emerald-400',
      trend: <TrendingUp size={14} className="text-emerald-500" />,
    },
    expense: {
      bg: 'bg-red-50 dark:bg-red-900/20',
      iconBg: 'bg-red-100 dark:bg-red-800/40',
      iconColor: 'text-red-600 dark:text-red-400',
      value: 'text-red-600 dark:text-red-400',
      trend: <TrendingDown size={14} className="text-red-500" />,
    },
    balance: {
      bg: 'bg-brand-50 dark:bg-brand-900/20',
      iconBg: 'bg-brand-100 dark:bg-brand-800/40',
      iconColor: 'text-brand-600 dark:text-brand-400',
      value: value >= 0 ? 'text-brand-600 dark:text-brand-400' : 'text-red-600 dark:text-red-400',
      trend: value >= 0 ? <TrendingUp size={14} className="text-brand-500" /> : <TrendingDown size={14} className="text-red-500" />,
    },
    count: {
      bg: 'bg-slate-50 dark:bg-slate-900/40',
      iconBg: 'bg-slate-100 dark:bg-slate-800/40',
      iconColor: 'text-slate-600 dark:text-slate-400',
      value: 'text-slate-700 dark:text-slate-300',
      trend: <Minus size={14} className="text-slate-400" />,
    },
  };

  const style = colorMap[type];
  const displayValue = type === 'count' ? value.toString() : formatCurrency(value);

  return (
    <div className={`card p-5 flex flex-col gap-3 hover:shadow-md transition-all duration-200 animate-fade-in ${style.bg}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">{title}</p>
          <p className={`text-2xl font-bold mt-1 ${style.value}`}>{displayValue}</p>
        </div>
        <div className={`p-2.5 rounded-xl ${style.iconBg}`}>
          <Icon size={20} className={style.iconColor} />
        </div>
      </div>
      {subtitle && (
        <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
          {style.trend}
          <span>{subtitle}</span>
        </div>
      )}
    </div>
  );
}
