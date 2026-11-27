export type DeepLearningDashboardTab =
  | "overview"
  | "experiments"
  | "architectures"
  | "models"
  | "training"
  | "evaluation"
  | "history";

export type DeepLearningTaskType =
  | "image-classification"
  | "object-detection"
  | "text-classification"
  | "sequence-modeling"
  | "time-series"
  | "generative"
  | "other";

export type NeuralNetworkArchitecture =
  | "mlp"
  | "cnn"
  | "rnn"
  | "lstm"
  | "gru"
  | "transformer"
  | "autoencoder"
  | "gan"
  | "custom";

export type DeepLearningRunStatus =
  | "queued"
  | "running"
  | "completed"
  | "failed"
  | "cancelled"
  | "paused";

export type DeepLearningModelStatus =
  | "draft"
  | "training"
  | "trained"
  | "failed"
  | "archived";

export type DeepLearningMetricName =
  | "loss"
  | "accuracy"
  | "precision"
  | "recall"
  | "f1"
  | "val-loss"
  | "val-accuracy"
  | "mae"
  | "mse"
  | "rmse"
  | "auc"
  | "perplexity";

export interface DeepLearningDashboardProps {
  selectedDatasetId?: string | null;
  onDatasetChange?: (datasetId: string) => void;
  onOpenExperiment?: (experimentId: string) => void;
  onOpenModel?: (modelId: string) => void;
  onOpenTrainingRun?: (runId: string) => void;
}

export interface DeepLearningDataset {
  id: string;
  name: string;
  sampleCount: number;
  featureCount?: number;
  inputShape?: number[];
  targetColumn?: string | null;
  taskType?: DeepLearningTaskType;
  format?: string;
  updatedAt?: string | null;
}

export interface NeuralNetworkLayer {
  id: string;
  type: string;
  units?: number;
  filters?: number;
  kernelSize?: number | number[];
  activation?: string;
  dropoutRate?: number;
  inputShape?: number[];
  outputShape?: number[];
  parameters?: number;
}

export interface NeuralNetworkArchitectureConfig {
  id: string;
  name: string;
  architecture: NeuralNetworkArchitecture;
  description?: string;
  layers: NeuralNetworkLayer[];
  totalParameters?: number;
  trainableParameters?: number;
  inputShape?: number[];
  outputShape?: number[];
  createdAt?: string | null;
  updatedAt?: string | null;
}

export interface DeepLearningMetric {
  name: DeepLearningMetricName | string;
  label: string;
  value: number | null;
  formattedValue?: string;
  higherIsBetter?: boolean;
  description?: string;
}

export interface DeepLearningEpochMetric {
  epoch: number;
  loss?: number | null;
  accuracy?: number | null;
  validationLoss?: number | null;
  validationAccuracy?: number | null;
  learningRate?: number | null;
  additionalMetrics?: Record<string, number | null>;
}

export interface DeepLearningTrainingConfig {
  epochs: number;
  batchSize: number;
  learningRate: number;
  optimizer: string;
  lossFunction: string;
  validationSplit?: number;
  earlyStopping?: boolean;
  patience?: number;
  shuffle?: boolean;
  seed?: number | null;
}

export interface DeepLearningTrainingRun {
  id: string;
  name: string;
  modelId?: string | null;
  modelName?: string | null;
  experimentId?: string | null;
  datasetId?: string | null;
  datasetName?: string | null;
  architecture: NeuralNetworkArchitecture;
  status: DeepLearningRunStatus;
  config: DeepLearningTrainingConfig;
  currentEpoch?: number;
  totalEpochs: number;
  progress?: number;
  startedAt?: string | null;
  completedAt?: string | null;
  durationMs?: number | null;
  finalMetrics?: DeepLearningMetric[];
  errorMessage?: string | null;
}

