import React from 'react';
type SectionProps = {
  children?: React.ReactNode;
  className?: string;
};
const Section = ({ children }: SectionProps) => {
  return <section>{children}</section>;
};

export default Section;
