import React from "react";
import Image from "next/image";
import type { IconType } from "react-icons";
import {
  SiNextdotjs,
  SiReact,
  SiVuedotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiFramer,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiDjango,
  SiFastapi,
  SiLaravel,
  SiFlutter,
  SiFirebase,
  SiSupabase,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiRedis,
  SiPrisma,
  SiGraphql,
  SiDocker,
  SiVercel,
  SiGithub,
  SiFigma,
  SiStripe,
  SiWhatsapp,
  SiOpencv,
  SiTensorflow,
  SiPytorch,
  SiExpo,
  SiKotlin,
  SiJetpackcompose,
  SiAndroid,
  SiSqlite,
} from "react-icons/si";
import { Parallax } from "@/components/ui/Parallax";

/**
 * Real brand logos for the "Built with" grid.
 *
 * Each project tag (e.g. "Next.js 14+ (App Router)") is lowercased and stripped of
 * punctuation, then matched against `keys`. Order matters: put the specific entry
 * ("reactnative") before the general one ("react").
 *
 * Logos are drawn in neutral grey and take their brand colour on hover.
 * Tags with no match fall back to a lettered tile, so nothing breaks.
 */
interface TechEntry {
  keys: string[];
  label: string;
  color: string;
  icon?: IconType;
  /** Path under /public for logos react-icons doesn't have (e.g. M-Pesa) */
  src?: string;
}

const TECH: TechEntry[] = [
  // Logos you add yourself: drop the SVG in /public/tech and uncomment.
  // { keys: ["mpesa", "daraja"], label: "M-Pesa", color: "#4CAF50", src: "/tech/mpesa.svg" },
  // { keys: ["etims", "kra"], label: "KRA eTIMS", color: "#ffffff", src: "/tech/etims.svg" },

  { keys: ["reactnative"], label: "React Native", color: "#61DAFB", icon: SiReact },
  { keys: ["nextjs"], label: "Next.js", color: "#ffffff", icon: SiNextdotjs },
  { keys: ["react"], label: "React", color: "#61DAFB", icon: SiReact },
  { keys: ["vuejs", "vue3", "vue"], label: "Vue.js", color: "#4FC08D", icon: SiVuedotjs },
  { keys: ["typescript", "ts"], label: "TypeScript", color: "#3178C6", icon: SiTypescript },
  { keys: ["javascript", "js"], label: "JavaScript", color: "#F7DF1E", icon: SiJavascript },
  { keys: ["tailwind"], label: "Tailwind CSS", color: "#06B6D4", icon: SiTailwindcss },
  { keys: ["framer"], label: "Framer Motion", color: "#ffffff", icon: SiFramer },
  { keys: ["nodejs", "node"], label: "Node.js", color: "#5FA04E", icon: SiNodedotjs },
  { keys: ["express"], label: "Express", color: "#ffffff", icon: SiExpress },
  { keys: ["python"], label: "Python", color: "#4B8BBE", icon: SiPython },
  { keys: ["django"], label: "Django", color: "#44B78B", icon: SiDjango },
  { keys: ["fastapi"], label: "FastAPI", color: "#009688", icon: SiFastapi },
  { keys: ["laravel"], label: "Laravel", color: "#FF2D20", icon: SiLaravel },
  { keys: ["flutter"], label: "Flutter", color: "#54C5F8", icon: SiFlutter },
  { keys: ["expo"], label: "Expo", color: "#ffffff", icon: SiExpo },
  { keys: ["kotlin"], label: "Kotlin", color: "#7F52FF", icon: SiKotlin },
  { keys: ["jetpackcompose", "compose"], label: "Jetpack Compose", color: "#4285F4", icon: SiJetpackcompose },
  { keys: ["camerax", "camera"], label: "CameraX", color: "#34A853", icon: SiAndroid },
  { keys: ["roomdb", "room"], label: "Room DB", color: "#4479A1", icon: SiSqlite },
  { keys: ["firebase"], label: "Firebase", color: "#FFCA28", icon: SiFirebase },
  { keys: ["supabase"], label: "Supabase", color: "#3FCF8E", icon: SiSupabase },
  { keys: ["postgres"], label: "PostgreSQL", color: "#6A9BD8", icon: SiPostgresql },
  { keys: ["mysql"], label: "MySQL", color: "#4479A1", icon: SiMysql },
  { keys: ["mongo"], label: "MongoDB", color: "#47A248", icon: SiMongodb },
  { keys: ["redis"], label: "Redis", color: "#DC382D", icon: SiRedis },
  { keys: ["prisma"], label: "Prisma", color: "#ffffff", icon: SiPrisma },
  { keys: ["graphql"], label: "GraphQL", color: "#E10098", icon: SiGraphql },
  { keys: ["docker"], label: "Docker", color: "#2496ED", icon: SiDocker },
  { keys: ["vercel"], label: "Vercel", color: "#ffffff", icon: SiVercel },
  { keys: ["github"], label: "GitHub", color: "#ffffff", icon: SiGithub },
  { keys: ["figma"], label: "Figma", color: "#F24E1E", icon: SiFigma },
  { keys: ["twilio"], label: "Twilio", color: "#F22F46" },
  { keys: ["stripe"], label: "Stripe", color: "#635BFF", icon: SiStripe },
  { keys: ["whatsapp"], label: "WhatsApp", color: "#25D366", icon: SiWhatsapp },
  { keys: ["opencv"], label: "OpenCV", color: "#5C3EE8", icon: SiOpencv },
  { keys: ["tensorflow"], label: "TensorFlow", color: "#FF6F00", icon: SiTensorflow },
  { keys: ["pytorch"], label: "PyTorch", color: "#EE4C2C", icon: SiPytorch },
];

