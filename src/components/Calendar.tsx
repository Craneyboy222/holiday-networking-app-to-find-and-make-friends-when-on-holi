import React from 'react';
import PropTypes from 'prop-types';
import { Calendar as ReactCalendar } from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

interface CalendarProps {
  onChange: (date: Date) => void;
  value: Date;
  className?: string;
}

const Calendar: React.FC<CalendarProps> = ({ onChange, value, className }) => {
  return <ReactCalendar onChange={onChange} value={value} className={className} aria-label="Calendar" />;
};

Calendar.propTypes = {
  onChange: PropTypes.func.isRequired,
  value: PropTypes.instanceOf(Date).isRequired,
  className: PropTypes.string,
};

export default Calendar;
