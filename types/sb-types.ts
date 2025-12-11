import { ISbResult, ISbStory, ISbStoryData } from "@storyblok/react";


export interface ICustomSbResult<T> extends Omit<ISbResult, "data">, Omit<ISbStory, "headers" | "data"> {
  data: Omit<ISbStory["data"], "story"> & {
    story: Omit<ISbStory["data"]["story"], "content"> & {
      content: ISbStory["data"]["story"]["content"] & T;
    };
  };
}


export interface ISbDataSourceEntry {
  name: string;
  value: string;
}


export interface BlokComponent<T> {
  blok: T & { _editable?: string };
  stories?: ISbStoryData[];
}


