"use client";

interface MetricBarProps {
  label: string;
  value: number;
  target: number;
  unit?: string;
  color?: string;
}

export default function MetricBar({
  label,
  value,
  target,
  unit = "",
  color = "bg-sage-500",
}: MetricBarProps) {
  const pct = Math.min((value / target) * 100, 100);

  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-baseline">
        <span className="text-sm font-medium text-sand-700">{label}</span>
        <span className="text-xs text-sand-500">
          {value.toLocaleString()}
          {unit} / {target.toLocaleString()}
          {unit}
        </span>
      </div>
      <div className="h-2 bg-sand-200 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${color} transition-all duration-700 ease-out`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
