"use client";

import { SourceConfig, SourceData } from "@/types/metrics";
import MetricCard from "./MetricCard";

interface SourceSectionProps {
  config: SourceConfig;
  data: SourceData;
}

export default function SourceSection({ config, data }: SourceSectionProps) {
  if (!data.connected) {
    return (
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-400 mb-3">
          {config.icon} {config.name}
          <span className="ml-2 text-xs text-red-400">Not connected</span>
        </h2>
      </div>
    );
  }

  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-3">
        <h2 className="text-lg font-semibold text-white">
          {config.icon} {config.name}
        </h2>
        <div
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: config.color }}
        />
        {data.lastSync && (
          <span className="text-xs text-gray-500">
            Last sync: {new Date(data.lastSync).toLocaleTimeString()}
          </span>
        )}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {config.metrics.map((metric) => {
          const value = data.metrics[metric.key];
          if (value === undefined) return null;
          return (
            <MetricCard
              key={metric.key}
              label={metric.label}
              value={value}
              format={metric.format}
            />
          );
        })}
      </div>
    </div>
  );
}
