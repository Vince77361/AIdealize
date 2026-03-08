"use client";

import { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  fullWidth?: boolean;
};

export function Button({
  variant = "primary",
  fullWidth,
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl text-sm font-medium focus:outline-none transition-opacity disabled:opacity-60 disabled:cursor-not-allowed";
  const size = "py-2.5 px-4";

  let variantClasses = "";
  switch (variant) {
    case "secondary":
      variantClasses =
        "border border-[#1e1e2e] text-slate-300 hover:border-violet-500/50 hover:text-white";
      break;
    case "ghost":
      variantClasses = "text-slate-500 hover:text-slate-300";
      break;
    default:
      variantClasses =
        "bg-gradient-to-r from-violet-600 to-purple-600 text-white hover:opacity-90";
  }

  const width = fullWidth ? "w-full" : "";

  return (
    <button
      className={`${base} ${size} ${variantClasses} ${width} ${className}`.trim()}
      {...props}
    />
  );
}
