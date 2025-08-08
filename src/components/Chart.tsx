import React from 'react';
import { Line } from 'react-chartjs-2';
import 'chart.js/auto';

interface ChartProps {
  data: any;
  options?: any;
}

const Chart: React.FC<ChartProps> = ({ data, options }) => (
  <div className="chart-wrapper" role="img" aria-label="Data Chart">
    <Line data={data} options={options} />
  </div>
);

export default Chart;
