"use client";



import { useEffect, useMemo, useRef, useState } from "react";

import type { ReactNode } from "react";

import {

  Activity, AlertCircle, Bell, BrainCircuit, Check,

  ChevronDown, ChevronRight, CircleHelp, Clock3, Database, FileText,

  FlaskConical, Gauge, History, Home, Layers3, Moon, Network, NotebookTabs,

  Play, Search, Settings, ShieldCheck, Sparkles, Target, TrendingUp,

  Waves, Workflow, BarChart3, Code2, Table2, Crosshair, SlidersHorizontal,

} from "lucide-react";



import styles from "./machine-learning-dashboard.module.css";

import type { MLDashboardProps } from "./machine-learning-dashboard.types";

import type {

  MLClassificationMetrics,

  MLExperimentRecord,

  MLSavedModelConfiguration,

} from "../../machine-learning/machine-learning.types";

import { mlExperimentPersistence } from "../../machine-learning/machine-learning.persistence";
import { useDatasets } from "../../../hooks/useDatasets";



type Tab = "overview" | "training" | "evaluation" | "roc" | "features" | "comparison" | "history" | "models";

type Metric = { label: string; value: number | null; suffix?: string; color: "purple" | "cyan" | "pink" | "blue" | "green" | "amber" };

type AnyRecord = Record<string, unknown>;



const tabs: Array<{ id: Tab; label: string }> = [

  { id: "overview", label: "Overview" },

  { id: "training", label: "Training" },

  { id: "evaluation", label: "Evaluation" },

  { id: "roc", label: "ROC Analysis" },

  { id: "features", label: "Features" },

  { id: "comparison", label: "Comparison" },

  { id: "history", label: "History" },
  { id: "models", label: "Model Library" },

];



const dockNavigation = [

  { label: "Dock Studio", icon: Layers3, group: "main" },

  { label: "Overview", icon: Home, group: "main" },

  { label: "Data Explorer", icon: Table2, group: "main" },

  { label: "Datasets", icon: Database, group: "main" },

  { label: "SQL Editor", icon: Workflow, group: "main" },

  { label: "Python Editor", icon: Code2, group: "main" },

  { label: "Notebooks", icon: NotebookTabs, group: "main" },

  { label: "Statistics", icon: BarChart3, group: "analytics" },

  { label: "Machine Learning", icon: TrendingUp, group: "analytics" },

  { label: "Python ML", icon: Network, group: "analytics" },

  { label: "Deep Learning", icon: BrainCircuit, group: "analytics" },

  { label: "AI Evaluation", icon: Crosshair, group: "analytics" },

  { label: "My Experiments", icon: FlaskConical, group: "workspace" },

  { label: "Model Library", icon: Layers3, group: "workspace" },

  { label: "Experiment History", icon: History, group: "workspace" },

  { label: "Documentation", icon: FileText, group: "bottom" },

  { label: "Settings", icon: Settings, group: "bottom" },

];



const titles: Record<Tab, string> = {

  overview: "Machine Learning Workbench",

  training: "Training Workspace",

  evaluation: "Model Evaluation",

  roc: "ROC Analysis",

  features: "Feature Analysis",

  comparison: "Model Comparison",

  history: "Experiment History",
  models: "Model Library",

};



const descriptions: Record<Tab, string> = {

  overview: "Train, evaluate, and compare ML models with interactive metrics and visual insights.",

  training: "Review the training configuration and dataset split used by your selected experiment.",

  evaluation: "Inspect classification and regression evaluation metrics for completed runs.",

  roc: "Explore receiver operating characteristic results and threshold performance.",

  features: "Review the feature columns used by your selected model.",

  comparison: "Compare recorded model results across your experiment history.",

  history: "Browse saved experiment runs and open their detailed results.",
  models: "Browse reusable model configurations saved from your training workspace.",

};



function asRecord(value: unknown): AnyRecord {

  return value && typeof value === "object" ? value as AnyRecord : {};

}

function numberAt(source: unknown, ...keys: string[]): number | null {

  let current: unknown = source;

  for (const key of keys) current = asRecord(current)[key];

  return typeof current === "number" && Number.isFinite(current) ? current : null;

}

function arrayAt(source: unknown, ...keys: string[]): unknown[] {

  let current: unknown = source;

  for (const key of keys) current = asRecord(current)[key];

  return Array.isArray(current) ? current : [];

}

function textAt(source: unknown, ...keys: string[]): string | null {

  let current: unknown = source;

  for (const key of keys) current = asRecord(current)[key];

  return typeof current === "string" ? current : null;

}

