import React from 'react';
import { Link } from 'react-router-dom';
import classNames from 'classnames';

interface MenuItem {
  label: string;
  path: string;
  icon?: React.ReactNode;
}

type MenuProps = {
  items: MenuItem[];
};

const Menu: React.FC<MenuProps> = ({ items }) => {
  return (
    <nav className="menu-nav">
      <ul className="menu-list">
        {items.map((item, index) => (
          <li key={index} className="menu-item">
            <Link to={item.path} className="menu-link">
              {item.icon && <span className="menu-icon">{item.icon}</span>}
              <span className="menu-label">{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Menu;