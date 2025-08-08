import React from 'react';

interface MetricProps {
  label: string;
  value: number;
  unit?: string;
}

const Metric: React.FC<MetricProps> = ({ label, value, unit }) => {
  return (
    <div className="flex flex-col items-center">
      <span className="text-lg font-medium text-gray-600">{label}</span>
      <span className="text-4xl font-bold text-gray-900">{value}{unit}</span>
    </div>
  );
};

export default Metric;