function resolve(tag: string): TechEntry | null {
  const norm = tag.toLowerCase().replace(/[^a-z0-9]/g, "");
  for (const entry of TECH) {
    for (const key of entry.keys) {
      // Very short keys ("ts", "js", "vue") must match the whole tag
      if (key.length <= 3 ? norm === key : norm.includes(key)) return entry;
    }
  }
  return null;
}

export const TechStack: React.FC<{ tags: string[] }> = ({ tags }) => {
  return (
    // div + role="list" so each item can sit inside a client <Parallax> wrapper
    <div
      role="list"
      className="mx-auto flex max-w-5xl flex-wrap justify-center gap-x-6 gap-y-5 sm:gap-x-8"
    >
      {tags.map((tag, i) => {
        const entry = resolve(tag);
        const Icon = entry?.icon;

        return (
          // Three speeds, so the row ripples instead of moving as one block
          <Parallax key={tag} distance={[8, 16, 24][i % 3]}>
            <div
              role="listitem"
              style={entry ? ({ "--brand": entry.color } as React.CSSProperties) : undefined}
              className="group flex min-w-20 flex-col items-center justify-center gap-3 px-2 py-4 text-center"
            >
              {Icon ? (
                <Icon aria-hidden="true" className="h-8 w-8 text-(--brand)" />
              ) : entry?.src ? (
                <Image
                  src={entry.src}
                  alt=""
                  width={32}
                  height={32}
                  className="h-8 w-8 object-contain"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 items-center justify-center text-sm font-light text-neutral-300"
                  style={{
                    background:
                      "radial-gradient(120% 120% at 20% 10%, rgba(255,255,255,0.16), rgba(255,255,255,0) 45%), linear-gradient(145deg, #23262b, #09090a)",
                  }}
                >
                  {tag.trim().charAt(0).toUpperCase()}
                </span>
              )}
              <span className="text-xs leading-snug text-neutral-300">
                {entry?.label ?? tag}
              </span>
            </div>
          </Parallax>
        );
      })}
    </div>
  );
};
