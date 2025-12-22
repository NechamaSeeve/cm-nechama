import components from "@/storyblok/components";
import { apiPlugin, ISbStoriesParams, ISbStoryData, StoryblokClient, storyblokInit } from "@storyblok/react/rsc";
import { ISbLink } from "storyblok-js-client";
import { ISbDataSourceEntry } from "../types/sb-types";

const VERCEL_ENV = process.env.VERCEL_ENV;

export const getStoryblokApi = storyblokInit({
  accessToken: process.env.NEXT_PUBLIC_STORY_BLOK_PREVIEW_TOKEN,
  use: [apiPlugin],
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  components: components as any
});

export const storyblokRelations = ["productCard.product"];

export class StoryblokService {
  private api: StoryblokClient;
  private version: "published" | "draft";

  constructor() {
    this.api = getStoryblokApi();
    this.version = (process.env.NEXT_PUBLIC_STORYBLOK_VERSION as "published" | "draft") || "draft";
  }

  public getStory = async <T = unknown>(
    slug: string | string[],
    sbContentParams?: ISbStoriesParams
  ): Promise<ISbStoryData<T>> => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const story = (global as any)?.storyblokCache?.get(slug);

    if (story) return JSON.parse(story);

    const result = await this.api.get(
      `cdn/stories/${slug}`,
      {
        version: this.version,
        resolve_relations: storyblokRelations.join(","),
        ...sbContentParams
      },
      {
        ...(!VERCEL_ENV && this.version === "draft" && { cache: "no-cache" })
      }
    );
    return result.data as ISbStoryData<T>;
  };

  public getDataSource = async (
    sbContentParams: ISbStoriesParams
  ): Promise<(ISbDataSourceEntry & { dimension_value: string | null })[]> => {
    const result = await this.api.get(
      `cdn/datasource_entries`,
      {
        per_page: 1000,
        ...sbContentParams
      },
      {
        ...(!VERCEL_ENV && this.version === "draft" && { cache: "no-cache" })
      }
    );

    return result.data.datasource_entries;
  };

  public getLinks = async (): Promise<{
    [key: string]: ISbLink;
  }> => {
    const result = await this.api.get(
      `cdn/links`,
      {
        version: this.version
      },
      {
        ...(!VERCEL_ENV && this.version === "draft" && { cache: "no-cache" })
      }
    );

    return result.data?.links || {};
  };
}
