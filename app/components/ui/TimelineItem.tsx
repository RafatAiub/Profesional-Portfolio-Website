"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export type TimeLineItemProps = {
  type: "work" | "education";
  title: string;
  company: string;
  duration: string;
  description: string;
  logoSrc?: string;     // optional: /public/logos/xxx.png
  index?: number;       // for alternating animation
};

function initialsFrom(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0]?.toUpperCase())
    .slice(0, 2)
    .join("");
}

export default function TimeLineItem({
  type,
  title,
  company,
  duration,
  description,
  logoSrc,
  index = 0,
}: TimeLineItemProps) {
  const fromX = index % 2 === 0 ? -40 : 40;

  return (
    <motion.div
      className="relative pl-10 pb-12 border-l-2 border-gray-700"
      initial={{ opacity: 0, x: fromX }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      {/* timeline dot */}
      <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 border-2 border-gray-900" />

      {/* header */}
      <div className="flex items-start gap-3">
        <div className="relative w-10 h-10 rounded-md overflow-hidden bg-gray-800 flex-shrink-0 grid place-items-center text-xs text-gray-300">
          {logoSrc ? (
            <Image
              src={logoSrc}
              alt={`${company} logo`}
              fill
              className="object-contain p-1"
            />
          ) : (
            <span>{initialsFrom(company)}</span>
          )}
        </div>

        <div>
          <div className="text-[11px] uppercase tracking-wider text-gray-400">
            {type === "work" ? "Work" : "Education"}
          </div>
          <h3 className="text-lg font-semibold text-purple-300">{title}</h3>
          <p className="text-gray-300 text-sm">{company}</p>
          <p className="text-gray-500 text-xs mb-3">{duration}</p>
        </div>
      </div>

      <p className="text-gray-300 text-sm mt-2 leading-relaxed">{description}</p>
    </motion.div>
  );
}
