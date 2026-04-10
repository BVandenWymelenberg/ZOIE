"use client";

import { ReactNode } from "react";

interface CardProps {
  title: string;
  icon: string;
  accent?: "sage" | "terracotta" | "clay" | "sand";
  children: ReactNode;
  className?: string;
}

const accentStyles = {
  sage: "border-l-sage-400",
  terracotta: "border-l-terracotta-400",
  clay: "border-l-clay-400",
  sand: "border-l-sand-400",
};

export default function Card({
  title,
  icon,
  accent = "sand",
  children,
  className = "",
}: CardProps) {
  return (
    <div
      className={`bg-white/70 backdrop-blur-sm rounded-2xl border border-sand-200 border-l-4 ${accentStyles[accent]} p-6 shadow-sm hover:shadow-md transition-shadow duration-300 ${className}`}
    >
      <div className="flex items-center gap-2.5 mb-4">
        <span className="text-xl">{icon}</span>
        <h3 className="text-sm font-semibold uppercase tracking-widest text-sand-500">
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
}
