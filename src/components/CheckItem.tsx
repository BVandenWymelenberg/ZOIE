"use client";

import { useState } from "react";

interface CheckItemProps {
  label: string;
  defaultChecked?: boolean;
}

export default function CheckItem({
  label,
  defaultChecked = false,
}: CheckItemProps) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <button
      onClick={() => setChecked(!checked)}
      className="flex items-center gap-3 w-full text-left group"
    >
      <div
        className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-all duration-200 ${
          checked
            ? "bg-sage-500 border-sage-500"
            : "border-sand-300 group-hover:border-sage-400"
        }`}
      >
        {checked && (
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            className="text-white"
          >
            <path
              d="M2.5 6L5 8.5L9.5 3.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
      <span
        className={`text-sm transition-all duration-200 ${
          checked ? "text-sand-400 line-through" : "text-sand-700"
        }`}
      >
        {label}
      </span>
    </button>
  );
}
