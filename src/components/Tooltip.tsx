import React, { ReactNode } from 'react';
import { useState } from 'react';

interface TooltipProps {
  message: string;
  children: ReactNode;
}

const Tooltip: React.FC<TooltipProps> = ({ message, children }) => {
  const [visible, setVisible] = useState(false);
  return (
    <div
      className="tooltip-container"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      {visible && (
        <div role="tooltip" className="tooltip-box">
          {message}
        </div>
      )}
    </div>
  );
};

export default Tooltip;