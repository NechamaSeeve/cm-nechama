import React from 'react';

type CardProps = {
  variant?: 'section' | 'card' | 'heading' | 'form';
  className?: string;
  children: React.ReactNode;
};

const variantStyles: Record<string, string> = {
  section: 'px-10 py-16',
  card: '',
  heading: 'px-6 py-4 md:px-10 md:py-6',
  form: 'px-8 py-10 border border-white/20',
};

const Card = ({ variant = 'card', className = '', children }: CardProps) => {
  const base = 'bg-secondary  opacity-100';
  const classes = `${base} ${variantStyles[variant] ?? ''} ${className}`.trim();

  return <div className={classes}>{children}</div>;
};
export default Card;
