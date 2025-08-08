import React from 'react';
import { Line } from 'react-chartjs-2';
import { ChartData, ChartOptions } from 'chart.js';
import 'tailwindcss/tailwind.css';

interface AreaChartProps {
  data: ChartData<'line'>;
  options?: ChartOptions<'line'>;
  ariaLabel: string;
}

const defaultOptions: ChartOptions<'line'> = {
  responsive: true,
  elements: {
    line: {
      tension: 0.3,
      fill: true,
    },
  },
  scales: {
    x: {
      title: {
        display: true,
        text: 'Time',
      },
    },
    y: {
      title: {
        display: true,
        text: 'Value',
      },
    },
  },
  plugins: {
    legend: {
      display: true,
      position: 'bottom',
    },
  },
};

const AreaChart: React.FC<AreaChartProps> = ({ data, options, ariaLabel }) => {
  const chartOptions = { ...defaultOptions, ...options };

  return (
    <div className="w-full max-w-lg mx-auto">
      <Line data={data} options={chartOptions} aria-label={ariaLabel} role="img" />
    </div>
  );
};

export default AreaChart;
