/* eslint-disable @typescript-eslint/no-non-null-assertion */
"use client";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ISbRichtext = any;
import { render, MARK_LINK, NODE_IMAGE, type RenderOptions } from "storyblok-rich-text-react-renderer";
import Image from "next/image";
import Link from "next/link";
import { ClassValue } from "clsx";

export interface RichTextProps {
  content: ISbRichtext;
  className?: ClassValue;
}

export const RichText = ({ content, className, ...props }: RichTextProps) => {
  const options: RenderOptions = {
    markResolvers: {
      [MARK_LINK]: (children, { href, target }) => {
        return (
          <Link href={href!} target={target}>
            {children}
          </Link>
        );
      }
    },
    nodeResolvers: {
      [NODE_IMAGE]: (children, { src, alt }) => {
        const [width, height] = src!.split("/")[5]?.split("x");
        return <Image src={src!} alt={alt || ""} width={Number(width)} height={Number(height)} />;
      }
    }
  };

  return <div {...props}>{render(content, options)}</div>;
};
