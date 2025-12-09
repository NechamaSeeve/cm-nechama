import { StoryblokServerComponent } from '@storyblok/react/rsc';
import components from '../storyblok/components';
import type { Page as StoryblokPage } from '../../.storyblok/types/288756509572394/storyblok-components';

const Page = ({ blok }: { blok: StoryblokPage }) => {
  return (
    <main className="bg-tertiary overflow-x-hidden">
      {blok.body?.map((section) => (
        <StoryblokServerComponent blok={section} key={section._uid} components={components} />
      ))}
    </main>
  );
};

export default Page;
