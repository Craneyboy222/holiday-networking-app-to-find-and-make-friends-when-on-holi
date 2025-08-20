import React from 'react';
import {
  BarChart as ReBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface BarChartProps {
  data: any[];
  dataKeyX: string;
  dataKeyY: string;
}

const BarChart: React.FC<BarChartProps> = ({ data, dataKeyX, dataKeyY }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <ReBarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey={dataKeyX} />
        <YAxis />
        <Tooltip />
        <Bar dataKey={dataKeyY} fill="#82ca9d" />
      </ReBarChart>
    </ResponsiveContainer>
  );
};

export default BarChart;