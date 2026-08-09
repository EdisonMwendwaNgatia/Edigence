"use client";

import React from "react";
import { ServiceItem } from "@/data/services";
import { Badge } from "./Badge";
import { Globe, Layout, Smartphone, ShoppingCart, Cpu, Server, Check, ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const iconMap: Record<string, React.ElementType> = {
  Globe,
  Layout,
  Smartphone,
  ShoppingCart,
  Cpu,
  Server
};

interface ServiceCardProps {
  service: ServiceItem;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const Icon = iconMap[service.iconName] || Globe;

  return (
    <motion.div
      /* Disable whileHover lift on touch devices to avoid sticky hover state */
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group relative bg-slate-900/50 border border-slate-800/80 hover:border-cyan-500/40 rounded-2xl p-5 sm:p-6 lg:p-8 flex flex-col justify-between backdrop-blur-sm shadow-xl hover:shadow-cyan-500/10 transition-all duration-300"
    >
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-28 h-28 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/15 transition-all duration-500 pointer-events-none" />

      <div>
        {/* Icon + Badge row */}
        <div className="flex items-center justify-between mb-5">
          {/* 56px icon container → comfortably above 44px tap-target threshold */}
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-slate-800/80 border border-slate-700/60 group-hover:border-cyan-500/50 flex items-center justify-center text-cyan-400 group-hover:text-cyan-300 group-hover:scale-105 transition-all shadow-inner shrink-0">
            <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
          </div>
          <Badge variant="cyan" className="ml-2">{service.techStack[0]}</Badge>
        </div>

        {/* Title & Description */}
        <h3 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
          {service.title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-5">
          {service.shortDescription}
        </p>

        {/* Deliverables */}
        <div className="space-y-2.5 pt-4 border-t border-slate-800/60">
          <span className="text-xs uppercase font-mono text-slate-500 tracking-wider block">Key Deliverables</span>
          {service.deliverables.slice(0, 3).map((item, idx) => (
            <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
              <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer — 44px min-height link */}
      <div className="pt-4 border-t border-slate-800/40 mt-5 flex items-center justify-between">
        <div className="flex flex-wrap gap-1">
          {service.techStack.slice(1, 3).map((tech, idx) => (
            <Badge key={idx} variant="slate" className="text-[10px]">
              {tech}
            </Badge>
          ))}
        </div>
        <Link
          href={`/contact?service=${service.slug}`}
          className="min-h-[44px] flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300 pl-2 group/link"
        >
          Build This <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
};
