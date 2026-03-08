"use client";

import { TextareaHTMLAttributes } from "react";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export function Textarea({ className = "", ...props }: TextareaProps) {
  const base =
    "w-full px-4 py-2.5 bg-[#08080f] border border-[#1e1e2e] rounded-xl text-white placeholder-slate-600 text-sm focus:outline-none focus:border-violet-500 transition-colors";

  return (
    <textarea
      className={`${base} resize-none ${className}`.trim()}
      {...props}
    />
  );
}
