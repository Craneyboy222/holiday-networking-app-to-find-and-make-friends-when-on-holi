import React, { FC } from 'react';
import { Pie } from 'react-chartjs-2';
import { ChartData, ChartOptions } from 'chart.js';

interface PieChartProps {
    data: ChartData<'pie'>;
    options?: ChartOptions<'pie'>;
}

const PieChart: FC<PieChartProps> = ({ data, options }) => {
    return (
        <div role="img" aria-label="Pie chart displaying data">
            <Pie data={data} options={options} />
        </div>
    );
};

export default PieChart;
