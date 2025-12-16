import { JoinWaitingListForm } from "../../.storyblok/types/288756509572394/storyblok-components";

interface CheckboxItem {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  label: any;
}
export function mapJoinWaitingListForm(blok?: JoinWaitingListForm) {
  if (!blok) {
    console.warn("mapJoinWaitingListForm: Received undefined blok");
    return undefined;
  }
  const items = (blok.checkbox as CheckboxItem[]) || [];

  return {
    title: blok?.title,
    placeholder: {
      email: blok?.placeholder
    },
    button: {
      text: blok?.button_text
    },
    checkboxes: {
      items: items.map(item => ({ label: item.label }))
    }
  };
}
