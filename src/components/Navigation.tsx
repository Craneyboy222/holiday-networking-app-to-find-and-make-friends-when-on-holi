import React from 'react';
import { Link } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav className="bg-gray-100 p-4 mb-4 rounded-md shadow-sm">
      <ul className="flex space-x-4">
        <li><Link to="/" className="text-blue-500 hover:underline">Home</Link></li>
        <li><Link to="/profile" className="text-blue-500 hover:underline">Profile</Link></li>
        <li><Link to="/messages" className="text-blue-500 hover:underline">Messages</Link></li>
        <li><Link to="/events" className="text-blue-500 hover:underline">Events</Link></li>
      </ul>
    </nav>
  );
};

export default Navigation;