import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

interface MenuItem {
  label: string;
  to: string;
}

interface MenuProps {
  items: MenuItem[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden text-gray-500 hover:text-gray-700 focus:outline-none focus:text-gray-700"
        aria-label="Toggle menu"
      >
        <svg
          className="h-6 w-6"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M4 6h16M4 12h16m-7 6h7" />
        </svg>
      </button>
      <nav className={`md:flex md:items-center ${isOpen ? 'block' : 'hidden'}`}>
        {items.map((item, index) => (
          <NavLink
            key={index}
            to={item.to}
            className="block mt-4 md:inline-block md:mt-0 text-gray-500 hover:text-gray-700 px-2"
            activeClassName="text-blue-500"
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Menu;
