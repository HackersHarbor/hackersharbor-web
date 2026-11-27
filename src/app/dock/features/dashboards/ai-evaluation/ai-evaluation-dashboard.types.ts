export type AIEvaluationDashboardTab =
  | "overview"
  | "evaluations"
  | "test-cases"
  | "datasets"
  | "metrics"
  | "quality-checks"
  | "history";

export type AIEvaluationRunStatus =
  | "queued"
  | "running"
  | "completed"
  | "failed"
  | "cancelled";

export type AIEvaluationTestStatus =
  | "passed"
  | "failed"
  | "skipped"
  | "pending";

export type AIEvaluationSeverity =
  | "critical"
  | "high"
  | "medium"
  | "low"
  | "info";

export type AIEvaluationTaskType =
  | "text-generation"
  | "classification"
  | "summarization"
  | "question-answering"
  | "embeddings"
  | "structured-output"
  | "other";

export type AIEvaluationMetricName =
  | "accuracy"
  | "precision"
  | "recall"
  | "f1"
  | "exact-match"
  | "bleu"
  | "rouge"
  | "bertscore"
  | "faithfulness"
  | "relevance"
  | "toxicity"
  | "latency"
  | "cost"
  | "pass-rate";

export interface AIEvaluationDashboardProps {
  selectedDatasetId?: string | null;
  onDatasetChange?: (datasetId: string) => void;
  onOpenEvaluation?: (evaluationId: string) => void;
  onOpenTestCase?: (testCaseId: string) => void;
}

export interface AIEvaluationDataset {
  id: string;
  name: string;
  description?: string;
  sampleCount: number;
  taskType?: AIEvaluationTaskType;
  createdAt?: string | null;
  updatedAt?: string | null;
}

export interface AIEvaluationMetric {
  name: AIEvaluationMetricName | string;
  label: string;
  value: number | null;
  formattedValue?: string;
  unit?: string;
  description?: string;
  higherIsBetter?: boolean;
  threshold?: number | null;
  passed?: boolean | null;
}

export interface AIEvaluationTestCase {
  id: string;
  name: string;
  input: string;
  expectedOutput?: string | null;
  actualOutput?: string | null;
  status: AIEvaluationTestStatus;
  severity?: AIEvaluationSeverity;
  taskType?: AIEvaluationTaskType;
  score?: number | null;
  durationMs?: number | null;
  errorMessage?: string | null;
  tags?: string[];
  createdAt?: string | null;
}

export interface AIEvaluationRun {
  id: string;
  name: string;
  description?: string;
  status: AIEvaluationRunStatus;
  taskType: AIEvaluationTaskType;
  modelName?: string | null;
  modelVersion?: string | null;
  datasetId?: string | null;
  datasetName?: string | null;
  totalTestCases: number;
  passedTestCases: number;
  failedTestCases: number;
  skippedTestCases?: number;
  passRate?: number | null;
  metrics?: AIEvaluationMetric[];
  startedAt?: string | null;
  completedAt?: string | null;
  durationMs?: number | null;
  errorMessage?: string | null;
}

export interface AIEvaluationModel {
  id: string;
  name: string;
  provider?: string | null;
  version?: string | null;
  taskType: AIEvaluationTaskType;
  description?: string;
  createdAt?: string | null;
}

export interface AIEvaluationQualityCheck {
  id: string;
  name: string;
  description?: string;
  category:
    | "accuracy"
    | "reliability"
    | "safety"
    | "consistency"
    | "performance"
    | "custom";
  severity: AIEvaluationSeverity;
  status: "passed" | "failed" | "warning" | "not-run";
  score?: number | null;
  threshold?: number | null;
  relatedTestCaseIds?: string[];
  createdAt?: string | null;
}

export interface AIEvaluationMetricHistoryPoint {
  timestamp: string;
  evaluationId: string;
  evaluationName?: string;
  metricName: string;
  value: number;
}

export interface AIEvaluationInsight {
  id: string;
  title: string;
  description: string;
  type: "success" | "warning" | "info" | "recommendation";
  relatedEvaluationId?: string;
  relatedTestCaseId?: string;
  createdAt?: string;
}

export interface AIEvaluationHistoryItem {
  id: string;
  title: string;
  description?: string;
  eventType:
    | "evaluation-created"
    | "evaluation-started"
    | "evaluation-completed"
    | "evaluation-failed"
    | "test-case-created"
    | "test-case-updated"
    | "dataset-created"
    | "quality-check-completed";
  timestamp: string;
  evaluationId?: string;
  testCaseId?: string;
  datasetId?: string;
}

export interface AIEvaluationDashboardSummary {
  totalEvaluations: number;
  completedEvaluations: number;
  runningEvaluations: number;
  failedEvaluations: number;
  totalTestCases: number;
  passedTestCases: number;
  failedTestCases: number;
  skippedTestCases: number;
  overallPassRate: number | null;
  totalQualityChecks: number;
  passedQualityChecks: number;
  failedQualityChecks: number;
  lastEvaluationAt?: string | null;
}

export interface AIEvaluationDashboardData {
  summary: AIEvaluationDashboardSummary;
  datasets: AIEvaluationDataset[];
  models: AIEvaluationModel[];
  evaluations: AIEvaluationRun[];
  testCases: AIEvaluationTestCase[];
  metrics: AIEvaluationMetric[];
  metricHistory: AIEvaluationMetricHistoryPoint[];
  qualityChecks: AIEvaluationQualityCheck[];
  insights: AIEvaluationInsight[];
  history: AIEvaluationHistoryItem[];
}

export interface AIEvaluationDashboardFilters {
  search: string;
  taskType: AIEvaluationTaskType | "all";
  runStatus: AIEvaluationRunStatus | "all";
  testStatus: AIEvaluationTestStatus | "all";
  severity: AIEvaluationSeverity | "all";
}

export interface AIEvaluationDashboardState {
  activeTab: AIEvaluationDashboardTab;
  selectedDatasetId: string | null;
  selectedEvaluationId: string | null;
  selectedTestCaseId: string | null;
  filters: AIEvaluationDashboardFilters;
}
