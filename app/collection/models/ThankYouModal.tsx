import ThankYouCheck from 'icons/ThankYouCheck.svg';

export interface ThankYouModalProps {
  heading: {
    text: string;
    textSecondary: string;
  };
}
const ThankYouModal = (props: ThankYouModalProps) => {
  const { heading } = props;
  return (
    <div className="flex flex-col gap-4 p-5 rounded-2xl bg-secondary justify-center items-center backdrop-blur-sm shadow-md w-full max-w-126 h-53.25">
      <h2 className="text-heading">
        <span className="text-primary">{heading.text}</span> {heading.textSecondary}
      </h2>

      <div className="flex items-center justify-center h-[116px] ">
        <ThankYouCheck className=" justify-center" />
      </div>
    </div>
  );
};

export default ThankYouModal;
