import { cn } from "../../utils/cn";

const Section = ({ children, className, ...props }: HTMLSectionProps) => {
  return (
    <section className={cn("px-5 md:px-10", className)} {...props}>
      {children}
    </section>
  );
};

export default Section;
