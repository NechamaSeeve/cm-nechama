import { StoryblokStory } from "@storyblok/react/rsc";
import components from "../storyblok/components";
import { notFound } from "next/navigation";
import { StoryblokService } from "../../services/storyblok.service";

export const revalidate = 300;

export default async function DynamicPage({
  params,
  searchParams
}: {
  params: { slug?: string[] };
  searchParams?: { preview?: string };
}) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug?.join("/") || "home";
  let story;

  try {
    const storyblokService = new StoryblokService();
    const isPreview = searchParams?.preview === "true";

    // @ts-expect-error TS2345
    const { story: _story } = await storyblokService.getStory(slug, { version: isPreview ? "draft" : "published" });
    story = _story;
    // const { story: _story } = await storyblokService.getStory(slug, { version: "draft" });
    // story = _story;

    console.log({ story });
  } catch (error) {
    console.error(`Error fetching page for slug: ${slug}`, error);
    return notFound();
  }

  return <StoryblokStory story={story} components={components} />;
}
