import { HomePageProps } from '../data/homePageData';
import { sections, Section } from '../data/homePageSections';

const HomePage = ({ ...props }: HomePageProps) => {
  return (
    <main className="bg-tertiary  overflow-x-hidden">
      {sections(props).map((section, index) => (
        <Section key={`section-${index}`} section={section} />
      ))}
    </main>
  );
};

export default HomePage;
