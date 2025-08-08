import React from 'react';

interface ButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

const Button: React.FC<ButtonProps> = ({ onClick, children, variant = 'primary' }) => {
  const baseClasses = 'px-4 py-2 rounded focus:outline-none focus:shadow-outline';
  const variantClasses = variant === 'primary' ? 'bg-blue-500 text-white hover:bg-blue-700' : 'bg-gray-500 text-white hover:bg-gray-700';

  return (
    <button className={`${baseClasses} ${variantClasses}`} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;
