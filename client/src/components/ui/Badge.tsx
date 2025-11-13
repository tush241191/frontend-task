import React from "react";
import { cn } from "@/lib/utils/cn";

interface BadgeProps {
  text: string;
  bgColor?: string;
  textColor?: string;
  icon?: React.ReactNode;
  className?: string;
}

const Badge = ({
  text,
  bgColor = "bg-gray-500",
  textColor = "text-white",
  icon,
  className = "",
}: BadgeProps) => {
  return (
    <span
      className={cn(
        "inline-flex items-start gap-0.5 rounded-lg px-2 py-1 text-[10px] font-semibold shadow-lg backdrop-blur-sm sm:items-center sm:gap-1 sm:px-3 sm:py-1.5 sm:text-xs",
        bgColor,
        textColor,
        className
      )}
    >
      {icon && <span className={cn(textColor)}>{icon}</span>}
      <span>{text}</span>
    </span>
  );
};

export default Badge;
