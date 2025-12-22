import { StoryblokStory } from "@storyblok/react/rsc";
import components from "../storyblok/components";
import { notFound } from "next/navigation";
import { StoryblokService } from "../../services/storyblok.service";

export default async function DynamicPage({ params }: { params: { slug?: string[] } }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug?.join("/") || "home";
  let story;

  try {
    const storyblokService = new StoryblokService();
    // @ts-expect-error TS2345
    // const { story: _story } = await storyblokService.getStory(slug);
    // story = _story;
    const { story: _story } = await storyblokService.getStory(slug, { version: "draft" });
    story = _story;
    console.log({ story });
  } catch (error) {
    console.error(`Error fetching page for slug: ${slug}`, error);
    return notFound();
  }

  return <StoryblokStory story={story} components={components} />;
}
