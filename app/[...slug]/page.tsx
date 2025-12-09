import { StoryblokStory } from '@storyblok/react/rsc';
import { storyblok } from '../storyblok/client';
import components from '../storyblok/components';

export default async function DynamicPage({ params }: { params: { slug?: string[] } }) {
  const slug = params.slug?.join('/') || 'home';

  const { data } = await storyblok().get(`cdn/stories/${slug}`, {
    version: 'draft',
  });
  console.log(data.story.content);
  return <StoryblokStory story={data.story} components={components} />;
}
