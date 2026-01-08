import { getRequestConfig } from "next-intl/server";
import { StoryblokService } from "../services/storyblok.service";
import { set } from "react-hook-form";
import supportedLocales from "./supportedLocales";

const locales = supportedLocales;
const defaultLocale = "en";

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;
  if (!locale || !locales.includes(locale)) {
    locale = defaultLocale;
  }
  //eslint-disable-next-line @typescript-eslint/no-explicit-any
  let messages: Record<string, any> = {};

  try {
    const storyblokService = new StoryblokService();
    const data = await storyblokService.getDataSource({
      slug: "signup-translations",
      dimension: locale
    });

    if (data.length > 0) {
      //eslint-disable-next-line @typescript-eslint/no-explicit-any
      data.forEach((item: any) => {
        set(messages, item.name, item.dimension_value ?? item.value);
      });
      return {
        locale,
        messages
      };
    }
  } catch (error) {
    console.log("Error fetching translations from Storyblok:", error);
  }
  try {
    messages = (await import(`../app/locales/${locale}.json`)).default;
  } catch (error) {
    console.error(`Error loading locale messages for ${locale}:`, error);
    messages = {};
  }

  return {
    locale,
    messages
  };
});
