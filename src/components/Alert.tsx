import React from 'react';
import clsx from 'clsx';

type AlertProps = {
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  onClose?: () => void;
};

const Alert: React.FC<AlertProps> = ({ message, type, onClose }) => {
  return (
    <div
      role="alert"
      className={clsx(
        'p-4 mb-4 text-sm rounded-lg',
        type === 'success' && 'bg-green-100 text-green-700',
        type === 'error' && 'bg-red-100 text-red-700',
        type === 'warning' && 'bg-yellow-100 text-yellow-700',
        type === 'info' && 'bg-blue-100 text-blue-700'
      )}
      aria-live="assertive"
    >
      <div className="flex justify-between items-center">
        <span>{message}</span>
        {onClose && (
          <button
            onClick={onClose}
            className="ml-4 focus:outline-none focus:ring-2 focus:ring-offset-2"
            aria-label="Close alert"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
};

export default Alert;
