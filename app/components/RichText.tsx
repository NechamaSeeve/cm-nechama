/* eslint-disable @typescript-eslint/no-non-null-assertion */
// "use client";

import type { StoryblokRichtext } from "../../.storyblok/types/storyblok";
import { render, MARK_LINK, NODE_IMAGE, type RenderOptions } from "storyblok-rich-text-react-renderer";
import Image from "next/image";
import Link from "next/link";
import { ClassValue } from "clsx";

export interface RichTextProps {
  content: StoryblokRichtext;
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
      },
      bullet_list: children => <ul className='mb-4 list-disc pl-6'>{children}</ul>,
      ordered_list: children => <ol className='mb-4 list-decimal pl-6'>{children}</ol>,
      list_item: children => <li className='mb-2'>{children}</li>
    }
  };

  return <div {...props}>{render(content, options)}</div>;
};
