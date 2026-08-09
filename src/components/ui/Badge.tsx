import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "cyan" | "emerald" | "violet" | "slate" | "outline";
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = "cyan", className }) => {
  const base = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono font-medium tracking-wide";

  const variants = {
    cyan: "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-sm shadow-cyan-500/5",
    emerald: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-sm shadow-emerald-500/5",
    violet: "bg-violet-500/10 text-violet-400 border border-violet-500/20",
    slate: "bg-slate-800/80 text-slate-300 border border-slate-700/60",
    outline: "bg-transparent text-slate-400 border border-slate-800"
  };

  return <span className={cn(base, variants[variant], className)}>{children}</span>;
};
