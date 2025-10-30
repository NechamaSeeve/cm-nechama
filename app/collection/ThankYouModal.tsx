import ThankYouCheck from 'icons/ThankYouCheck.svg';
const ThankYouModal = () => {
  return (
    <div className="flex flex-col gap-4 p-5 rounded-2xl bg-secondary justify-center items-center backdrop-blur-sm shadow-md w-full max-w-126 h-53.25">
      <h2 className="text-2xl font-medium font-barlow text-center leading-[140%] text-white tracking-[0px]">
        <span className="text-primary">Thank You</span> for joining!
      </h2>

      <div className="flex items-center justify-center h-[116px] ">
        <ThankYouCheck className=" justify-center" />
      </div>
    </div>
  );
};

export default ThankYouModal;
