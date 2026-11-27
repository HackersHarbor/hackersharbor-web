export interface NumericSummary {
  column: string;
  count: number;
  missing: number;
  mean: number;
  median: number;
  mode: number | null;
  min: number;
  max: number;
  range: number;
  variance: number;
  standardDeviation: number;
  q1: number;
  q3: number;
  iqr: number;
}

export interface CategoryFrequency {
  value: string;
  count: number;
  percentage: number;
}

export interface CategorySummary {
  column: string;
  count: number;
  missing: number;
  unique: number;
  frequencies: CategoryFrequency[];
}

export interface ColumnProfile {
  name: string;
  type: "numeric" | "categorical";
  count: number;
  missing: number;
  unique: number;
}

export interface HistogramBin {
  start: number;
  end: number;
  count: number;
}

export interface CorrelationValue {
  column: string;
  value: number | null;
}

export interface CorrelationRow {
  column: string;
  values: CorrelationValue[];
}

export type StatisticsTab =
  | "overview"
  | "distributions"
  | "correlations";

export type DataRow = Record<string, unknown>;
