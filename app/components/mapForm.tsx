import { JoinWaitingListForm } from "../../.storyblok/types/288756509572394/storyblok-components";
import { mapThankYouModal } from "./mapModal";
import type { StoryblokRichtext } from "storyblok-rich-text-react-renderer";

interface CheckboxItem {
  label: StoryblokRichtext;
}
export function mapJoinWaitingListForm(blok: JoinWaitingListForm) {
  const items = blok.checkbox as CheckboxItem[];

  return {
    title: blok.title,
    placeholder: {
      email: blok.placeholder
    },
    button: {
      text: blok.button_text
    },
    checkboxes: {
      items: items.map(item => ({ label: item.label }))
    },
    successMessage: mapThankYouModal(blok.successMessage[0])
  };
}
