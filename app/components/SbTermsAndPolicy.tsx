import { RichText } from "./RichText";
import Section from "./TermsLayoutSection";
import { TermsAndPolicy } from "../../.storyblok/types/288756509572394/storyblok-components";

const SbTermsAndPolicy = ({ blok }: { blok: TermsAndPolicy }) => {
  const { text } = blok;

  return (
    <Section>
      <div className='legal-content'>
        <RichText content={text} />
      </div>
    </Section>
  );
};

export default SbTermsAndPolicy;
