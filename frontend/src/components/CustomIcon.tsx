import Image from 'next/image';
import React from 'react';

type CustomIconProps = {
  name: string; // file name without extension, placed in /assets/icons/
  size?: number;
  className?: string;
};

export const CustomIcon: React.FC<CustomIconProps> = ({ name, size = 18, className = '' }) => (
  <Image
    src={`/assets/icons/${name}.svg`}
    alt={name}
    width={size}
    height={size}
    className={className}
    priority={false}
  />
);
