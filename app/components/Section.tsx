const Section = ({ children, ...props }: HTMLSectionProps) => {
  return (
    <section className='px-5 md:px-10' {...props}>
      {children}
    </section>
  );
};

export default Section;
