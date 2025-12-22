import { cn } from "../../utils/cn";

const Section = ({ children, className, ...props }: HTMLSectionProps) => {
  return (
    <section className={cn("px-5 md:px-10", className)} {...props}>
      {children}
    </section>
  );
};

export default Section;

// Example with interface & HTML props
// export interface ComponentPropsInterfaceExample {
//   foo: string;
//   bar: number;
// }

// const Section = ({ bar, foo, children, className, ...props }: ComponentPropsInterfaceExample & HTMLSectionProps) => {
//   return (
//     <section className={cn("px-5 md:px-10", className)} {...props}>
//       {children}
//     </section>
//   );
// };
