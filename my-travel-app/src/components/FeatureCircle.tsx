import type { FC } from "react";
import type { LucideIcon } from "lucide-react";

interface FeatureCircleProps {
  icon: LucideIcon;
  title: string;
  description: string;
  bgColor: string;
  delay?: string;
}

const FeatureCircle: FC<FeatureCircleProps> = ({
  icon: Icon,
  title,
  description,
  bgColor,
  delay = "0s",
}) => (
  <div
    className="feature-circle floating-animation max-w-36"
    style={{ animationDelay: delay }}
  >
    <div className={`feature-icon-small ${bgColor}`}>
      <Icon className="w-5 h-5" />
    </div>
    <h3 className="font-semibold text-xs mb-1 text-center">{title}</h3>
    <p className="text-xs text-gray-600 leading-tight text-center">
      {description}
    </p>
  </div>
);

export default FeatureCircle;
