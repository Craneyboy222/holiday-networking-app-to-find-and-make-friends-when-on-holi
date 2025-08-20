import React from 'react';
import classNames from 'classnames';

interface AvatarProps {
  src: string;
  alt: string;
  size?: 'small' | 'medium' | 'large';
}

const Avatar: React.FC<AvatarProps> = ({ src, alt, size = 'medium' }) => {
  const sizeClasses = classNames({
    'h-8 w-8': size === 'small',
    'h-12 w-12': size === 'medium',
    'h-16 w-16': size === 'large',
  });

  return (
    <img
      src={src}
      alt={alt}
      className={classNames('rounded-full', sizeClasses)}
      aria-label={`Avatar for ${alt}`}
    />
  );
};

export default Avatar;