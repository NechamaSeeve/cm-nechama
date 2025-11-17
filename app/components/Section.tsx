import React from 'react';
type SectionProps = {
  children?: React.ReactNode;
};
const Section = ({ children }: SectionProps) => {
  return <section className="px-5 md:px-10">{children}</section>;
};

export default Section;
