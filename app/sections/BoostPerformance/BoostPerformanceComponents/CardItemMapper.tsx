import mapImage from "@/components/mapImage";
import { BoostPerformanceCard } from "..";
import { BoostPerformanceCardItem as SbBoostPerformanceCardItemType } from "../../../../.storyblok/types/288756509572394/storyblok-components";
import BoostPerformanceCardItem from "./CardItem";

export interface SbBoostPerformanceCardItemProps {
  blok: SbBoostPerformanceCardItemType;
  isMapper?: boolean;
}

const SbBoostPerformanceCardItem = ({ blok, isMapper }: SbBoostPerformanceCardItemProps) => {
  const { title, description, image } = blok;
  const mappedProps: BoostPerformanceCard = {
    title: title,
    description: description,
    image: mapImage(image)
  };
  if (isMapper) return mappedProps;

  return <BoostPerformanceCardItem {...mappedProps} />;
};

export default SbBoostPerformanceCardItem;