function formatDate(value?: string | null, dateOnly = false) {

  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleString(undefined, dateOnly

    ? { month: "short", day: "numeric", year: "numeric" }

    : { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

}

function modelLabel(value: string) {

  return value.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");

}

function metricText(value: number | null, percent = false, digits = 2) {

  if (value === null || !Number.isFinite(value)) return "—";

  return percent ? `${(value * 100).toFixed(2)}%` : value.toFixed(digits);

}

function getMetrics(experiment: MLExperimentRecord): Metric[] {

  const raw = experiment.result.metrics;

  const classification = experiment.options.task === "classification";

  const base = [

    { label: "Accuracy", value: numberAt(experiment.finalTestEvaluation, "accuracy") ?? numberAt(raw, "accuracy"), color: "purple" as const },

    { label: "Precision", value: numberAt(experiment.finalTestEvaluation, "precision") ?? numberAt(raw, "precision"), color: "cyan" as const },

    { label: "Recall", value: numberAt(experiment.finalTestEvaluation, "recall") ?? numberAt(raw, "recall"), color: "pink" as const },

    { label: "F1 Score", value: numberAt(experiment.finalTestEvaluation, "f1Score") ?? numberAt(raw, "f1Score") ?? numberAt(raw, "f1"), color: "purple" as const },

    { label: "ROC AUC", value: numberAt(experiment.finalTestEvaluation, "rocAuc") ?? numberAt(raw, "roc", "auc") ?? numberAt(raw, "oneVsRestRoc", "microAuc") ?? numberAt(raw, "rocAuc") ?? numberAt(raw, "auc"), color: "blue" as const },

  ];

  if (!classification) {

    return [

      { label: "R² Score", value: numberAt(raw, "r2"), color: "purple" },

      { label: "MAE", value: numberAt(raw, "mae"), color: "cyan" },

      { label: "MSE", value: numberAt(raw, "mse"), color: "pink" },

      { label: "RMSE", value: numberAt(raw, "rmse"), color: "blue" },

      { label: "Training Time", value: numberAt(experiment.result, "trainingTimeSeconds"), color: "green" },

    ];

  }

  return [...base, { label: "Training Time", value: numberAt(experiment.result, "trainingTimeSeconds"), color: "green" }];

}

function getPrimaryMetric(experiment: MLExperimentRecord) {

  const metrics = getMetrics(experiment);

  return metrics[0]?.value ?? null;

}

function EmptyState({ title, description, icon: Icon = Activity }: {

  title: string; description: string; icon?: typeof Activity;

}) {

  return <div className={styles.empty}><span><Icon size={19} /></span><strong>{title}</strong><p>{description}</p></div>;

}

function Panel({ title, icon: Icon, action, children, className = "" }: {

  title: string; icon?: typeof Activity; action?: ReactNode; children: ReactNode; className?: string;

}) {

  return <section className={`${styles.panel} ${className}`}>

    <header className={styles.panelHeader}>{Icon && <Icon size={19} className={styles.panelHeadingIcon} />}

      <h3>{title}</h3><span className={styles.panelSpacer} />{action ?? <button className={styles.moreButton} aria-label={`More ${title} options`}>···</button>}

    </header>{children}

  </section>;

}

function Sparkline({ color = "#45bd82", values }: { color?: string; values: number[] }) {

  if (values.length < 2) return null;

  const min = Math.min(...values);

  const max = Math.max(...values);

  const range = Math.max(0.0001, max - min);

  const points = values.map((value, i) => `${i * (104 / (values.length - 1))},${26 - ((value - min) / range) * 21}`).join(" ");

  return <svg className={styles.sparkline} viewBox="0 0 104 30" preserveAspectRatio="none" aria-hidden="true">

    <polyline points={points} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

  </svg>;

}

function MetricCard({ metric, value, footnote, index, history }: {

  metric: Metric; value: string; footnote: string; index: number; history: number[];

}) {

  const Icon = [Target, Crosshair, Activity, Layers3, BarChart3, Clock3][index] ?? Gauge;

  return <article className={`${styles.metricCard} ${styles[`tone_${metric.color}`]}`}>

    <div className={styles.metricHeading}><Icon size={19}/><span>{metric.label}</span></div>

    <div className={styles.metricValue}>{value}</div>

    <div className={styles.metricFoot}>{footnote}</div>

    <Sparkline color={metric.color === "cyan" ? "#67c7a0" : metric.color === "pink" ? "#86b99a" : metric.color === "blue" ? "#79aa9b" : metric.color === "green" ? "#2fbd83" : "#45bd82"} values={history}/>

  </article>;

}

function TrendChart({ experiments }: { experiments: MLExperimentRecord[] }) {

  const rows = [...experiments].slice(0, 6).reverse();

  if (!rows.length) return <EmptyState title="No model trend yet" description="Complete experiments to build a performance trend." icon={TrendingUp}/>;

  const series = [

    { label: "Accuracy", color: "#45bd82", read: (e: MLExperimentRecord) => numberAt(e.finalTestEvaluation, "accuracy") ?? numberAt(e.result.metrics, "accuracy") },

    { label: "Precision", color: "#67c7a0", read: (e: MLExperimentRecord) => numberAt(e.finalTestEvaluation, "precision") ?? numberAt(e.result.metrics, "precision") },

    { label: "Recall", color: "#86b99a", read: (e: MLExperimentRecord) => numberAt(e.finalTestEvaluation, "recall") ?? numberAt(e.result.metrics, "recall") },

    { label: "F1 Score", color: "#c6a36a", read: (e: MLExperimentRecord) => numberAt(e.finalTestEvaluation, "f1Score") ?? numberAt(e.result.metrics, "f1Score") ?? numberAt(e.result.metrics, "f1") },

  ];

  const vals = series.map((s) => rows.map(s.read));

  const all = vals.flat().filter((v): v is number => v !== null);

  if (!all.length) return <EmptyState title="Metrics unavailable" description="The selected experiments do not contain trend metrics." icon={TrendingUp}/>;

  const min = Math.min(0, ...all);

  const max = Math.max(1, ...all);

  const y = (v: number) => 112 - ((v - min) / Math.max(.01, max - min)) * 92;

  const x = (i: number) => 24 + (i * 300 / Math.max(1, rows.length - 1));

  return <div className={styles.trendChart}>

    <div className={styles.legend}>{series.map((s) => <span key={s.label}><i style={{ background: s.color }}/>{s.label}</span>)}</div>

    <svg viewBox="0 0 350 145" role="img" aria-label="Model performance trend chart">

      {[0, .25, .5, .75, 1].map((v) => <g key={v}><line x1="22" x2="332" y1={112 - v * 92} y2={112 - v * 92} className={styles.gridLine}/><text x="2" y={116 - v * 92} className={styles.axisText}>{(min + (max - min) * v).toFixed(1)}</text></g>)}

      {series.map((s, si) => {

        const points = rows.map((_, i) => vals[si][i] === null ? null : `${x(i)},${y(vals[si][i] as number)}`).filter(Boolean).join(" ");

        return <g key={s.label}><polyline points={points} fill="none" stroke={s.color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>

          {rows.map((row, i) => vals[si][i] === null ? null : <circle key={`${s.label}-${row.id}`} cx={x(i)} cy={y(vals[si][i] as number)} r="3" fill={s.color} stroke="#252526" strokeWidth="1.5"/>)}</g>;

      })}

      {rows.map((row, i) => <text key={row.id} x={x(i)} y="132" textAnchor="middle" className={styles.axisText}>#{i + 1}</text>)}

    </svg>

  </div>;

}

function ConfusionMatrix({ experiment }: { experiment: MLExperimentRecord | null }) {

  const evaluation = experiment?.finalTestEvaluation;

  const metrics = experiment?.result.metrics as MLClassificationMetrics | undefined;

  const matrix = evaluation?.confusionMatrix ?? metrics?.confusionMatrix;

  const labels = evaluation?.labels ?? metrics?.labels;

  if (!matrix?.length || !labels?.length) return <EmptyState title="Confusion matrix unavailable" description="Select a classification experiment with saved evaluation results." icon={Target}/>;

  const max = Math.max(1, ...matrix.flat());

  return <div className={styles.matrixWrap}><div className={styles.matrix} style={{ gridTemplateColumns: `54px repeat(${labels.length}, minmax(55px, 1fr))` }}>

    <span/>{labels.map((label) => <span className={styles.matrixAxis} key={`h-${label}`}>Predicted {label}</span>)}

    {matrix.map((row, i) => <div className={styles.matrixRow} key={`r-${i}`}><span className={styles.matrixAxis}>Actual {labels[i]}</span>

      {row.map((value, j) => <span className={styles.matrixCell} key={`${i}-${j}`} style={{ background: `rgba(${i === j ? "47,189,131" : "104,151,119"},${.15 + value / max * .62})` }}>{value.toLocaleString()}</span>)}</div>)}

  </div></div>;

}

function Donut({ values, labels, center, title }: { values: number[]; labels: string[]; center: string; title: string }) {

  const total = values.reduce((a, b) => a + b, 0);

  if (!total) return <div className={styles.donutEmpty}>No prediction records</div>;

  const first = values[0] / total * 100;

  return <div className={styles.donutBlock}><div className={styles.donutTitle}>{title}</div><div className={styles.donutLine}>

    <div className={styles.donut} style={{ background: `conic-gradient(#67c7a0 0 ${first}%, #2fbd83 ${first}% 100%)` }}><div><strong>{center}</strong><small>{labels[0]}</small></div></div>

    <div className={styles.donutLegend}>{labels.map((label, i) => <span key={label}><i className={i ? styles.cyanDot : styles.purpleDot}/>{label}<b>{values[i].toLocaleString()}</b></span>)}</div>

  </div></div>;

}

function FeatureBars({ experiment }: { experiment: MLExperimentRecord | null }) {
  const features = experiment?.options.featureColumns ?? [];
  const importances = experiment?.result.featureImportances ?? [];
  const ranked = [...importances]
    .filter((item) => Number.isFinite(item.importance))
    .sort((a, b) => b.importance - a.importance);
  const max = Math.max(0, ...ranked.map((item) => item.importance));

  if (!experiment) {
    return <EmptyState title="No feature information" description="Select a saved experiment to inspect its input columns and recorded importance scores." icon={SlidersHorizontal}/>;
  }

  if (!ranked.length || max <= 0) {
    return <div className={styles.featureFallback}>
      {features.slice(0, 8).map((feature) => <div key={feature}><span>{feature}</span><i/><small>Not recorded</small></div>)}
      <p>Feature importance scores are not available for this experiment. No illustrative scores are shown.</p>
    </div>;
  }

  return <div className={styles.featureFallback}>
    {ranked.slice(0, 8).map((item) => {
      const score = Math.max(0, item.importance);
      return <div key={item.name}><span title={item.name}>{item.name}</span><i><b style={{ width: `${Math.min(100, score / max * 100)}%` }}/></i><small>{score.toFixed(3)}</small></div>;
    })}
    <p>Relative importance scores are normalized within this training run.</p>
  </div>;
}

function RocChart({ experiment }: { experiment: MLExperimentRecord | null }) {
  const metrics = experiment ? asRecord(experiment.result.metrics) : {};
  const binaryRoc = asRecord(metrics.roc);
  const multiclassRoc = asRecord(metrics.oneVsRestRoc);
  const binaryCurve = arrayAt(binaryRoc, "curve");
  const multiclassCurve = arrayAt(multiclassRoc, "microCurve");
  const curve = binaryCurve.length ? binaryCurve : multiclassCurve;
  const auc = numberAt(binaryRoc, "auc") ?? numberAt(multiclassRoc, "microAuc") ?? numberAt(metrics, "rocAuc") ?? numberAt(metrics, "auc");

  if (!experiment || curve.length < 2) {
    return <EmptyState title="ROC curve unavailable" description="This experiment does not contain enough saved ROC coordinates to draw a curve. The recorded AUC is shown separately when available." icon={Waves}/>;
  }

  const points = curve.map((point) => {
    const fpr = numberAt(point, "falsePositiveRate") ?? numberAt(point, "fpr");
    const tpr = numberAt(point, "truePositiveRate") ?? numberAt(point, "tpr");
    if (fpr === null || tpr === null) return null;
    return `${25 + Math.max(0, Math.min(1, fpr)) * 220},${151 - Math.max(0, Math.min(1, tpr)) * 139}`;
  }).filter((point): point is string => point !== null).join(" ");

  if (!points) {
    return <EmptyState title="ROC coordinates are incomplete" description="The saved ROC record does not contain usable false-positive and true-positive rates." icon={Waves}/>;
  }

  return <div className={styles.rocChart}>
    <svg viewBox="0 0 260 180" role="img" aria-label="Receiver operating characteristic curve">
      <line x1="25" y1="12" x2="25" y2="151" className={styles.chartAxis}/>
      <line x1="25" y1="151" x2="245" y2="151" className={styles.chartAxis}/>
      <line x1="25" y1="151" x2="245" y2="12" className={styles.diagonal}/>
      <polyline points={points} fill="none" stroke="#45bd82" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      <text x="25" y="166" className={styles.axisText}>0</text>
      <text x="245" y="166" textAnchor="end" className={styles.axisText}>1</text>
      <text x="14" y="16" className={styles.axisText}>1</text>
    </svg>
    <span>AUC = {auc === null ? "—" : auc.toFixed(3)}</span>
  </div>;
}


export default function MachineLearningDashboard({

  selectedDatasetId = null,

  onDatasetChange,

  onOpenExperiment,

  onOpenModel,

}: MLDashboardProps) {

  const { datasets } = useDatasets();
  const navigationRequestId = useRef(0);

  const [activeTab, setActiveTab] = useState<Tab>("overview");

  const [searchQuery, setSearchQuery] = useState("");

  const [experiments, setExperiments] = useState<MLExperimentRecord[]>([]);

  const [savedModels, setSavedModels] = useState<MLSavedModelConfiguration[]>([]);

  const [storageError, setStorageError] = useState<string | null>(null);

  const [selectedExperimentId, setSelectedExperimentId] = useState<string | null>(null);

  const [datasetMenuOpen, setDatasetMenuOpen] = useState(false);

  const [experimentMenuOpen, setExperimentMenuOpen] = useState(false);



  useEffect(() => {

    const initial = mlExperimentPersistence.hydrate();

    setExperiments(initial.experiments);

    setSavedModels(initial.savedModels);

    setStorageError(mlExperimentPersistence.getPersistenceError());

    return mlExperimentPersistence.subscribe((store) => {

      setExperiments(store.experiments);

      setSavedModels(store.savedModels);

      setStorageError(mlExperimentPersistence.getPersistenceError());

    });

  }, []);



  const query = searchQuery.trim().toLowerCase();

  const filteredExperiments = useMemo(() => [...experiments]

    .filter((e) => !selectedDatasetId || e.datasetId === selectedDatasetId)

    .filter((e) => !query || [e.name, e.datasetName, modelLabel(e.options.model), e.options.targetColumn].some((v) => v.toLowerCase().includes(query)))

    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()),

  [experiments, selectedDatasetId, query]);



  const selectedExperiment = filteredExperiments.find((e) => e.id === selectedExperimentId) ?? filteredExperiments[0] ?? null;

  const metrics = selectedExperiment ? getMetrics(selectedExperiment) : [];

  const uniqueDatasets = useMemo(() => datasets.filter((dataset) => dataset.status === "ready").map((dataset) => ({
    id: dataset.id,
    name: dataset.name,
    columns: dataset.columns.length,
  })), [datasets]);

  useEffect(() => {
    if (selectedExperimentId && !filteredExperiments.some((experiment) => experiment.id === selectedExperimentId)) {
      setSelectedExperimentId(filteredExperiments[0]?.id ?? null);
    }
  }, [filteredExperiments, selectedExperimentId]);


  const predictionRecords = selectedExperiment?.result.predictions ?? [];

  const predictionCounts = useMemo(() => {

    const counts = new Map<string, number>();

    predictionRecords.forEach((p) => counts.set(String(p.predicted), (counts.get(String(p.predicted)) ?? 0) + 1));

    return [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0]));

  }, [predictionRecords]);

  const actualCounts = useMemo(() => {

    const counts = new Map<string, number>();

    predictionRecords.forEach((p) => counts.set(String(p.actual), (counts.get(String(p.actual)) ?? 0) + 1));

    return [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0]));

  }, [predictionRecords]);



  const rowCount = selectedExperiment

    ? selectedExperiment.result.trainRows + selectedExperiment.result.testRows + selectedExperiment.result.validationRows

    : 0;

  const metricByName = (name: string) => metrics.find((m) => m.label === name)?.value ?? null;

  const workspacePredictionCount = experiments.reduce(
    (total, experiment) => total + (experiment.finalTestEvaluation?.total ?? experiment.result.predictions.length),
    0,
  );

  const workspaceDatasetCount = new Set(experiments.map((experiment) => experiment.datasetId)).size;

  const workspaceMetricCards: Array<{ metric: Metric; value: string; footnote: string }> = [
    {
      metric: { label: "Completed Experiments", value: experiments.length, color: "purple" },
      value: experiments.length.toLocaleString(),
      footnote: "Saved training runs",
    },
    {
      metric: { label: "Saved Configurations", value: savedModels.length, color: "cyan" },
      value: savedModels.length.toLocaleString(),
      footnote: "Reusable model setups",
    },
    {
      metric: { label: "Datasets Used", value: workspaceDatasetCount, color: "blue" },
      value: workspaceDatasetCount.toLocaleString(),
      footnote: "Across saved experiments",
    },
    {
      metric: { label: "Evaluated Predictions", value: workspacePredictionCount, color: "green" },
      value: workspacePredictionCount.toLocaleString(),
      footnote: "Held-out prediction records",
    },
  ];

  const latestSavedModels = [...savedModels]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 4);

  const recentWorkspaceActivity = [
    ...experiments.map((experiment) => ({
      id: `experiment:${experiment.id}`,
      type: "experiment" as const,
      recordId: experiment.id,
      title: experiment.name,
      description: `${modelLabel(experiment.options.model)} · ${experiment.datasetName}`,
      updatedAt: experiment.updatedAt,
    })),
    ...savedModels.map((model) => ({
      id: `model:${model.id}`,
      type: "model" as const,
      recordId: model.id,
      title: model.name,
      description: `${modelLabel(model.options.model)} configuration · ${model.datasetName}`,
      updatedAt: model.updatedAt,
    })),
  ]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 6);

  const datasetName = selectedDatasetId
    ? uniqueDatasets.find((dataset) => dataset.id === selectedDatasetId)?.name ?? selectedExperiment?.datasetName ?? "Dataset unavailable"
    : "All datasets";

  const modelName = selectedExperiment ? `${modelLabel(selectedExperiment.options.model)} — ${selectedExperiment.name}` : "No experiment selected";

  const classification = selectedExperiment?.options.task === "classification";

  const comparisonRows = filteredExperiments.slice(0, 5);

  const activity = [...experiments].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());



  const changeTab = (tab: Tab) => setActiveTab(tab);

  const dispatchWorkbenchRequest = (
    type: "experiment" | "model",
    id: string,
    datasetId: string | null,
  ) => {
    if (typeof window === "undefined") return;

    navigationRequestId.current += 1;

    window.dispatchEvent(
      new CustomEvent("hackersharbor:ml-open-workbench", {
        detail: {
          type,
          id,
          datasetId,
          requestId: navigationRequestId.current,
        },
      }),
    );
  };

  const openExperiment = (id: string) => {
    setSelectedExperimentId(id);

    if (onOpenExperiment) {
      onOpenExperiment(id);
      return;
    }

    const experiment = experiments.find((item) => item.id === id);
    dispatchWorkbenchRequest("experiment", id, experiment?.datasetId ?? null);
  };

  const openModel = (id: string) => {
    if (onOpenModel) {
      onOpenModel(id);
      return;
    }

    const model = savedModels.find((item) => item.id === id);
    dispatchWorkbenchRequest("model", id, model?.datasetId ?? null);
  };



  return <div className={styles.dashboard}>

    <header className={styles.appTopbar}>

      <div className={styles.logoArea}><span className={styles.logoMark}><Layers3 size={19}/></span><span><b>HackersHarbor</b><small>Learn · Build · Analyze</small></span></div>

      <div className={styles.topCrumb}>Dock Studio <ChevronRight size={13}/> <b>Machine Learning</b></div>

      <div className={styles.topSearch}><Search size={16}/><input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search datasets, experiments, models..."/><kbd>Ctrl K</kbd></div>

      <button className={styles.topIcon} aria-label="Toggle appearance"><Moon size={17}/></button>

      <button className={styles.topIcon} aria-label="Notifications"><Bell size={17}/></button>

      <button className={styles.topIcon} aria-label="Help"><CircleHelp size={17}/></button>

      <span className={styles.avatar}>PK</span>

    </header>



    <div className={styles.shell}>

      <aside className={styles.dockSidebar}>

        <nav className={styles.dockNav}>

          {dockNavigation.filter((n) => n.group === "main").map((item) => {

            const Icon = item.icon;

            return <button key={item.label} className={`${styles.dockNavItem} ${item.label === "Dock Studio" ? styles.dockStudioActive : ""}`}><Icon size={17}/><span>{item.label}</span></button>;

          })}

          <div className={styles.navDivider}><span>ANALYTICS</span></div>

          {dockNavigation.filter((n) => n.group === "analytics").map((item) => {

            const Icon = item.icon;

            return <button key={item.label} className={`${styles.dockNavItem} ${item.label === "Machine Learning" ? styles.dockNavActive : ""}`}><Icon size={17}/><span>{item.label}</span></button>;

          })}

          <div className={styles.navDivider}><span>WORKSPACE</span></div>

          {dockNavigation.filter((n) => n.group === "workspace").map((item) => {

            const Icon = item.icon;

            return <button key={item.label} className={styles.dockNavItem} onClick={() => item.label === "Model Library" ? changeTab("models") : item.label === "Experiment History" ? changeTab("history") : changeTab("training")}><Icon size={17}/><span>{item.label}</span></button>;

          })}

          <div className={styles.navDivider}/>

          {dockNavigation.filter((n) => n.group === "bottom").map((item) => {

            const Icon = item.icon;

            return <button key={item.label} className={styles.dockNavItem}><Icon size={17}/><span>{item.label}</span></button>;

          })}

        </nav>

        <div className={styles.navigatorCard}><div><Sparkles size={19}/><b>The Navigator</b></div><p>Your AI learning assistant in Dock Studio</p><button aria-label="Open The Navigator"><ChevronRight size={18}/></button></div>

      </aside>



      <main className={styles.main}>

        <div className={styles.pageHead}>

          <div className={styles.titleBlock}><span className={styles.titleIcon}><BrainCircuit size={26}/></span><div>

            <h1>{activeTab === "overview" ? <>Machine Learning <em>Workbench</em></> : titles[activeTab]}</h1>

            <p>{descriptions[activeTab]}</p>

          </div></div>

          <div className={styles.headControls}>

            <div className={styles.selectWrap}>

              <button className={styles.selectButton} onClick={() => { setDatasetMenuOpen(!datasetMenuOpen); setExperimentMenuOpen(false); }}>

                <Layers3 size={21}/><span><small>Dataset</small><b>{datasetName}</b></span><ChevronDown size={15}/>

              </button>

              {datasetMenuOpen && <div className={styles.dropdown}>

                <button onClick={() => { onDatasetChange?.(null); setDatasetMenuOpen(false); }}>All datasets</button>

                {uniqueDatasets.map((d) => <button key={d.id} onClick={() => { onDatasetChange?.(d.id); setDatasetMenuOpen(false); }}>{d.name}</button>)}

              </div>}

            </div>

            <div className={styles.selectWrap}>

              <button className={styles.selectButton} onClick={() => { setExperimentMenuOpen(!experimentMenuOpen); setDatasetMenuOpen(false); }}>

                <FlaskConical size={21}/><span><small>Experiment</small><b>{modelName}</b></span><ChevronDown size={15}/>

              </button>

              {experimentMenuOpen && <div className={styles.dropdown}>

                {filteredExperiments.map((e) => <button key={e.id} onClick={() => { setSelectedExperimentId(e.id); setExperimentMenuOpen(false); }}>{modelLabel(e.options.model)} — {e.name}</button>)}

              </div>}

            </div>

            <button className={styles.newExperiment} onClick={() => changeTab("training")}><Play size={17} fill="currentColor"/>New Experiment</button>

          </div>

        </div>



        <nav className={styles.tabs} aria-label="Machine learning workspace tabs">

          {tabs.map((tab) => <button key={tab.id} className={activeTab === tab.id ? styles.tabActive : ""} onClick={() => changeTab(tab.id)}>{tab.label}</button>)}

        </nav>



        {storageError && <div className={styles.errorNotice}><AlertCircle size={15}/>{storageError}</div>}



        {activeTab === "overview" && <>

          <div className={styles.metricGrid}>
            {workspaceMetricCards.map(({ metric, value, footnote }, index) => (
              <MetricCard
                key={metric.label}
                metric={metric}
                value={value}
                footnote={footnote}
                index={index}
                history={[]}
              />
            ))}
          </div>



          <div className={styles.analyticsRow}>

            <Panel title="Model Performance Trend" icon={TrendingUp} className={styles.trendPanel}><TrendChart experiments={filteredExperiments}/></Panel>

            <Panel title="ROC Curve" icon={Waves} className={styles.rocPanel}>

              <RocChart experiment={selectedExperiment}/>

            </Panel>

            <Panel title="Confusion Matrix" icon={Target} className={styles.confusionPanel}><ConfusionMatrix experiment={selectedExperiment}/></Panel>

            <Panel title="Feature Importance" icon={BarChart3} className={styles.featurePanel}><FeatureBars experiment={selectedExperiment}/></Panel>

          </div>



          <div className={styles.lowerRow}>

            <Panel title="Dataset Overview" icon={Layers3} className={styles.datasetPanel} action={<button className={styles.smallAction} onClick={() => changeTab("features")}>View Dataset <ChevronRight size={13}/></button>}>

              <div className={styles.datasetStats}>

                <div><small>Rows</small><b>{rowCount ? rowCount.toLocaleString() : "—"}</b></div>

                <div><small>Columns</small><b>{selectedExperiment ? selectedExperiment.options.featureColumns.length + 1 : "—"}</b></div>

                <div><small>Missing Values</small><b>{textAt(selectedExperiment?.result, "missingValueRate") ?? "—"}</b></div>

                <div><small>Duplicates</small><b>{textAt(selectedExperiment?.result, "duplicateRate") ?? "—"}</b></div>

              </div>

              <div className={styles.datasetFeatureStrip}>{(selectedExperiment?.options.featureColumns ?? []).slice(0, 9).map((f, i) => <span key={f} style={{ height: "24px" }} title={f}/>)}</div>

              <div className={styles.datasetAxis}>{selectedExperiment?.options.targetColumn ?? "Target"} · {selectedExperiment?.options.featureColumns.length ?? 0} features</div>

            </Panel>

            <Panel title="Prediction Distribution" icon={Target} className={styles.predictionPanel}>

              <div className={styles.distributionGrid}>

                <Donut title="Predicted Distribution" values={predictionCounts.map(([, v]) => v)} labels={predictionCounts.map(([k]) => `Class ${k}`)} center={`${predictionRecords.length}`} />

                <Donut title="Actual Distribution" values={actualCounts.map(([, v]) => v)} labels={actualCounts.map(([k]) => `Class ${k}`)} center={`${predictionRecords.length}`} />

              </div>

            </Panel>

            <Panel title="Model Insights" icon={Sparkles} className={styles.insightsPanel} action={<span className={styles.aiBadge}>Saved Metrics</span>}>

              {selectedExperiment ? <ul className={styles.insightList}>

                <li><Check size={14}/><span>{classification ? `The model recorded ${metricText(metricByName("Accuracy"), true)} accuracy.` : `The model recorded an R² score of ${metricText(metricByName("R² Score"))}.`}</span></li>

                <li><Check size={14}/><span>{selectedExperiment.options.featureColumns.length} feature columns were used to train this model.</span></li>

                <li><Check size={14}/><span>Training used {selectedExperiment.result.trainRows.toLocaleString()} rows with {selectedExperiment.result.testRows.toLocaleString()} test rows.</span></li>

                <li><Check size={14}/><span>Review the evaluation and feature panels before using this model for new predictions.</span></li>

              </ul> : <EmptyState title="No model insights yet" description="Complete an experiment to see observations based on its recorded results." icon={Sparkles}/>}

            </Panel>

          </div>



          <div className={styles.bottomRow}>

            <Panel title="Experiment History" icon={FlaskConical} className={styles.historyPanel} action={<button className={styles.smallAction} onClick={() => changeTab("history")}>View All <ChevronRight size={13}/></button>}>

              {comparisonRows.length ? <div className={styles.tableScroll}><table className={styles.historyTable}><thead><tr><th>#</th><th>Model</th><th>Accuracy</th><th>F1 Score</th><th>ROC AUC</th><th>Date</th><th>Status</th></tr></thead><tbody>

                {comparisonRows.map((e, i) => <tr key={e.id} onClick={() => openExperiment(e.id)} className={e.id === selectedExperiment?.id ? styles.selectedRow : ""}>

                  <td>#{filteredExperiments.length - i}</td><td>{modelLabel(e.options.model)}</td><td>{metricText(numberAt(e.finalTestEvaluation, "accuracy") ?? numberAt(e.result.metrics, "accuracy"), true)}</td><td>{metricText(numberAt(e.finalTestEvaluation, "f1Score") ?? numberAt(e.result.metrics, "f1Score") ?? numberAt(e.result.metrics, "f1"))}</td><td>{metricText(numberAt(e.finalTestEvaluation, "rocAuc") ?? numberAt(e.result.metrics, "rocAuc") ?? numberAt(e.result.metrics, "auc"))}</td><td>{formatDate(e.updatedAt, true)}</td><td><span className={styles.successStatus}>Success</span></td>

                </tr>)}

              </tbody></table></div> : <EmptyState title="No experiments saved" description="Completed training runs will appear in this history." icon={History}/>}

            </Panel>

            <Panel title="Model Comparison" icon={SlidersHorizontal} className={styles.comparePanel}>

              {comparisonRows.length ? <div className={styles.compareChart}>

                <div className={styles.compareLegend}><span><i className={styles.purpleDot}/>Accuracy</span><span><i className={styles.cyanDot}/>F1 Score</span><span><i className={styles.pinkDot}/>ROC AUC</span></div>

                <div className={styles.compareBars}>{comparisonRows.slice(0, 4).map((e) => {

                  const vals = [numberAt(e.finalTestEvaluation, "accuracy") ?? numberAt(e.result.metrics, "accuracy"), numberAt(e.finalTestEvaluation, "f1Score") ?? numberAt(e.result.metrics, "f1Score") ?? numberAt(e.result.metrics, "f1"), numberAt(e.finalTestEvaluation, "rocAuc") ?? numberAt(e.result.metrics, "rocAuc") ?? numberAt(e.result.metrics, "auc")];

                  return <div className={styles.compareGroup} key={e.id}>{vals.map((v, i) => <span key={i} className={[styles.purpleBar, styles.cyanBar, styles.pinkBar][i]} style={{ height: `${Math.max(2, (v ?? 0) * 100)}%` }} title={v === null ? "Not recorded" : metricText(v)}/>)}<small>{modelLabel(e.options.model).replace(" ", "\n")}</small></div>;

                })}</div>

              </div> : <EmptyState title="Nothing to compare" description="Save multiple experiment runs to compare model metrics." icon={SlidersHorizontal}/>}

            </Panel>

          </div>

          <div className={styles.bottomRow}>
            <Panel
              title="Recent Workspace Activity"
              icon={Activity}
              className={styles.historyPanel}
              action={<span className={styles.aiBadge}>{recentWorkspaceActivity.length} recent</span>}
            >
              {recentWorkspaceActivity.length ? (
                <div className={styles.historyList}>
                  {recentWorkspaceActivity.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => item.type === "experiment" ? openExperiment(item.recordId) : openModel(item.recordId)}
                    >
                      <span className={styles.historyIcon}>
                        {item.type === "experiment" ? <FlaskConical size={15} /> : <Layers3 size={15} />}
                      </span>
                      <span>
                        <b>{item.title}</b>
                        <small>{item.description}</small>
                      </span>
                      <time>{formatDate(item.updatedAt, true)}</time>
                      <ChevronRight size={15} />
                    </button>
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="No workspace activity yet"
                  description="Completed experiments and saved model configurations will appear here."
                  icon={Activity}
                />
              )}
            </Panel>

            <Panel
              title="Model Library Snapshot"
              icon={Layers3}
              className={styles.comparePanel}
              action={<button className={styles.smallAction} type="button" onClick={() => changeTab("models")}>View Library <ChevronRight size={13} /></button>}
            >
              {latestSavedModels.length ? (
                <div className={styles.historyList}>
                  {latestSavedModels.map((model) => (
                    <button key={model.id} type="button" onClick={() => openModel(model.id)}>
                      <span className={styles.historyIcon}><Layers3 size={15} /></span>
                      <span>
                        <b>{model.name}</b>
                        <small>{modelLabel(model.options.model)} · {model.options.task} · {model.datasetName}</small>
                      </span>
                      <time>{formatDate(model.updatedAt, true)}</time>
                      <ChevronRight size={15} />
                    </button>
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="Your model library is empty"
                  description="Save a reusable configuration in the Machine Learning Workbench to see it here."
                  icon={Layers3}
                />
              )}
            </Panel>
          </div>

        </>}



        {activeTab === "training" && <div className={styles.tabContentGrid}>

          <Panel title="Selected training configuration" icon={FlaskConical}>

            {selectedExperiment ? <div className={styles.detailGrid}>

              <div><small>Model</small><b>{modelLabel(selectedExperiment.options.model)}</b></div><div><small>Task</small><b>{selectedExperiment.options.task}</b></div>

              <div><small>Dataset</small><b>{selectedExperiment.datasetName}</b></div><div><small>Target column</small><b>{selectedExperiment.options.targetColumn}</b></div>

              <div><small>Training rows</small><b>{selectedExperiment.result.trainRows.toLocaleString()}</b></div><div><small>Test rows</small><b>{selectedExperiment.result.testRows.toLocaleString()}</b></div>

              <div><small>Validation rows</small><b>{selectedExperiment.result.validationRows.toLocaleString()}</b></div><div><small>Features</small><b>{selectedExperiment.options.featureColumns.length}</b></div>

            </div> : <EmptyState title="No training run selected" description="Select a saved experiment or train a model from the ML workbench." icon={FlaskConical}/>}

          </Panel>

          <Panel title="Feature columns" icon={SlidersHorizontal}>

            {selectedExperiment?.options.featureColumns.length ? <div className={styles.featureChips}>{selectedExperiment.options.featureColumns.map((f) => <span key={f}>{f}</span>)}</div> : <EmptyState title="No feature columns" description="Feature selections are shown when an experiment is available." icon={Database}/>}

          </Panel>

        </div>}



        {activeTab === "evaluation" && <div className={styles.tabContentGrid}>

          <Panel title="Evaluation metrics" icon={Gauge}>

            {metrics.length ? <div className={styles.evaluationGrid}>{metrics.map((m) => <div key={m.label}><small>{m.label}</small><strong>{metricText(m.value, m.label === "Accuracy")}</strong></div>)}</div> : <EmptyState title="No evaluation metrics" description="Complete a training run to populate evaluation results." icon={Gauge}/>}

          </Panel>

          <Panel title="Confusion matrix" icon={Target}><ConfusionMatrix experiment={selectedExperiment}/></Panel>

        </div>}



        {activeTab === "roc" && <Panel title="ROC analysis" icon={Waves}>
          <RocChart experiment={selectedExperiment}/>
          {metricByName("ROC AUC") !== null && <div className={styles.rocAucSummary}><small>Recorded ROC AUC</small><strong>{metricText(metricByName("ROC AUC"))}</strong></div>}
        </Panel>}


        {activeTab === "features" && <div className={styles.tabContentGrid}>

          <Panel title="Feature importance" icon={BarChart3}><FeatureBars experiment={selectedExperiment}/></Panel>

          <Panel title="Selected feature columns" icon={Database}>{selectedExperiment?.options.featureColumns.length ? <div className={styles.featureChips}>{selectedExperiment.options.featureColumns.map((f) => <span key={f}>{f}</span>)}</div> : <EmptyState title="No features available" description="Select an experiment to inspect its input columns." icon={Database}/>}</Panel>

        </div>}



        {activeTab === "comparison" && <Panel title="Compare saved experiments" icon={SlidersHorizontal}>

          {filteredExperiments.length ? <div className={styles.tableScroll}><table className={styles.historyTable}><thead><tr><th>Experiment</th><th>Model</th><th>Dataset</th><th>Accuracy / R²</th><th>Precision</th><th>Recall</th><th>F1</th><th>AUC</th></tr></thead><tbody>

            {filteredExperiments.map((e) => <tr key={e.id} onClick={() => openExperiment(e.id)}><td>{e.name}</td><td>{modelLabel(e.options.model)}</td><td>{e.datasetName}</td><td>{metricText(getPrimaryMetric(e), e.options.task === "classification")}</td><td>{metricText(numberAt(e.result.metrics, "precision"))}</td><td>{metricText(numberAt(e.result.metrics, "recall"))}</td><td>{metricText(numberAt(e.result.metrics, "f1Score") ?? numberAt(e.result.metrics, "f1"))}</td><td>{metricText(numberAt(e.result.metrics, "rocAuc") ?? numberAt(e.result.metrics, "auc"))}</td></tr>)}

          </tbody></table></div> : <EmptyState title="No experiments to compare" description="Completed runs will be listed here." icon={SlidersHorizontal}/>}

        </Panel>}



        {activeTab === "history" && <Panel title="All experiment runs" icon={History}>

          {activity.length ? <div className={styles.historyList}>{activity.map((e) => <button key={e.id} onClick={() => openExperiment(e.id)}>

            <span className={styles.historyIcon}><Check size={15}/></span><span><b>{e.name}</b><small>{modelLabel(e.options.model)} · {e.datasetName}</small></span><time>{formatDate(e.updatedAt)}</time><ChevronRight size={15}/>

          </button>)}</div> : <EmptyState title="No experiment history" description="Your completed training runs will appear here." icon={History}/>}

        </Panel>}



        {activeTab === "models" && <Panel title="Saved model configurations" icon={Layers3}>
          {savedModels.length ? <div className={styles.historyList}>{savedModels
            .slice()
            .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
            .map((model) => <button key={model.id} onClick={() => openModel(model.id)}>
              <span className={styles.historyIcon}><Layers3 size={15}/></span>
              <span><b>{model.name}</b><small>{modelLabel(model.options.model)} · {model.options.task} · {model.datasetName}</small></span>
              <time>{formatDate(model.updatedAt, true)}</time>
              <ChevronRight size={15}/>
            </button>)}</div> : <EmptyState title="No saved models yet" description="Save a model configuration from the Machine Learning Workbench. Your reusable configurations will appear here." icon={Layers3}/>}
        </Panel>}

        <footer className={styles.footer}><span>HACKERSHARBOR · MACHINE LEARNING</span><span><ShieldCheck size={12}/> Experiment data from your workspace library</span></footer>

      </main>

    </div>

  </div>;

}