export interface DeepLearningExperiment {
  id: string;
  name: string;
  description?: string;
  taskType: DeepLearningTaskType;
  architecture: NeuralNetworkArchitecture;
  modelId?: string | null;
  modelName?: string | null;
  datasetId?: string | null;
  datasetName?: string | null;
  status: DeepLearningRunStatus;
  createdAt: string;
  updatedAt?: string | null;
  trainingRunCount?: number;
  bestMetricName?: string | null;
  bestMetricValue?: number | null;
}

export interface DeepLearningModel {
  id: string;
  name: string;
  architecture: NeuralNetworkArchitecture;
  taskType: DeepLearningTaskType;
  status: DeepLearningModelStatus;
  datasetId?: string | null;
  datasetName?: string | null;
  experimentId?: string | null;
  parameterCount?: number;
  inputShape?: number[];
  outputShape?: number[];
  metrics?: DeepLearningMetric[];
  createdAt?: string | null;
  trainedAt?: string | null;
  updatedAt?: string | null;
  description?: string;
}

export interface DeepLearningMetricHistoryPoint {
  epoch: number;
  runId: string;
  metricName: string;
  value: number;
  split?: "training" | "validation" | "test";
}

export interface DeepLearningEvaluation {
  id: string;
  modelId: string;
  modelName: string;
  datasetId?: string | null;
  datasetName?: string | null;
  evaluatedAt: string;
  taskType: DeepLearningTaskType;
  metrics: DeepLearningMetric[];
  sampleCount?: number;
  notes?: string;
}

export interface DeepLearningPredictionSummary {
  id: string;
  modelId: string;
  modelName: string;
  createdAt: string;
  predictionCount: number;
  taskType: DeepLearningTaskType;
  status: "completed" | "failed" | "running";
}

export interface DeepLearningInsight {
  id: string;
  title: string;
  description: string;
  type: "success" | "warning" | "info" | "recommendation";
  relatedModelId?: string;
  relatedRunId?: string;
  relatedExperimentId?: string;
  createdAt?: string;
}

export interface DeepLearningHistoryItem {
  id: string;
  title: string;
  description?: string;
  eventType:
    | "architecture-created"
    | "experiment-created"
    | "training-started"
    | "training-completed"
    | "training-failed"
    | "model-saved"
    | "model-archived"
    | "evaluation-completed";
  timestamp: string;
  modelId?: string;
  runId?: string;
  experimentId?: string;
}

export interface DeepLearningDashboardSummary {
  totalExperiments: number;
  totalArchitectures: number;
  totalModels: number;
  trainedModels: number;
  totalTrainingRuns: number;
  runningTrainingRuns: number;
  completedTrainingRuns: number;
  failedTrainingRuns: number;
  totalEvaluations: number;
  totalPredictions: number;
  lastTrainingAt?: string | null;
}

export interface DeepLearningDashboardData {
  summary: DeepLearningDashboardSummary;
  datasets: DeepLearningDataset[];
  architectures: NeuralNetworkArchitectureConfig[];
  experiments: DeepLearningExperiment[];
  models: DeepLearningModel[];
  trainingRuns: DeepLearningTrainingRun[];
  epochMetrics: DeepLearningEpochMetric[];
  metricHistory: DeepLearningMetricHistoryPoint[];
  evaluations: DeepLearningEvaluation[];
  predictions: DeepLearningPredictionSummary[];
  insights: DeepLearningInsight[];
  history: DeepLearningHistoryItem[];
}

export interface DeepLearningDashboardFilters {
  search: string;
  taskType: DeepLearningTaskType | "all";
  architecture: NeuralNetworkArchitecture | "all";
  runStatus: DeepLearningRunStatus | "all";
  modelStatus: DeepLearningModelStatus | "all";
}

export interface DeepLearningDashboardState {
  activeTab: DeepLearningDashboardTab;
  selectedDatasetId: string | null;
  selectedModelId: string | null;
  selectedExperimentId: string | null;
  selectedRunId: string | null;
  filters: DeepLearningDashboardFilters;
}
