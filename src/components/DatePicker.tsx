import React, { useState } from 'react';
import PropTypes from 'prop-types';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface DatePickerComponentProps {
  selectedDate: Date;
  onChange: (date: Date) => void;
  className?: string;
}

const DatePickerComponent: React.FC<DatePickerComponentProps> = ({ selectedDate, onChange, className }) => {
  return <DatePicker selected={selectedDate} onChange={onChange} className={className} aria-label="Date picker" />;
};

DatePickerComponent.propTypes = {
  selectedDate: PropTypes.instanceOf(Date).isRequired,
  onChange: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default DatePickerComponent;
