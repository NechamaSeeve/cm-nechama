import { StoryblokStory } from "@storyblok/react/rsc";
import components from "../../storyblok/components";
import { notFound } from "next/navigation";
import { StoryblokService } from "../../../services/storyblok.service";

export const revalidate = 86400; // Revalidate every 24 hours

export default async function DynamicPage({
  params,
  searchParams
}: {
  params: { slug?: string[] };
  searchParams?: { preview?: string };
}) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug?.join("/") || "home";
  if (slug.startsWith(".well-known")) {
    return notFound();
  }
  let story;
  const isPreview = searchParams?.preview === "true" || "_storyblok" in (searchParams || {});
  try {
    const storyblokService = new StoryblokService();

    const version = isPreview || process.env.NODE_ENV === "development" ? "draft" : "published";

    // @ts-expect-error TS2345
    const { story: _story } = await storyblokService.getStory(slug, { version });
    story = _story;

    console.log({ story });
  } catch (error) {
    console.error(`Error fetching page for slug: ${slug}`, error);
    return notFound();
  }

  return <StoryblokStory story={story} components={components} />;
}
