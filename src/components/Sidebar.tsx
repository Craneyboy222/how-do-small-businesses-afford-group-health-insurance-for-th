import React from 'react';

interface SidebarProps {
  isOpen: boolean;
  toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, toggleSidebar }) => {
  return (
    <aside className={`fixed inset-y-0 left-0 w-64 bg-gray-900 text-white ${isOpen ? 'block' : 'hidden'}`} aria-label="Sidebar">
      <button onClick={toggleSidebar} className="text-white">Close</button>
      <ul>
        <li>Link 1</li>
        <li>Link 2</li>
        <li>Link 3</li>
      </ul>
    </aside>
  );
};

export default Sidebar;
