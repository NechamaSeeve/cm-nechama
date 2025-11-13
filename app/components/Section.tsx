import { twMerge } from 'tailwind-merge';
type SectionProps = {
  children?: React.ReactNode;
  className?: string;
};
const Section = ({ children, className }: SectionProps) => {
  return (
    <section
      className={twMerge(
        'bg-secondary w-full mx-auto opacity-100  max-w-[1440px] px-5 pt-6 pb-10 md:px-10 md:py-10 rounded-b-2xl',
        className
      )}
    >
      {children}
    </section>
  );
};

export default Section;
