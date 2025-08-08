import React, { useState } from 'react';

interface Tab {
  label: string;
  content: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
}

const Tabs: React.FC<TabsProps> = ({ tabs }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div>
      <div className="border-b">
        <nav className="flex">
          {tabs.map((tab, index) => (
            <button
              key={index}
              className={`px-4 py-2 text-sm font-medium ${activeIndex === index ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}
              onClick={() => setActiveIndex(index)}
              aria-selected={activeIndex === index}
              role="tab"
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
      <div role="tabpanel" className="p-4">
        {tabs[activeIndex].content}
      </div>
    </div>
  );
};

export default Tabs;
