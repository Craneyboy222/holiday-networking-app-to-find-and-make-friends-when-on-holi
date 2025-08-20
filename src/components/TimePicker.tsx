import React from 'react';
import PropTypes from 'prop-types';
import TimePicker from 'react-time-picker';

interface TimePickerComponentProps {
  value: string;
  onChange: (time: string) => void;
  className?: string;
}

const TimePickerComponent: React.FC<TimePickerComponentProps> = ({ value, onChange, className }) => {
  return <TimePicker onChange={onChange} value={value} className={className} aria-label="Time picker" />;
};

TimePickerComponent.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default TimePickerComponent;
