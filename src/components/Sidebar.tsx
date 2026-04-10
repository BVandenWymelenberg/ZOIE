"use client";

import { useState } from "react";
import Image from "next/image";

const navItems = [
  { icon: "✦", label: "Dashboard", id: "dashboard" },
  { icon: "◎", label: "Metrics", id: "metrics" },
  { icon: "✿", label: "Faith", id: "faith" },
  { icon: "♡", label: "Wellness", id: "wellness" },
  { icon: "◇", label: "Relationships", id: "relationships" },
  { icon: "△", label: "Growth", id: "growth" },
  { icon: "○", label: "Finances", id: "finances" },
  { icon: "▣", label: "Content", id: "content" },
];

export default function Sidebar() {
  const [active, setActive] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`hidden lg:flex flex-col bg-white/60 backdrop-blur-md border-r border-sand-200 transition-all duration-300 ${
        collapsed ? "w-[72px]" : "w-[220px]"
      }`}
    >
      {/* Logo */}
      <div className="p-5 flex items-center gap-3">
        <Image
          src="/icon-192.png"
          alt="Summit"
          width={36}
          height={36}
          className="rounded-xl shrink-0"
        />
        {!collapsed && (
          <div>
            <h1 className="text-base font-bold tracking-wide text-sand-800">
              ZOIE
            </h1>
            <p className="text-[10px] text-sand-400 tracking-[0.2em] uppercase">
              Summit
            </p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-2 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 ${
              active === item.id
                ? "bg-sand-100 text-sand-900 font-medium"
                : "text-sand-500 hover:bg-sand-50 hover:text-sand-700"
            }`}
          >
            <span className="text-base shrink-0">{item.icon}</span>
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="p-4 text-sand-400 hover:text-sand-600 transition-colors text-xs"
      >
        {collapsed ? "→" : "← Collapse"}
      </button>
    </aside>
  );
}
