import type { LinkItem, NavSection } from "../../.storyblok/types/288756509572394/storyblok-components";
import { mapLinkItem } from "./mapLinkItem";

export function mapNavSection(block: NavSection) {
  return {
    label: block.label,
    desktopLinks: ((block.desktopLinks || []) as LinkItem[]).map(mapLinkItem),
    mobileLinks: ((block.mobileLinks || []) as LinkItem[]).map(mapLinkItem),
    links: ((block.links || []) as LinkItem[]).map(mapLinkItem)
  };
}
