import CallToActionSection from ".";
import { CallToActionSectionProps } from "./index";
import { CallToAction } from "../../../.storyblok/types/288756509572394/storyblok-components";
import { BlokComponent } from "../../../types/sb-types";
import mapImage from "@/components/mapImage";
import { mapJoinWaitingListForm } from "@/components/mapForm";

const SbCallToActionSection = ({ blok, isMapper }: BlokComponent<CallToAction> & { isMapper?: boolean }) => {
  const { image, joinWaitingListForm, ...restOfProps } = blok;

  const mappedProps: CallToActionSectionProps = {
    ...restOfProps,

    image: mapImage(image),

    joinWaitingListForm: mapJoinWaitingListForm(joinWaitingListForm?.[0])
  };

  if (isMapper) return mappedProps;

  return <CallToActionSection {...mappedProps} />;
};

export default SbCallToActionSection;
