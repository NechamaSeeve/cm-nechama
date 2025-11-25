import { BoostPerformanceCard } from '../index';

const BoostPerformanceCardItem = ({
  icon,
  title,
  description,
  isIconShown,
}: BoostPerformanceCard) => (
  <div className="flex flex-col gap-5 flex-1">
    {isIconShown && icon}
    <h2 className="text-title">{title}</h2>
    <p className="text-description">{description}</p>
  </div>
);

export default BoostPerformanceCardItem;
