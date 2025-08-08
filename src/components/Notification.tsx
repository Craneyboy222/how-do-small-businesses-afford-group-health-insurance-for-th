import React from 'react';

interface NotificationProps {
  title: string;
  description: string;
  onDismiss: () => void;
}

const Notification: React.FC<NotificationProps> = ({ title, description, onDismiss }) => {
  return (
    <div className="p-4 bg-white shadow-lg rounded-lg max-w-sm w-full">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <p className="mt-1 text-sm text-gray-500">{description}</p>
        </div>
        <button
          onClick={onDismiss}
          className="ml-4 focus:outline-none focus:ring-2 focus:ring-offset-2"
          aria-label="Dismiss notification"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default Notification;
