import React, { useState } from 'react';
import {
  ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend
} from 'recharts';
import { useChartData } from '../../hooks/useChartData';

function formatCurrency(v) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(v);
}

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const { name, value, fill } = payload[0].payload;
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-3 shadow-xl text-sm">
      <div className="flex items-center gap-2 mb-1">
        <span className="w-3 h-3 rounded-full" style={{ background: fill }} />
        <span className="font-semibold text-gray-800 dark:text-gray-200">{name}</span>
      </div>
      <p className="text-gray-600 dark:text-gray-400">{formatCurrency(value)}</p>
    </div>
  );
};

const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.05) return null;
  const RADIAN = Math.PI / 180;
  const r = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + r * Math.cos(-midAngle * RADIAN);
  const y = cy + r * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export default function CategoryChart() {
  const { categoryChartData } = useChartData();
  const [activeIndex, setActiveIndex] = useState(null);

  if (!categoryChartData.length) {
    return (
      <div className="card p-6 flex items-center justify-center h-64 text-gray-400 dark:text-gray-600">
        No expense data
      </div>
    );
  }

  return (
    <div className="card p-5">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-gray-900 dark:text-white">Spending by Category</h2>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Distribution of all expenses</p>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={categoryChartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={95}
            paddingAngle={2}
            dataKey="value"
            labelLine={false}
            label={renderCustomLabel}
            onMouseEnter={(_, i) => setActiveIndex(i)}
            onMouseLeave={() => setActiveIndex(null)}
          >
            {categoryChartData.map((entry, i) => (
              <Cell
                key={entry.name}
                fill={entry.fill}
                opacity={activeIndex === null || activeIndex === i ? 1 : 0.55}
                stroke="none"
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle"
            iconSize={8}
            formatter={(value) => <span style={{ fontSize: 11, color: 'currentColor' }}>{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
