import React from "react";
import Link from "next/link";

export default function Button({
  children,
  className = "",
  variant = "primary",
  size = "md",
  href,
  ...props
}) {
  let base =
    "font-bold rounded transition-all transform duration-500 focus:outline-none inline-flex items-center justify-center";
  let variants = {
    primary: "bg-primary hover:bg-secondary text-white",
    outline:
      "border border-primary text-primary hover:bg-primary hover:text-white",
    ghost: "bg-transparent text-primary hover:bg-primary hover:text-white",
  };
  let sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-3 text-lg",
  };
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  return href ? (
    <Link href={href} className={classes} {...props}>{children}</Link>
  ) : (
    <button className={classes} {...props}>{children}</button>
  );
}
