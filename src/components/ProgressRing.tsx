"use client";

interface ProgressRingProps {
  value: number;
  max: number;
  label: string;
  size?: number;
  color?: string;
}

export default function ProgressRing({
  value,
  max,
  label,
  size = 80,
  color = "#5e7360",
}: ProgressRingProps) {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(value / max, 1);
  const offset = circumference * (1 - progress);

  return (
    <div className="flex flex-col items-center gap-1.5">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e8e0d4"
          strokeWidth="6"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="text-center">
        <span className="text-lg font-semibold text-sand-800">
          {value}/{max}
        </span>
        <p className="text-xs text-sand-500 mt-0.5">{label}</p>
      </div>
    </div>
  );
}
