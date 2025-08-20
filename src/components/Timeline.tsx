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
    <ul className="space-y-4">
      {events.map((event, index) => (
        <li key={index} className="flex items-start">
          <div className="flex-shrink-0">
            <span className="block h-8 w-8 rounded-full bg-blue-500"></span>
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-bold">{event.title}</h3>
            <time className="block text-gray-500">{event.date}</time>
            <p className="mt-2 text-gray-600">{event.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default Timeline;