"use client";

import { sources } from "@/lib/sources";
import { mockData } from "@/lib/mock-data";
import SourceSection from "@/components/SourceSection";
import { formatMetricValue } from "@/lib/format";

export default function Dashboard() {
  const data = mockData;

  // Calculate totals
  const totalMRR =
    (Number(data.sources["revenue-cat"]?.metrics.mrr) || 0) +
    (Number(data.sources.skool?.metrics.mrr) || 0) +
    (Number(data.sources.shopify?.metrics.revenue) || 0);

  const totalUsers =
    (Number(data.sources["app-store"]?.metrics.activeDevices) || 0) +
    (Number(data.sources["play-store"]?.metrics.activeDevices) || 0);

  return (
    <main className="min-h-screen p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-1">
          Business Metrics
        </h1>
        <p className="text-gray-400">
          Last updated:{" "}
          {new Date(data.lastUpdated).toLocaleString()}
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <div className="bg-gradient-to-br from-blue-900/50 to-blue-800/30 rounded-xl p-5 border border-blue-800/50">
          <div className="text-sm text-blue-300 mb-1">Total MRR</div>
          <div className="text-3xl font-bold text-white">
            {formatMetricValue(totalMRR, "currency")}
          </div>
        </div>
        <div className="bg-gradient-to-br from-green-900/50 to-green-800/30 rounded-xl p-5 border border-green-800/50">
          <div className="text-sm text-green-300 mb-1">Active Users</div>
          <div className="text-3xl font-bold text-white">
            {formatMetricValue(totalUsers, "number")}
          </div>
        </div>
        <div className="bg-gradient-to-br from-purple-900/50 to-purple-800/30 rounded-xl p-5 border border-purple-800/50">
          <div className="text-sm text-purple-300 mb-1">Subscribers</div>
          <div className="text-3xl font-bold text-white">
            {formatMetricValue(
              Number(data.sources["revenue-cat"]?.metrics.activeSubscribers) || 0,
              "number"
            )}
          </div>
        </div>
        <div className="bg-gradient-to-br from-amber-900/50 to-amber-800/30 rounded-xl p-5 border border-amber-800/50">
          <div className="text-sm text-amber-300 mb-1">YouTube Subs</div>
          <div className="text-3xl font-bold text-white">
            {formatMetricValue(
              Number(data.sources.youtube?.metrics.subscribers) || 0,
              "number"
            )}
          </div>
        </div>
      </div>

      {/* Source Sections */}
      {sources.map((source) => {
        const sourceData = data.sources[source.source];
        if (!sourceData) return null;
        return (
          <SourceSection
            key={source.source}
            config={source}
            data={sourceData}
          />
        );
      })}
    </main>
  );
}
