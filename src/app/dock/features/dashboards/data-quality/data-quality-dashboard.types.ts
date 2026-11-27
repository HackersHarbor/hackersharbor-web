
/**
 * HackersHarbor — Data Quality Dashboard
 * Shared dashboard type definitions.
 */

export type DataQualityDimension =
    | "completeness"
    | "validity"
    | "uniqueness"
    | "consistency"
    | "accuracy"
    | "integrity"
    | "timeliness"
    | "schema"
    | "distribution";

export type DataQualitySeverity =
    | "critical"
    | "high"
    | "warning"
    | "info";

export type DataQualityIssueStatus =
    | "open"
    | "needs-review"
    | "resolved"
    | "ignored";

export type DataQualityDashboardTab =
    | "overview"
    | "issues"
    | "dimensions"
    | "detectors"
    | "recommendations"
    | "scan-history";

export interface DataQualityDashboardProps {
    selectedDatasetId?: string | null;
    onDatasetChange?: (datasetId: string) => void;
}

export interface DataQualityMetric {
    label: string;
    value: number | null;
    description?: string;
    unit?: string;
}

export interface DataQualityDimensionResult {
    dimension: DataQualityDimension;
    score: number | null;
    applicable: boolean;
    evaluatedChecks: number;
    failedChecks: number;
    explanation?: string;
}

export interface DataQualityIssue {
    id: string;
    detectorId: string;
    title: string;
    description: string;
    dimension: DataQualityDimension;
    severity: DataQualitySeverity;
    status: DataQualityIssueStatus;
    affectedCount: number;
    affectedCountUnit: "rows" | "cells";
    columns: string[];
    rowIndexes: number[];
    recommendation?: string;
    detectedAt: number;
}

export interface DataQualityDetectorSummary {
    id: string;
    name: string;
    dimension: DataQualityDimension;
    durationMs?: number;
    issueCount: number;
    status: "completed" | "failed" | "skipped";
}

export interface DataQualityDashboardSummary {
    score: number | null;
    openIssues: number;
    criticalIssues: number;
    highIssues: number;
    affectedRows: number;
    affectedCells: number;
    safeFixCount: number;
    scannedRows: number;
    scannedColumns: number;
    scannedAt: number | null;
}

export interface DataQualityScanHistoryItem {
    id: string;
    datasetId: string;
    scannedAt: number;
    durationMs: number;
    score: number | null;
    issueCount: number;
    scannedRows: number;
    scannedColumns: number;
}

export interface DataQualityRecommendation {
    id: string;
    title: string;
    description: string;
    dimension: DataQualityDimension;
    severity: DataQualitySeverity;
    affectedColumns: string[];
    actionLabel?: string;
    isAutomatic: boolean;
}

export interface DataQualityDashboardState {
    activeTab: DataQualityDashboardTab;
    selectedDatasetId: string | null;
    selectedDimension: DataQualityDimension | "all";
    selectedSeverity: DataQualitySeverity | "all";
    searchQuery: string;
    isScanning: boolean;
    error: string | null;
}

export interface DataQualityDashboardData {
    summary: DataQualityDashboardSummary | null;
    dimensions: DataQualityDimensionResult[];
    issues: DataQualityIssue[];
    detectors: DataQualityDetectorSummary[];
    recommendations: DataQualityRecommendation[];
    scanHistory: DataQualityScanHistoryItem[];
}
