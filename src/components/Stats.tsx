import React from 'react';

interface StatsProps {
  title: string;
  value: string | number;
  change?: string;
}

const Stats: React.FC<StatsProps> = ({ title, value, change }) => {
  return (
    <div className="bg-white shadow rounded-lg p-4">
      <h3 className="text-sm font-medium text-gray-500 truncate">{title}</h3>
      <div className="mt-1 text-3xl font-semibold text-gray-900">{value}</div>
      {change && <div className="mt-2 flex items-baseline text-sm font-semibold text-green-600">
        {change}
      </div>}
    </div>
  );
};

export default Stats;
