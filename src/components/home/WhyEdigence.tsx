import React from "react";
import { Smartphone, Zap, Lock } from "lucide-react";

const PILLARS = [
  {
    icon: Smartphone,
    title: "Built for Kenyan payments and tax",
    description:
      "Integrated with M-Pesa Daraja 2.0, KRA eTIMS devices, SMS gateways and local payment rails.",
  },
  {
    icon: Zap,
    title: "Fast on any connection",
    description:
      "Optimised for mobile 3G and 4G, with edge caching on Vercel and cloud nodes.",
  },
  {
    icon: Lock,
    title: "Secure by default",
    description:
      "Designed around the Kenya Data Protection Act, with SSL encryption and role-based access controls.",
  },
];

export const WhyEdigence: React.FC = () => {
  return (
    <section className="relative isolate overflow-hidden border-t border-white/8 bg-[#070707] py-20 sm:py-24 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 50% 45% at 90% 100%, rgba(255,255,255,0.05), transparent 70%)",
        }}
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <h2 className="max-w-md text-3xl font-light leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl">
              Why businesses choose Edigence
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-neutral-400 sm:text-[15px]">
              Global engineering standards, built around how East African
              businesses actually sell, get paid and report.
            </p>

          </div>
        </div>

        {/* 3 pillars on a 2-col grid: the last one spans the full row so no empty cell shows */}
        <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-white/8 bg-white/8 sm:grid-cols-2 lg:col-span-7">
          {PILLARS.map(({ icon: Icon, title, description }, i) => (
            <li
              key={title}
              className={`bg-[#070707] p-7 transition-colors duration-300 hover:bg-[#0c0c0d] sm:p-8 lg:p-9 ${
                i === PILLARS.length - 1 && PILLARS.length % 2 === 1
                  ? "sm:col-span-2"
                  : ""
              }`}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-neutral-300">
                <Icon className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <h3 className="mt-7 text-lg font-light tracking-tight text-white">
                {title}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-400">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
