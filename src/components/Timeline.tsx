import React from 'react';

interface TimelineEvent {
  date: string;
  title: string;
  description: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

const Timeline: React.FC<TimelineProps> = ({ events }) => {
  return (
    <ul className="timeline">
      {events.map((event, index) => (
        <li key={index} className="flex items-start">
          <div className="flex-shrink-0">
            <span className="h-2.5 w-2.5 bg-primary rounded-full"></span>
          </div>
          <div className="ml-4">
            <h3 className="text-sm font-semibold">{event.title}</h3>
            <p className="mt-1 text-sm text-gray-600">{event.date}</p>
            <p className="text-sm text-gray-500">{event.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default Timeline;
