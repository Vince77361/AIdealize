"use client";

import { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className = "", ...props }: InputProps) {
  const base =
    "w-full px-4 py-2.5 bg-[#08080f] border border-[#1e1e2e] rounded-xl text-white placeholder-slate-600 text-sm focus:outline-none focus:border-violet-500 transition-colors";

  return <input className={`${base} ${className}`.trim()} {...props} />;
}
