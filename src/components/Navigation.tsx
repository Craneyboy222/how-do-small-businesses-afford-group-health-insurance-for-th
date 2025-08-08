import React from 'react';
import { NavLink } from 'react-router-dom';

export const Navigation: React.FC = () => {
  return (
    <nav className="bg-gray-100 shadow p-4">
      <ul className="flex space-x-4">
        <li><NavLink to="/dashboard" activeClassName="text-blue-500" exact>Dashboard</NavLink></li>
        <li><NavLink to="/compare" activeClassName="text-blue-500">Compare Plans</NavLink></li>
        <li><NavLink to="/documents" activeClassName="text-blue-500">Documents</NavLink></li>
        <li><NavLink to="/support" activeClassName="text-blue-500">Support</NavLink></li>
      </ul>
    </nav>
  );
};
