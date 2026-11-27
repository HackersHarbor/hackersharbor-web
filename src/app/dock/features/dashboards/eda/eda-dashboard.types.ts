/**
 * HackersHarbor — EDA Dashboard
 * Shared TypeScript definitions.
 */

export type EDADataType =
  | "string"
  | "number"
  | "integer"
  | "boolean"
  | "date"
  | "datetime"
  | "category"
  | "unknown";

export interface EDADatasetSummary {
  id: string;
  name: string;
  rowCount: number;
  columnCount: number;
  memoryUsage?: number;
  lastUpdated?: string;
}

export interface EDAColumnProfile {
  name: string;
  dataType: EDADataType;
  nonNullCount: number;
  nullCount: number;
  missingPercentage: number;
  uniqueCount: number;
  uniquePercentage: number;
  isNumeric: boolean;
  isCategorical: boolean;
  isDate: boolean;
}

export interface EDANumericProfile extends EDAColumnProfile {
  dataType: "number" | "integer";
  minimum: number | null;
  maximum: number | null;
  mean: number | null;
  median: number | null;
  standardDeviation: number | null;
  variance: number | null;
  quartile1: number | null;
  quartile3: number | null;
  interquartileRange: number | null;
  skewness?: number | null;
  kurtosis?: number | null;
}

export interface EDAFrequencyItem {
  value: string;
  count: number;
  percentage: number;
}

export interface EDACategoricalProfile extends EDAColumnProfile {
  dataType: "string" | "category" | "boolean";
  topValues: EDAFrequencyItem[];
}

export interface EDADescriptiveStatistics {
  count: number;
  mean: number | null;
  median: number | null;
  mode: number | string | null;
  standardDeviation: number | null;
  variance: number | null;
  minimum: number | null;
  maximum: number | null;
  range: number | null;
  quartile1: number | null;
  quartile3: number | null;
  interquartileRange: number | null;
}

export interface EDAHistogramBin {
  start: number;
  end: number;
  count: number;
  percentage: number;
  label: string;
}

export interface EDADistribution {
  column: string;
  type: "numeric" | "categorical" | "datetime";
  totalCount: number;
  bins: EDAHistogramBin[];
}

export interface EDABarItem {
  label: string;
  value: number;
  percentage?: number;
}

export interface EDABoxPlotStatistics {
  minimum: number;
  firstQuartile: number;
  median: number;
  thirdQuartile: number;
  maximum: number;
  lowerWhisker: number;
  upperWhisker: number;
  outliers: number[];
}

export interface EDACorrelationCell {
  rowColumn: string;
  columnColumn: string;
  correlation: number | null;
}

export interface EDACorrelationMatrix {
  columns: string[];
  values: (number | null)[][];
  method: "pearson" | "spearman" | "kendall";
}

export interface EDACorrelationInsight {
  firstColumn: string;
  secondColumn: string;
  correlation: number;
  strength: "very-strong" | "strong" | "moderate" | "weak";
  direction: "positive" | "negative";
}

export interface EDAMissingValueItem {
  column: string;
  missingCount: number;
  totalCount: number;
  missingPercentage: number;
  completeCount: number;
}

export interface EDAMissingValueSummary {
  totalMissingValues: number;
  totalCells: number;
  missingPercentage: number;
  completeRows: number;
  incompleteRows: number;
  columns: EDAMissingValueItem[];
}

export type EDAOutlierMethod =
  | "iqr"
  | "z-score"
  | "modified-z-score";

export interface EDAOutlierItem {
  rowIndex: number;
  value: number;
  column: string;
  severity: "low" | "medium" | "high";
}

export interface EDAOutlierSummary {
  column: string;
  method: EDAOutlierMethod;
  outlierCount: number;
  outlierPercentage: number;
  lowerBound: number | null;
  upperBound: number | null;
  outliers: EDAOutlierItem[];
}

export interface EDAScatterPoint {
  x: number;
  y: number;
  label?: string;
  rowIndex?: number;
}

export interface EDARelationship {
  xColumn: string;
  yColumn: string;
  relationshipType:
    | "positive"
    | "negative"
    | "none"
    | "non-linear";
  correlation?: number | null;
  points: EDAScatterPoint[];
}

export type EDAChartType =
  | "histogram"
  | "bar"
  | "line"
  | "scatter"
  | "box"
  | "pie"
  | "area"
  | "heatmap";

export interface EDAChartSeries {
  name: string;
  data: number[];
  labels?: string[];
}

export interface EDAChartConfiguration {
  id: string;
  title: string;
  description?: string;
  type: EDAChartType;
  xColumn?: string;
  yColumn?: string;
  series: EDAChartSeries[];
  showLegend?: boolean;
  showGrid?: boolean;
}

export type EDAInsightCategory =
  | "distribution"
  | "correlation"
  | "missing-values"
  | "outlier"
  | "categorical"
  | "general";

export type EDAInsightSeverity =
  | "info"
  | "positive"
  | "warning"
  | "critical";

export interface EDAInsight {
  id: string;
  category: EDAInsightCategory;
  severity: EDAInsightSeverity;
  title: string;
  description: string;
  column?: string;
  relatedColumns?: string[];
  recommendation?: string;
}

export type EDADashboardTab =
  | "overview"
  | "statistics"
  | "distributions"
  | "correlations"
  | "missing-values"
  | "outliers"
  | "relationships";

export interface EDADashboardFilters {
  selectedColumns: string[];
  selectedNumericColumns: string[];
  selectedCategoricalColumns: string[];
  selectedDateColumns: string[];
}

export interface EDADashboardState {
  activeTab: EDADashboardTab;
  selectedDatasetId: string | null;
  filters: EDADashboardFilters;
  isLoading: boolean;
  error: string | null;
}

export interface EDADashboardProps {
  selectedDatasetId?: string | null;
  onDatasetChange?: (datasetId: string) => void;
}
