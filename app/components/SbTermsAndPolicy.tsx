import { RichText } from "./RichText";
import Section from "./TermsLayoutSection";

import { TermsAndPolicy } from "../../.storyblok/types/288756509572394/storyblok-components";
import { withVisualEditor } from "@/storyblok/withVisualEditor";

const SbTermsAndPolicy = withVisualEditor(({ blok, ...props }: { blok: TermsAndPolicy } & HTMLSectionProps) => {
  const { text } = blok;
  return (
    <Section {...props}>
      <div className='legal-content'>
        <RichText content={text} />
      </div>
    </Section>
  );
});

export default SbTermsAndPolicy;
