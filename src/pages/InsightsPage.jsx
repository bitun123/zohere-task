import React from 'react';
import InsightCard from '../components/insights/InsightCard';
import { useInsights } from '../hooks/useInsights';
import { useTransactionStore } from '../state/useTransactionStore';
import {
  AlertTriangle, TrendingDown, TrendingUp, Percent, Activity,
  Star, BarChart2, Award
} from 'lucide-react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend
} from 'recharts';
import { useChartData } from '../hooks/useChartData';

function formatCurrency(v) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(v);
}

function percentDiff(current, previous) {
  if (previous === 0) return current > 0 ? '+100%' : '0%';
  const diff = ((current - previous) / previous) * 100;
  return (diff >= 0 ? '+' : '') + diff.toFixed(1) + '%';
}

const MonthTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-3 shadow-xl text-sm">
      <p className="font-semibold mb-2 text-gray-700 dark:text-gray-200">{label}</p>
      {payload.map((e) => (
        <div key={e.name} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ background: e.fill || e.color }} />
          <span className="text-gray-500 dark:text-gray-400">{e.name}:</span>
          <span className="font-semibold text-gray-900 dark:text-white">${e.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
};

export default function InsightsPage() {
  const insights = useInsights();
  const { balanceChartData } = useChartData();

  const expenseChgLabel = percentDiff(insights.currentMonthExpenses, insights.previousMonthExpenses);
  const incomeChgLabel = percentDiff(insights.currentMonthIncome, insights.previousMonthIncome);
  const expenseWentDown = insights.currentMonthExpenses <= insights.previousMonthExpenses;
  const incomeWentUp = insights.currentMonthIncome >= insights.previousMonthIncome;

  // Build comparison chart data
  const comparisonData = [
    {
      name: 'Expenses',
      [insights.previousMonthLabel]: insights.previousMonthExpenses,
      [insights.currentMonthLabel]: insights.currentMonthExpenses,
    },
    {
      name: 'Income',
      [insights.previousMonthLabel]: insights.previousMonthIncome,
      [insights.currentMonthLabel]: insights.currentMonthIncome,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page title */}
      <div>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">Insights</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
          Smart analysis of your spending and earning patterns
        </p>
      </div>

      {/* Insight Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {insights.highestCategory && (
          <InsightCard
            title="Top Spending Category"
            value={insights.highestCategory.name}
            subtitle={`${formatCurrency(insights.highestCategory.total)} total spent`}
            icon={AlertTriangle}
            accent="red"
          />
        )}

        {insights.mostFrequentCategory && (
          <InsightCard
            title="Most Frequent Category"
            value={insights.mostFrequentCategory.name}
            subtitle={`${insights.mostFrequentCategory.count} transactions`}
            icon={Activity}
            accent="orange"
          />
        )}

        <InsightCard
          title="Savings Rate"
          value={`${insights.savingsRate.toFixed(1)}%`}
          subtitle="Of total income that is saved"
          icon={Percent}
          accent={insights.savingsRate >= 20 ? 'green' : insights.savingsRate < 10 ? 'red' : 'orange'}
        />

        <InsightCard
          title={`${insights.currentMonthLabel} Expenses`}
          value={formatCurrency(insights.currentMonthExpenses)}
          subtitle={`vs ${formatCurrency(insights.previousMonthExpenses)} last month (${expenseChgLabel})`}
          icon={expenseWentDown ? TrendingDown : TrendingUp}
          accent={expenseWentDown ? 'green' : 'red'}
        />

        <InsightCard
          title={`${insights.currentMonthLabel} Income`}
          value={formatCurrency(insights.currentMonthIncome)}
          subtitle={`vs ${formatCurrency(insights.previousMonthIncome)} last month (${incomeChgLabel})`}
          icon={incomeWentUp ? TrendingUp : TrendingDown}
          accent={incomeWentUp ? 'green' : 'red'}
        />

        <InsightCard
          title="Avg Transaction"
          value={formatCurrency(insights.avgTransactionAmount)}
          subtitle="Average amount per transaction"
          icon={BarChart2}
          accent="blue"
        />

        {insights.lowestCategory && (
          <InsightCard
            title="Lowest Spending Category"
            value={insights.lowestCategory.name}
            subtitle={`${formatCurrency(insights.lowestCategory.total)} total`}
            icon={Award}
            accent="green"
          />
        )}
      </div>

      {/* Monthly Comparison Bar Chart */}
      <div className="card p-5">
        <div className="mb-4">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white">Month-over-Month Comparison</h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            {insights.previousMonthLabel} vs {insights.currentMonthLabel}
          </p>
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={comparisonData} margin={{ top: 4, right: 4, left: 0, bottom: 4 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-gray-100 dark:text-gray-800" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} tickLine={false} />
            <YAxis tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
            <Tooltip content={<MonthTooltip />} />
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '12px' }} />
            <Bar dataKey={insights.previousMonthLabel} fill="#a5b4fc" radius={[4, 4, 0, 0]} />
            <Bar dataKey={insights.currentMonthLabel} fill="#6366f1" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Trend over all months */}
      <div className="card p-5">
        <div className="mb-4">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white">Net Balance per Month</h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Monthly net savings trend</p>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={balanceChartData} margin={{ top: 4, right: 4, left: 0, bottom: 4 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-gray-100 dark:text-gray-800" />
            <XAxis dataKey="date" tick={{ fontSize: 11 }} tickLine={false} />
            <YAxis tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
            <Tooltip formatter={(v) => [`$${v.toLocaleString()}`, 'Balance']} />
            <Bar
              dataKey="balance"
              name="Net Balance"
              radius={[4, 4, 0, 0]}
              fill="#6366f1"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
