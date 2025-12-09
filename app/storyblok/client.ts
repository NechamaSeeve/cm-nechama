import { storyblokInit, apiPlugin } from '@storyblok/react/rsc';
import components from './components';

const getStoryblokApi = storyblokInit({
  accessToken: process.env.NEXT_PUBLIC_STORY_BLOK_PREVIEW_TOKEN || '',
  use: [apiPlugin],
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  components: components as any,
});

export { getStoryblokApi as storyblok };
