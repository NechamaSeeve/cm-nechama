import { buttonClasses } from './Button';
import NextLink from 'next/link';
import React from 'react';

type LinkProps = {
  variant?: 'contained' | 'outlined' | 'text' | 'link';
  color?: 'primary' | 'secondary' | 'tertiary' | 'linkM';
  children: React.ReactNode;
  className?: string;
  href: string;
};

const Link = ({ href, className, variant = 'link', color, children }: LinkProps) => {
  const combinedClasses = `${buttonClasses({ variant, color })} ${className || ''}`;
  return (
    <NextLink href={href} className={combinedClasses}>
      {children}
    </NextLink>
  );
};

export default Link;
