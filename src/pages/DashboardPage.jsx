import React from 'react';
import SummaryCard from '../components/dashboard/SummaryCard';
import BalanceChart from '../components/dashboard/BalanceChart';
import CategoryChart from '../components/dashboard/CategoryChart';
import RecentTransactions from '../components/dashboard/RecentTransactions';
import { useSummaryStats } from '../hooks/useSummaryStats';
import { DollarSign, TrendingUp, TrendingDown, Hash } from 'lucide-react';

export default function DashboardPage() {
  const { totalBalance, totalIncome, totalExpenses, transactionCount } = useSummaryStats();

  return (
    <div className="space-y-6">
      {/* Page title */}
      <div>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Your financial overview at a glance</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <SummaryCard
          title="Total Balance"
          value={totalBalance}
          type="balance"
          icon={DollarSign}
          subtitle="Net balance (income − expenses)"
        />
        <SummaryCard
          title="Total Income"
          value={totalIncome}
          type="income"
          icon={TrendingUp}
          subtitle="All-time earnings"
        />
        <SummaryCard
          title="Total Expenses"
          value={totalExpenses}
          type="expense"
          icon={TrendingDown}
          subtitle="All-time spending"
        />
        <SummaryCard
          title="Transactions"
          value={transactionCount}
          type="count"
          icon={Hash}
          subtitle="Total records"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <BalanceChart />
        </div>
        <div>
          <CategoryChart />
        </div>
      </div>

      {/* Recent Transactions */}
      <RecentTransactions />
    </div>
  );
}
