import { PropsWithChildren, PropsWithRef } from "react";

type PropsWithRefAndChildren<T> = PropsWithChildren<PropsWithRef<T>>;

declare global {
  type HTMLMainProps = React.HTMLAttributes<HTMLDivElement>;

  type HTMLDivProps = React.HTMLAttributes<HTMLDivElement>;

  type HTMLSpanProps = React.HTMLAttributes<HTMLSpanElement>;

  type HTMLSectionProps = React.HTMLAttributes<HTMLSectionElement>;

  type HTMLNavProps = React.HTMLAttributes<HTMLNavElement>;

  type HTMLHeaderProps = React.HTMLAttributes<HTMLDivElement>;

  type HTMLFooterProps = React.HTMLAttributes<HTMLDivElement>;

  type HTMLButtonProps = React.HTMLAttributes<HTMLButtonElement>;

  type HTMLAnchorProps = React.HTMLAttributes<HTMLAnchorElement>;

  type HTMLInputProps = Omit<React.HTMLAttributes<HTMLInputElement>, "children" | "dangerouslySetInnerHTML">;

  type HTMLTextAreaProps = Omit<React.HTMLAttributes<HTMLTextAreaElement>, "children" | "dangerouslySetInnerHTML">;

  type HTMLFormProps = React.HTMLAttributes<HTMLFormElement>;

  type HTMLHeadingProps = React.HTMLAttributes<HTMLHeadingElement>;

  type HTMLParagraphProps = React.HTMLAttributes<HTMLParagraphElement>;

  type HTMLSVGProps = React.HTMLAttributes<SVGElement>;

  type HTMLLabelProps = React.HTMLAttributes<HTMLLabelElement>;

  type HTMLAsideProps = React.HTMLAttributes<HTMLAsideElement>;

  type HTMLLiProps = React.HTMLAttributes<HTMLLIElement>;

  type HTMLHrvProps = React.HTMLAttributes<HTMLHRElement>;
}
