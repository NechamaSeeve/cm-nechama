import type { LinkItem } from "../../.storyblok/types/288756509572394/storyblok-components";

export function mapLinkItem(item: LinkItem) {
  return {
    name: item.text || "",
    href: item.href || ""
  };
}
