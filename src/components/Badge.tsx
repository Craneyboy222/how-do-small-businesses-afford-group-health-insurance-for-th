import React from 'react';

interface BadgeProps {
  text: string;
  type?: 'success' | 'info' | 'warning' | 'error';
}

const Badge: React.FC<BadgeProps> = ({ text, type = 'info' }) => {
  const typeClasses = {
    success: 'bg-green-100 text-green-800',
    info: 'bg-blue-100 text-blue-800',
    warning: 'bg-yellow-100 text-yellow-800',
    error: 'bg-red-100 text-red-800',
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${typeClasses[type]}`}>
      {text}
    </span>
  );
};

export default Badge;
