import { mapImage } from "@/components/mapImage";
import { HeroSectionProps } from ".";
import HeroSection from ".";
import type { Hero } from "../../../.storyblok/types/288756509572394/storyblok-components";
import { BlokComponent } from "../../../types/sb-types";

// TODO: REMOVE: This is not needed now that we have type generation
// export interface SbHeroSectionProps {
//   blok: Hero;
//   component: "hero_section";
// }
// INFO: I have added Block component it should help with the mappers

const SbHeroSection = ({ blok, isMapper }: BlokComponent<Hero> & { isMapper?: boolean }) => {
  const {
    joinWaitingListForm,
    isFormShown,
    image,
    description,
    heading_primaryText,
    heading_secondaryText,
    thankYouModal: _thankYouModal,
    ...restOfProps
  } = blok;
  // Here it's not a bad thing to assume that there is only one form blok inside the array, but make sure to restrict it in Storyblok to max 1
  const formBlok = joinWaitingListForm?.[0];
  const thankYouModal = _thankYouModal?.[0];
  // TODO:FIXME: Right now most of your props comes as some value or undefined this is because you have not made the field required in Storyblok,
  // make sure to make all the fields which should be required as required in SB and then update the types accordingly, then you wont need to to do all the || "" checks

  const mappedProps: HeroSectionProps = {
    ...restOfProps,
    heading: {
      primaryText: heading_primaryText || "",
      secondaryText: heading_secondaryText || ""
    },
    description: description || "",
    image: mapImage(image), // Do not forget to use your mappers
    //TODO:FIXME: When this is set to false the form goes to its success case I do not think that this is a property that should come from SB
    isFormShown: isFormShown ?? true,
    // TODO: FIXME: The waiting list form also needs a mapper in app\collection\forms then all you need to do is to use it like the image joinWaitingListForm: mapJoinWaitingListForm(formBlok)
    joinWaitingListForm: {
      title: {
        first: String(formBlok?.title_first) || "",
        second: String(formBlok?.title_second) || ""
      },
      placeholder: {
        email: formBlok?.placeholder || ""
      },
      button: {
        text: formBlok?.button_text || ""
      },
      checkboxes: {
        labels: {
          firstLabel: formBlok?.first_label || "",
          secondLabel: formBlok?.second_label || "",
          thirdLabel: formBlok?.third_label || "",
          fourthLabel: formBlok?.fourth_label || "",
          fifthLabel: formBlok?.fifth_label || ""
        }
      }
    },
    // Same with the modal as with the form you need a mapper for it
    thankYouModal: {
      heading: {
        text: thankYouModal.heading_text || "Thank you",
        textSecondary: thankYouModal.heading_textSecondary || "for joining "
      }
    }
  };
  console.log("Mapped joinWaitingListForm:", mappedProps.joinWaitingListForm);

  if (isMapper) return mappedProps;

  return <HeroSection {...mappedProps} />;
};

export default SbHeroSection;
