import { JoinWaitingListForm } from "../../.storyblok/types/288756509572394/storyblok-components";

export function mapJoinWaitingListForm(blok?: JoinWaitingListForm) {
  if (!blok) return undefined;
  return {
    title: {
      first: blok?.title_first,
      second: blok?.title_second
    },
    placeholder: {
      email: blok?.placeholder
    },
    button: {
      text: blok?.button_text
    },
    checkboxes: {
      labels: {
        firstLabel: blok?.first_label,
        secondLabel: blok?.second_label,
        thirdLabel: blok?.third_label,
        fourthLabel: blok?.fourth_label,
        fifthLabel: blok?.fifth_label
      }
    }
  };
}
