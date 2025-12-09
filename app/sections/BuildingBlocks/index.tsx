import Section from '../../components/Section';
import Card from '../../components/Card';
import Image, { ImageProps } from 'next/image';

export interface BuildingBlockCard {
  icon: ImageProps;
  title: string;
  description: string;
}
export interface BuildingBlocksSectionProps {
  titleDesktop: {
    first: string;
    middle: string;
    end: string;
  };
  titleMobile: {
    first: string;
    middle: string;
    end: string;
  };

  cards: BuildingBlockCard[];
}

const BuildingBlocksSection = ({
  titleDesktop,
  titleMobile,
  cards,
}: BuildingBlocksSectionProps) => {
  return (
    <Section>
      <Card variant="heading">
        <h1 className="hidden md:block  text-heading mx-auto">
          {titleDesktop.first} <span className="text-primary">{titleDesktop.middle}</span>{' '}
          {titleDesktop.end}
        </h1>

        <h1 className="block md:hidden text-heading mx-auto">
          {titleMobile.first} <span className="text-primary">{titleMobile.middle}</span>{' '}
          {titleMobile.end}
        </h1>
      </Card>

      <Card
        variant="section"
        className="grid grid-cols-1 md:grid-cols-2 h-auto gap-x-30 gap-y-20 md:px-[60px] md:py-20"
      >
        {cards.map((item, i) => (
          <div key={`item-${i}`} className="flex flex-row items-start gap-5">
            <div className="shrink-0">
              <Image
                src={item.icon.src}
                alt={item.icon.alt}
                width={item.icon.width}
                height={item.icon.height}
              />
            </div>

            <div className="flex flex-col gap-6">
              <h2 className="font-semi-bold text-primary">{item.title}</h2>

              <h2 className="text-description">{item.description}</h2>
            </div>
          </div>
        ))}
      </Card>
    </Section>
  );
};
export default BuildingBlocksSection;
