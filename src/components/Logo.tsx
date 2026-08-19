import { FC } from "react";

interface LogoProps {
  className?: string;
}

export const Logo: FC<LogoProps> = ({ className = "h-14 w-auto" }) => {
  return (
    <div className="flex flex-col items-center justify-center select-none">
      <img src="/logo.png" alt="HUVI Optimisation" className={className} />
    </div>
  );
};

export default Logo;
