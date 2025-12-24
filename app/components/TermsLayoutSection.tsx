import React from "react";

type TermsLayoutSectionProps = {
  children?: React.ReactNode;
};

const Section = ({ children }: TermsLayoutSectionProps) => {
  return (
    <section className='flex justify-center'>
      <div className='mx-5 w-full max-w-[1126px] bg-white p-6 lg:px-28 lg:pt-10 lg:pb-24'>{children}</div>
    </section>
  );
};

export default Section;
