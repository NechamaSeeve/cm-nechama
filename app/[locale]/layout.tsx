import { NextIntlClientProvider } from "next-intl";
import { StoryblokService } from "../../services/storyblok.service";

import SbHeaderSection from "@/sections/Header/mapper";
import SbFooterSection from "@/sections/Footer/mapper";

import { getMessages } from "next-intl/server";

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const storyblokService = new StoryblokService();
  //eslint-disable-next-line @typescript-eslint/no-explicit-any
  const headerStory: any = await storyblokService.getStory("globals/header");
  const header = headerStory.story.content.body[0];

  //eslint-disable-next-line @typescript-eslint/no-explicit-any
  const footerStory: any = await storyblokService.getStory("globals/footer");
  const footer = footerStory.story.content.body[0];

  const { locale } = await params;
  const messages = await getMessages({ locale });

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      {
        SbHeaderSection({
          blok: header
        }) as React.ReactNode
      }
      {children}
      {
        SbFooterSection({
          blok: footer
        }) as React.ReactNode
      }
    </NextIntlClientProvider>
  );
}
