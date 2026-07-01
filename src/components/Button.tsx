import React from "react";
import Link from "next/link";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "tertiary";
  href?: string;
};

export const Button: React.FC<ButtonProps> = ({ variant = "primary", href, className = "", children, ...props }) => {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-transform duration-200 active:scale-95";
  
  let variantStyles = "";
  if (variant === "primary") {
    variantStyles = "bg-dark-primary text-light-primary rounded-full px-6 py-2.5 text-sm shadow-btn-primary";
  } else if (variant === "secondary") {
    variantStyles = "bg-white text-dark-primary rounded-full px-6 py-2.5 text-sm shadow-btn-secondary border border-transparent";
  } else if (variant === "tertiary") {
    variantStyles = "bg-white text-dark-primary rounded-full px-6 py-2.5 text-sm shadow-btn-secondary shadow-btn-primary border border-transparent";
  }

  const combinedStyles = `${baseStyles} ${variantStyles} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedStyles}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedStyles} {...props}>
      {children}
    </button>
  );
};
