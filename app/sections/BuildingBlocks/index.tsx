import Section from "../../components/Section";
import Card from "../../components/Card";
import Image, { ImageProps } from "next/image";
import { RichText } from "@/components/RichText";

export interface BuildingBlockCard {
  icon: ImageProps;
  title: string;
  description: string;
}
export interface BuildingBlocksSectionProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  titleDesktop: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  titleMobile: any;

  cards: BuildingBlockCard[];
}

const BuildingBlocksSection = ({ titleDesktop, titleMobile, cards }: BuildingBlocksSectionProps) => {
  return (
    <Section>
      <Card variant='heading'>
        <h1 className='text-heading mx-auto hidden md:block'>
          <RichText content={titleDesktop} />
        </h1>

        <h1 className='text-heading mx-auto block md:hidden'>
          <RichText content={titleMobile} />
        </h1>
      </Card>

      <Card
        variant='section'
        className='grid h-auto grid-cols-1 gap-x-30 gap-y-20 md:grid-cols-2 md:px-[60px] md:py-20'
      >
        {cards.map((item, i) => (
          <div key={`item-${i}`} className='flex flex-row items-start gap-5'>
            <div className='shrink-0'>
              <Image src={item.icon.src} alt={item.icon.alt} width={item.icon.width} height={item.icon.height} />
            </div>

            <div className='flex flex-col gap-6'>
              <h2 className='font-semi-bold text-primary'>{item.title}</h2>

              <h2 className='text-description'>{item.description}</h2>
            </div>
          </div>
        ))}
      </Card>
    </Section>
  );
};
export default BuildingBlocksSection;
