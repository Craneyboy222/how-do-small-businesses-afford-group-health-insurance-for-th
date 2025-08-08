import React from 'react';
import { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface DatePickerProps {
  onChange: (date: Date) => void;
  selectedDate: Date;
}

const CustomDatePicker: React.FC<DatePickerProps> = ({ onChange, selectedDate }) => (
  <DatePicker
    selected={selectedDate}
    onChange={onChange}
    className="border border-gray-300 p-2 rounded"
    aria-label="Date Picker"
  />
);

export default CustomDatePicker;
