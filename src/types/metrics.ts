export interface MetricCard {
  label: string;
  value: string | number;
  change?: number; // percentage change
  changeLabel?: string;
  icon?: string;
  source: DataSource;
}

export type DataSource =
  | "app-store"
  | "play-store"
  | "shopify"
  | "youtube"
  | "skool"
  | "revenue-cat"
  | "firebase";

export interface TimeSeriesPoint {
  date: string;
  value: number;
}

export interface SourceConfig {
  name: string;
  source: DataSource;
  icon: string;
  color: string;
  metrics: MetricDefinition[];
}

export interface MetricDefinition {
  key: string;
  label: string;
  format: "number" | "currency" | "percent" | "duration";
  description?: string;
}

export interface DashboardData {
  lastUpdated: string;
  sources: Record<DataSource, SourceData>;
}

export interface SourceData {
  connected: boolean;
  lastSync?: string;
  metrics: Record<string, number | string>;
  timeSeries?: Record<string, TimeSeriesPoint[]>;
}
