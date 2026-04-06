import React from 'react';

/**
 * @param {{
 *   title: string,
 *   value: string,
 *   subtitle?: string,
 *   icon: React.ElementType,
 *   accent?: 'default'|'green'|'red'|'orange'|'blue'
 * }} props
 */
export default function InsightCard({ title, value, subtitle, icon: Icon, accent = 'default' }) {
  const accentMap = {
    default: {
      bg: 'bg-brand-50 dark:bg-brand-900/20',
      iconBg: 'bg-brand-100 dark:bg-brand-800/40',
      iconColor: 'text-brand-600 dark:text-brand-400',
      valueColor: 'text-brand-700 dark:text-brand-300',
    },
    green: {
      bg: 'bg-emerald-50 dark:bg-emerald-900/20',
      iconBg: 'bg-emerald-100 dark:bg-emerald-800/40',
      iconColor: 'text-emerald-600 dark:text-emerald-400',
      valueColor: 'text-emerald-700 dark:text-emerald-300',
    },
    red: {
      bg: 'bg-red-50 dark:bg-red-900/20',
      iconBg: 'bg-red-100 dark:bg-red-800/40',
      iconColor: 'text-red-600 dark:text-red-400',
      valueColor: 'text-red-700 dark:text-red-300',
    },
    orange: {
      bg: 'bg-amber-50 dark:bg-amber-900/20',
      iconBg: 'bg-amber-100 dark:bg-amber-800/40',
      iconColor: 'text-amber-600 dark:text-amber-400',
      valueColor: 'text-amber-700 dark:text-amber-300',
    },
    blue: {
      bg: 'bg-blue-50 dark:bg-blue-900/20',
      iconBg: 'bg-blue-100 dark:bg-blue-800/40',
      iconColor: 'text-blue-600 dark:text-blue-400',
      valueColor: 'text-blue-700 dark:text-blue-300',
    },
  };

  const style = accentMap[accent];

  return (
    <div className={`card p-5 hover:shadow-md transition-all duration-200 animate-fade-in ${style.bg}`}>
      <div className="flex items-start gap-3">
        <div className={`p-2.5 rounded-xl ${style.iconBg} flex-shrink-0`}>
          <Icon size={20} className={style.iconColor} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">{title}</p>
          <p className={`text-lg font-bold mt-0.5 ${style.valueColor}`}>{value}</p>
          {subtitle && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{subtitle}</p>
          )}
        </div>
      </div>
    </div>
  );
}
