import Image, { ImageProps } from "next/image";
import { RichText } from "@/components/RichText";
import type { StoryblokRichtext } from "../../../.storyblok/types/storyblok";

export interface ThankYouModalProps {
  heading: StoryblokRichtext;
  image: ImageProps;
}
const ThankYouModal = ({ image, heading, ...props }: ThankYouModalProps & HTMLDivProps) => {
  return (
    <div
      {...props}
      className='bg-secondary flex h-53.25 w-full max-w-126 flex-col items-center justify-center gap-4 rounded-2xl p-5 shadow-md backdrop-blur-sm'
    >
      <h2 className='text-heading'>
        <RichText content={heading} />
      </h2>

      <div className='flex h-[116px] items-center justify-center'>
        {image && <Image src={image.src} alt={image.alt} width={image.width} height={image.height} />}
      </div>
    </div>
  );
};

export default ThankYouModal;
