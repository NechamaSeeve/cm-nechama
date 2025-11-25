import HeaderSection from './Header';
import { HeaderSectionProps } from './Header';
export interface SbHeaderSectionProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  blok: any;
  component: 'header_section';
  isMapper?: boolean;
}

const SbHeaderSection = ({ blok, isMapper }: SbHeaderSectionProps) => {
  const { ...props } = blok;

  const mappedProps: HeaderSectionProps = {
    ...props,
  };
  if (isMapper) return mappedProps;

  return <HeaderSection {...mappedProps} />;
};

export default SbHeaderSection;
