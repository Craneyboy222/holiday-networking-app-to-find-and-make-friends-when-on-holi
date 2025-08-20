import React from 'react';
import PropTypes from 'prop-types';
import { Line } from 'react-chartjs-2';

interface ChartProps {
  data: any;
  options?: any;
  className?: string;
}

const Chart: React.FC<ChartProps> = ({ data, options, className }) => {
  return <Line data={data} options={options} className={className} aria-label="Data chart" />;
};

Chart.propTypes = {
  data: PropTypes.object.isRequired,
  options: PropTypes.object,
  className: PropTypes.string,
};

export default Chart;
