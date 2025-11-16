"use client";

import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { EXPENSE_CATEGORIES } from '../../lib/constants';

ChartJS.register(ArcElement, Tooltip, Legend);

interface CategoryChartProps {
  data: Record<string, number>;
}

export const CategoryChart = ({ data }: CategoryChartProps) => {
  const labels = EXPENSE_CATEGORIES.map((cat) => cat.label);
  const colors = EXPENSE_CATEGORIES.map((cat) => cat.color);
  const values = EXPENSE_CATEGORIES.map((cat) => data[cat.id] || 0);

  return (
    <Pie
      data={{
        labels,
        datasets: [
          {
            label: 'Category Spend',
            data: values,
            backgroundColor: colors,
            borderWidth: 0
          }
        ]
      }}
      options={{
        plugins: {
          legend: {
            display: true,
            labels: {
              color: '#e2e8f0'
            }
          }
        }
      }}
    />
  );
};
