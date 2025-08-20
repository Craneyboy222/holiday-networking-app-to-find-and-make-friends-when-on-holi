import React from 'react';

interface MetricProps {
  label: string;
  value: number;
  change: number;
  changeType: 'increase' | 'decrease';
}

const Metric: React.FC<MetricProps> = ({ label, value, change, changeType }) => {
  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <div className="flex items-center justify-between">
        <dt className="text-sm font-medium text-gray-500 truncate">{label}</dt>
        <dd className="text-3xl font-semibold text-gray-900">
          {value}
          <span className={`text-sm ml-2 ${changeType === 'increase' ? 'text-green-500' : 'text-red-500'}`}>
            {changeType === 'increase' ? '↑' : '↓'} {change}%
          </span>
        </dd>
      </div>
    </div>
  );
};

export default Metric;