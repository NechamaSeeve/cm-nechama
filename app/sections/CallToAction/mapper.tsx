import CallToActionSection from '.';
import { CallToActionSectionProps } from './index';
export interface SbCallToActionSectionProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  blok: any;
  component: 'call_to_action_section';
  isMapper?: boolean;
}

const SbCallToActionSection = ({ blok, isMapper }: SbCallToActionSectionProps) => {
  const { ...props } = blok;

  const mappedProps: CallToActionSectionProps = {
    ...props,
  };
  if (isMapper) return mappedProps;

  return <CallToActionSection {...mappedProps} />;
};

export default SbCallToActionSection;
