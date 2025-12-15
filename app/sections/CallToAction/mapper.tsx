import CallToActionSection from ".";
import { CallToActionSectionProps } from "./index";
import { CallToAction } from "../../../.storyblok/types/288756509572394/storyblok-components";
import { mapThankYouModal } from "@/components/mapModel";
import { BlokComponent } from "../../../types/sb-types";
import mapImage from "@/components/mapImage";
import { mapJoinWaitingListForm } from "@/components/mapForm";

const SbCallToActionSection = ({ blok, isMapper }: BlokComponent<CallToAction> & { isMapper?: boolean }) => {
  const { title_first, title_second, title_third, image, joinWaitingListForm, thankYouModel, ...restOfProps } = blok;

  const mappedProps: CallToActionSectionProps = {
    ...restOfProps,
    title: {
      first: title_first,
      second: title_second,
      third: title_third
    },
    image: mapImage(image),

    joinWaitingListForm: mapJoinWaitingListForm(joinWaitingListForm?.[0]),

    thankYouModal: mapThankYouModal(thankYouModel?.[0])
  };

  if (isMapper) return mappedProps;

  return <CallToActionSection {...mappedProps} />;
};

export default SbCallToActionSection;
