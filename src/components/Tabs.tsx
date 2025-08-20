import React, { useState } from 'react';
import classNames from 'classnames';

type TabItem = {
  label: string;
  content: React.ReactNode;
};

type TabsProps = {
  tabs: TabItem[];
};

const Tabs: React.FC<TabsProps> = ({ tabs }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="tabs-container">
      <ul className="tabs-list" role="tablist">
        {tabs.map((tab, index) => (
          <li key={index} role="presentation">
            <button
              role="tab"
              aria-selected={activeTab === index}
              className={classNames('tab-item', { 'active': activeTab === index })}
              onClick={() => setActiveTab(index)}
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>
      <div className="tab-content" role="tabpanel">
        {tabs[activeTab].content}
      </div>
    </div>
  );
};

export default Tabs;