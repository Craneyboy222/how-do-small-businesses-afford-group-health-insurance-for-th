import React from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';

interface CalendarProps {
  events: Array<{ title: string; date: string }>;
}

const Calendar: React.FC<CalendarProps> = ({ events }) => (
  <div>
    <FullCalendar plugins={[dayGridPlugin]} initialView="dayGridMonth" events={events} />
  </div>
);

export default Calendar;
