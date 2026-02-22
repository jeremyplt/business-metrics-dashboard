"use client";

import { formatMetricValue, formatChange, getChangeColor } from "@/lib/format";

interface MetricCardProps {
  label: string;
  value: number | string;
  format: "number" | "currency" | "percent" | "duration";
  change?: number;
  icon?: string;
}

export default function MetricCard({
  label,
  value,
  format,
  change,
  icon,
}: MetricCardProps) {
  return (
    <div className="bg-gray-900 rounded-xl p-4 border border-gray-800 hover:border-gray-700 transition-colors">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-gray-400">{label}</span>
        {icon && <span className="text-lg">{icon}</span>}
      </div>
      <div className="text-2xl font-bold text-white">
        {formatMetricValue(value, format)}
      </div>
      {change !== undefined && (
        <div className={`text-sm mt-1 ${getChangeColor(change)}`}>
          {formatChange(change)} vs last period
        </div>
      )}
    </div>
  );
}
