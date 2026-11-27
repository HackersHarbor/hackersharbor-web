export type MLDashboardTab =
  | "overview"
  | "experiments"
  | "models"
  | "datasets"
  | "performance"
  | "predictions"
  | "history";

export type MLTaskType =
  | "classification"
  | "regression"
  | "clustering"
  | "other";

export type MLModelStatus =
  | "ready"
  | "training"
  | "trained"
  | "failed"
  | "archived";

export type MLExperimentStatus =
  | "completed"
  | "running"
  | "failed"
  | "queued"
  | "cancelled";

export type MLMetricName =
  | "accuracy"
  | "precision"
  | "recall"
  | "f1"
  | "roc-auc"
  | "r2"
  | "mae"
  | "mse"
  | "rmse"
  | "mape"
  | "silhouette-score";

export interface MLDashboardProps {
  selectedDatasetId?: string | null;
  onDatasetChange?: (datasetId: string | null) => void;
  onOpenExperiment?: (experimentId: string) => void;
  onOpenModel?: (modelId: string) => void;
}

export interface MLDashboardMetric {
  id: string;
  label: string;
  value: number | string | null;
  formattedValue?: string;
  description?: string;
  change?: number | null;
  changeLabel?: string;
  trend?: "up" | "down" | "neutral";
}

export interface MLDashboardDataset {
  id: string;
  name: string;
  rowCount: number;
  columnCount: number;
  targetColumn?: string | null;
  taskType?: MLTaskType;
  updatedAt?: string | null;
}

export interface MLDashboardFeature {
  name: string;
  dataType: string;
  role?: "feature" | "target" | "excluded";
  importance?: number | null;
  missingCount?: number;
}

export interface MLDashboardModel {
  id: string;
  name: string;
  algorithm: string;
  taskType: MLTaskType;
  status: MLModelStatus;
  datasetId?: string | null;
  datasetName?: string | null;
  targetColumn?: string | null;
  featureCount?: number;
  trainedAt?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
  experimentId?: string | null;
  primaryMetric?: string | null;
  primaryMetricValue?: number | null;
  description?: string | null;
}

export interface MLDashboardExperiment {
  id: string;
  name: string;
  modelName: string;
  algorithm: string;
  taskType: MLTaskType;
  status: MLExperimentStatus;
  datasetId?: string | null;
  datasetName?: string | null;
  targetColumn?: string | null;
  featureCount?: number;
  trainRows?: number;
  testRows?: number;
  startedAt?: string | null;
  completedAt?: string | null;
  durationMs?: number | null;
  primaryMetric?: string | null;
  primaryMetricValue?: number | null;
  metrics?: MLMetricResult[];
  errorMessage?: string | null;
}

export interface MLMetricResult {
  name: MLMetricName | string;
  label: string;
  value: number | null;
  formattedValue?: string;
  description?: string;
  higherIsBetter?: boolean;
}

export interface MLMetricHistoryPoint {
  timestamp: string;
  experimentId?: string;
  experimentName?: string;
  value: number;
  metricName: string;
}

export interface MLModelPerformance {
  modelId: string;
  modelName: string;
  algorithm: string;
  taskType: MLTaskType;
  metrics: MLMetricResult[];
}

export interface MLFeatureImportance {
  featureName: string;
  importance: number;
  rank?: number;
}

export interface MLPredictionSummary {
  id: string;
  modelId: string;
  modelName: string;
  createdAt: string;
  predictionCount: number;
  taskType: MLTaskType;
  status: "completed" | "failed" | "running";
  description?: string;
}

export interface MLDashboardInsight {
  id: string;
  title: string;
  description: string;
  type: "success" | "warning" | "info" | "recommendation";
  relatedModelId?: string;
  relatedExperimentId?: string;
  createdAt?: string;
}

export interface MLDashboardHistoryItem {
  id: string;
  title: string;
  description?: string;
  eventType:
    | "experiment-created"
    | "training-completed"
    | "training-failed"
    | "model-saved"
    | "model-archived"
    | "prediction-created";
  timestamp: string;
  modelId?: string;
  experimentId?: string;
}

export interface MLDashboardSummary {
  totalExperiments: number;
  completedExperiments: number;
  runningExperiments: number;
  failedExperiments: number;
  totalModels: number;
  trainedModels: number;
  totalPredictions: number;
  bestModelId?: string | null;
  bestModelName?: string | null;
  bestMetricName?: string | null;
  bestMetricValue?: number | null;
  lastTrainedAt?: string | null;
}

export interface MLDashboardData {
  summary: MLDashboardSummary;
  metrics: MLDashboardMetric[];
  datasets: MLDashboardDataset[];
  models: MLDashboardModel[];
  experiments: MLDashboardExperiment[];
  performance: MLModelPerformance[];
  featureImportance: MLFeatureImportance[];
  metricHistory: MLMetricHistoryPoint[];
  predictions: MLPredictionSummary[];
  insights: MLDashboardInsight[];
  history: MLDashboardHistoryItem[];
}

export interface MLDashboardFilters {
  search: string;
  taskType: MLTaskType | "all";
  modelStatus: MLModelStatus | "all";
  experimentStatus: MLExperimentStatus | "all";
}

export interface MLDashboardState {
  activeTab: MLDashboardTab;
  selectedDatasetId: string | null;
  selectedModelId: string | null;
  selectedExperimentId: string | null;
  filters: MLDashboardFilters;
}

export interface MLDashboardSectionConfig {
  id: MLDashboardTab;
  label: string;
  description: string;
}
