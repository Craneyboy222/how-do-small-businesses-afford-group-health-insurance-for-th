import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import clsx from 'clsx';

type ToastProps = {
  message: string;
  type: 'success' | 'error' | 'info';
  duration?: number;
  onClose: () => void;
};

const Toast: React.FC<ToastProps> = ({ message, type, duration = 3000, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return createPortal(
    <div
      role="status"
      className={clsx(
        'fixed bottom-4 right-4 p-4 text-sm rounded-lg shadow-lg',
        type === 'success' && 'bg-green-600 text-white',
        type === 'error' && 'bg-red-600 text-white',
        type === 'info' && 'bg-blue-600 text-white'
      )}
    >
      {message}
    </div>,
    document.body
  );
};

export default Toast;
