import React from 'react';
import clsx from 'clsx';

type IconProps = {
  name: 'check' | 'error' | 'info' | 'warning';
  size?: 'small' | 'medium' | 'large';
};

const Icon: React.FC<IconProps> = ({ name, size = 'medium' }) => {
  const sizeClasses = clsx(
    size === 'small' && 'h-4 w-4',
    size === 'medium' && 'h-6 w-6',
    size === 'large' && 'h-8 w-8'
  );

  const renderIcon = () => {
    switch (name) {
      case 'check':
        return <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />;
      case 'error':
        return <path d="M12 9v2m0 4h.01" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />;
      case 'info':
        return <path d="M13 16h-1v-4h-1m1-4h.01" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />;
      case 'warning':
        return <path d="M10 14l2-2m0 0l2-2m-2 2l2 2m-2-2H8m4-4h.01" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />;
      default:
        return null;
    }
  };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      className={sizeClasses}
      role="img"
      aria-label={name}
    >
      {renderIcon()}
    </svg>
  );
};

export default Icon;
