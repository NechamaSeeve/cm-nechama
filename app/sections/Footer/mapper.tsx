import FooterSection from './Footer';
import { FooterSectionProps } from './Footer';
export interface SbFooterSectionProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  blok: any;
  component: 'footer_section';
  isMapper?: boolean;
}

const SbFooterSection = ({ blok, isMapper }: SbFooterSectionProps) => {
  const { ...props } = blok;

  const mappedProps: FooterSectionProps = {
    ...props,
  };
  if (isMapper) return mappedProps;

  return <FooterSection {...mappedProps} />;
};

export default SbFooterSection;
