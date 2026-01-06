import { ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";
import { set } from "react-hook-form";
import { StoryblokService } from "../../services/storyblok.service";
export default async function LocaleLayout({ children, params }: { children: ReactNode; params: { locale: string } }) {
  const resolvedParams = await params;
  const locale = resolvedParams.locale;
  //eslint-disable-next-line @typescript-eslint/no-explicit-any
  let messages: Record<string, any> = {};
  try {
    const storyblokService = new StoryblokService();
    const data = await storyblokService.getDataSource({ slug: "signup-translations", dimension: locale });
    //eslint-disable-next-line @typescript-eslint/no-explicit-any
    data.forEach((item: any) => set(messages, item.name, item.dimension_value ?? item.value));
  } catch (error) {
    console.error("Error fetching translations from Storyblok:", error);
  }

  if (Object.keys(messages).length === 0) {
    messages = (await import("@/messages/en.json")).default;
  }

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      {children}
    </NextIntlClientProvider>
  );
}
