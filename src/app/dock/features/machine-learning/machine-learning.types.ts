
export type MLTask = "regression" | "classification";

export type MLModel =
  | "linear-regression"
  | "ridge-regression"
  | "decision-tree-regressor"
  | "knn-classifier"
  | "logistic-regression"
  | "decision-tree-classifier"
  | "naive-bayes-classifier";

export type MLTab = "setup" | "results";

export interface MLDataRow {
  [key: string]: unknown;
}

export interface MLFeature {
  name: string;
  usableRows: number;
  missingRows: number;
  uniqueValues: number;
}

export interface MLTrainingOptions {
  datasetId: string;
  targetColumn: string;
  featureColumns: string[];
  task: MLTask;
  model: MLModel;
  testSize: number;
  neighbors: number;
}

export interface MLRegressionMetrics {
  mae: number;
  rmse: number;
  r2: number;
}

export interface MLROCPoint {
  falsePositiveRate: number;
  truePositiveRate: number;
  threshold: number;
}

export interface MLROCAnalysis {
  positiveLabel: string;
  negativeLabel: string;
  auc: number;
  curve: MLROCPoint[];
}

/** One-vs-Rest ROC result for a single class in a multiclass task. */
export interface MLOneVsRestClassROC {
  label: string;
  auc: number;
  curve: MLROCPoint[];
}

/** Multiclass ROC analysis using one-vs-rest class probabilities. */
export interface MLOneVsRestROCAnalysis {
  classes: MLOneVsRestClassROC[];
  macroAuc: number;
  weightedAuc: number;
  microAuc: number | null;
  microCurve: MLROCPoint[];
}

export interface MLPrecisionRecallPoint {
  precision: number;
  recall: number;
  threshold: number;
}

export interface MLPrecisionRecallAnalysis {
  positiveLabel: string;
  averagePrecision: number;
  curve: MLPrecisionRecallPoint[];
}

export interface MLClassMetrics {
  label: string;
  precision: number;
  recall: number;
  f1Score: number;
  support: number;
}

export interface MLClassificationAverage {
  precision: number;
  recall: number;
  f1Score: number;
}

export interface MLClassificationReport {
  classes: MLClassMetrics[];
  macroAverage: MLClassificationAverage;
  weightedAverage: MLClassificationAverage;
}

export interface MLClassificationMetrics {
  accuracy: number;
  correct: number;
  total: number;
  labels: string[];
  confusionMatrix: number[][];

  /** Per-class precision, recall and F1, plus macro and weighted averages. */
  classificationReport?: MLClassificationReport;

  /** Binary ROC analysis, present only for two-class evaluation. */
  roc?: MLROCAnalysis | null;

  /** One-vs-Rest ROC analysis for multiclass classification. */
  oneVsRestRoc?: MLOneVsRestROCAnalysis | null;

  /** Precision-recall analysis for the positive class in binary classification. */
  precisionRecall?: MLPrecisionRecallAnalysis | null;
}

export interface MLFeatureImportance {
  name: string;
  importance: number;
}

export interface MLPrediction {
  actual: string | number;
  predicted: string | number;
  correct?: boolean;

  /** Estimated probability of the positive class for binary classification. */
  positiveProbability?: number;

  /** Estimated probability for each class, used by multiclass evaluation. */
  classProbabilities?: Record<string, number>;
}

export interface MLCrossValidationFold {
  fold: number;
  trainRows: number;
  validationRows: number;
  metrics: MLRegressionMetrics | MLClassificationMetrics;
}

export interface MLCrossValidationSummary {
  folds: number;
  task: MLTask;
  meanAccuracy: number | null;
  accuracyStdDev: number | null;
  meanMae: number | null;
  meanRmse: number | null;
  meanR2: number | null;
  foldsResults: MLCrossValidationFold[];
}

export interface MLModelComparisonResult {
  model: MLModel;
  crossValidation: MLCrossValidationSummary;
}

export interface MLModelComparisonSummary {
  task: MLTask;
  folds: number;
  results: MLModelComparisonResult[];
  bestModel: MLModel | null;
}

export interface MLTrainingResult {
  task: MLTask;
  model: MLModel;
  trainRows: number;

  /** Rows reserved for threshold selection; zero for regression. */
  validationRows: number;

  /** Validation predictions are used for threshold tuning, never final test scoring. */
  validationPredictions: MLPrediction[];

  testRows: number;
  featureCount: number;

  /** Initial held-out test metrics from training, before any committed binary threshold. */
  metrics: MLRegressionMetrics | MLClassificationMetrics;

  /** Held-out test predictions; threshold commitment evaluates these once at the chosen threshold. */
  predictions: MLPrediction[];

  featureImportances: MLFeatureImportance[];
  crossValidation: MLCrossValidationSummary | null;
  completedAt: string;
}

/**
 * Final binary test evaluation after a threshold has been selected on validation data.
 * The predictions and metrics are derived from the held-out test partition only.
 */
export interface MLFinalTestEvaluation {
  predictions: MLPrediction[];
  labels: string[];
  confusionMatrix: number[][];
  correct: number;
  total: number;
  accuracy: number;
  positiveLabel: string;
  negativeLabel: string;
  precision: number;
  recall: number;
  f1Score: number;
  falsePositiveRate: number;
  classificationReport: MLClassificationReport;
}

/** A durable record of one completed training and evaluation run. */
export interface MLExperimentRecord {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  datasetId: string;
  datasetName: string;
  options: MLTrainingOptions;
  result: MLTrainingResult;

  /** Null until a binary classification threshold has been committed. */
  committedThreshold: number | null;

  /** Present only after a binary threshold has been committed and test evaluation completed. */
  finalTestEvaluation: MLFinalTestEvaluation | null;
}

/**
 * A reusable training recipe, not a serialized fitted estimator.
 * Loading it restores the configuration so the model can be trained again.
 */
export interface MLSavedModelConfiguration {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  datasetId: string;
  datasetName: string;
  options: MLTrainingOptions;
  sourceExperimentId: string | null;
  committedThreshold: number | null;
}

/** Versioned container for persisted ML workspace data. */
export interface MLExperimentStore {
  schemaVersion: 1;
  experiments: MLExperimentRecord[];
  savedModels: MLSavedModelConfiguration[];
}
