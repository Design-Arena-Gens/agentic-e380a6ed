"use client";

import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler);

interface DailyChartProps {
  data: Record<string, number>;
}

export const DailyChart = ({ data }: DailyChartProps) => {
  const labels = Object.keys(data).sort();
  const values = labels.map((label) => data[label]);

  return (
    <Line
      data={{
        labels,
        datasets: [
          {
            label: 'Daily Spend',
            data: values,
            borderColor: '#38bdf8',
            backgroundColor: 'rgba(56, 189, 248, 0.25)',
            fill: true,
            tension: 0.4
          }
        ]
      }}
      options={{
        scales: {
          x: {
            ticks: {
              color: '#94a3b8'
            },
            grid: {
              display: false
            }
          },
          y: {
            ticks: {
              color: '#94a3b8'
            },
            grid: {
              color: 'rgba(148, 163, 184, 0.1)'
            }
          }
        },
        plugins: {
          legend: {
            labels: {
              color: '#e2e8f0'
            }
          }
        }
      }}
    />
  );
};
