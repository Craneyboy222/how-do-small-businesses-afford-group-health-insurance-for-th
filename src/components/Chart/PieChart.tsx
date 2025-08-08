import React from 'react';
import { Pie } from 'react-chartjs-2';
import { ChartData, ChartOptions } from 'chart.js';
import 'chartjs-plugin-datalabels';
import 'tailwindcss/tailwind.css';

interface PieChartProps {
  data: ChartData<'pie'>;
  options?: ChartOptions<'pie'>;
  ariaLabel: string;
}

const defaultOptions: ChartOptions<'pie'> = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top',
    },
    datalabels: {
      color: '#fff',
      formatter: (value: number) => `${value}%`,
    },
  },
};

const PieChart: React.FC<PieChartProps> = ({ data, options, ariaLabel }) => {
  const chartOptions = { ...defaultOptions, ...options };

  return (
    <div className="w-full max-w-md mx-auto">
      <Pie data={data} options={chartOptions} aria-label={ariaLabel} role="img" />
    </div>
  );
};

export default PieChart;
