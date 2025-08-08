import React, { useState } from 'react';
import TimePicker from 'react-time-picker';

interface TimePickerProps {
  onChange: (time: string) => void;
  value: string;
}

const CustomTimePicker: React.FC<TimePickerProps> = ({ onChange, value }) => (
  <TimePicker
    onChange={onChange}
    value={value}
    className="border border-gray-300 p-2 rounded"
    aria-label="Time Picker"
  />
);

export default CustomTimePicker;
