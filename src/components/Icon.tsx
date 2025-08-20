import React from 'react';
import * as Icons from 'react-icons/ai';

interface IconProps {
  name: keyof typeof Icons;
  size?: string;
  color?: string;
}

const Icon: React.FC<IconProps> = ({ name, size = '1em', color = 'currentColor' }) => {
  const IconComponent = Icons[name];

  return IconComponent ? <IconComponent size={size} color={color} aria-hidden='true' /> : null;
};

export default Icon;
