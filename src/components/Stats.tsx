import React from 'react';

interface StatsProps {
  stats: { label: string; value: number }[];
}

const Stats: React.FC<StatsProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <div key={index} className="p-4 bg-white rounded-lg shadow">
          <dt className="text-sm font-medium text-gray-500 truncate">{stat.label}</dt>
          <dd className="mt-1 text-3xl font-semibold text-gray-900">{stat.value}</dd>
        </div>
      ))}
    </div>
  );
};

export default Stats;