import { BoostPerformanceCard } from "../index";
import Image from "next/image";

const BoostPerformanceCardItem = ({ image, title, description, isIconShown }: BoostPerformanceCard) => (
  <div className='flex flex-1 flex-col gap-5'>
    {isIconShown && image && <Image src={image.src} alt={image.alt} width={image.width} height={image.height} />}

    <h2 className='text-title'>{title}</h2>
    <p className='text-description'>{description}</p>
  </div>
);

export default BoostPerformanceCardItem;
