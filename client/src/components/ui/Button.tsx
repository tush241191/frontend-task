"use client";

import Link from "next/link";
import clsx from "clsx";

interface ButtonProps {
  href?: string;
  label?: string;
  children?: React.ReactNode;
  prefixIcon?: React.ReactNode;
  suffixIcon?: React.ReactNode;
  variant?:
    | "primary"
    | "secondary"
    | "outline"
    | "link"
    | "unstyled"
    | "gradient";
  className?: string;
  onClick?: () => void;
}

const Button = ({
  href,
  label,
  children,
  prefixIcon,
  suffixIcon,
  variant = "primary",
  className = "",
  onClick,
}: ButtonProps) => {
  const baseStyles =
    variant === "link" || variant === "unstyled" || variant === "gradient"
      ? ""
      : "rounded-full px-4 py-2.5 text-sm font-semibold shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

  const variantStyles = {
    primary:
      "bg-indigo-600 text-white hover:bg-indigo-500 focus-visible:outline-indigo-600 dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:focus-visible:outline-indigo-500",
    secondary:
      "bg-gray-600 text-white hover:bg-gray-500 focus-visible:outline-gray-600",
    outline:
      "border border-gray-300 bg-transparent text-gray-900 hover:bg-gray-50 focus-visible:outline-gray-600 dark:border-gray-600 dark:text-white dark:hover:bg-gray-800",
    link: "text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300",
    unstyled: "",
    gradient: "font-semibold shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
  };

  const combinedClassName = clsx(baseStyles, variantStyles[variant], className);

  const content = (
    <div className="flex items-center justify-center gap-2">
      {prefixIcon && <span className="inline-flex">{prefixIcon}</span>}
      {label || children}
      {suffixIcon && <span className="inline-flex">{suffixIcon}</span>}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className={combinedClassName}>
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={combinedClassName}>
      {content}
    </button>
  );
};

export default Button;
