import { StoryblokMultilink } from "../../.storyblok/types/storyblok";

const mapNavLinkHeader = (link: { name: string; href: StoryblokMultilink }) => {
  return {
    name: link.name,
    href: link.href?.url
  };
};

export default mapNavLinkHeader;
