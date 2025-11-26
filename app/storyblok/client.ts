import StoryblokClient from 'storyblok-js-client';

const storyblok = new StoryblokClient({
  accessToken: 'RbW5s6NJEbqZQO5EeeI8Hwtt',

  cache: { clear: 'auto', type: 'memory' },
});

export { storyblok };
