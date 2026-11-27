"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import {

  BrainCircuit,

  ChartNoAxesCombined,

  CircleAlert,

  Database,

  Play,

  RotateCcw,
  History,
  Save,
  Trash2,
  FolderOpen,
  Search,
  SlidersHorizontal,
  Activity,
  CheckCircle2,

} from "lucide-react";

import { useDatasets } from "../../hooks/useDatasets";

import { datasetRegistry } from "../../services/datasets/DatasetRegistry";

import type {

  MLClassificationMetrics,

  MLDataRow,
  MLModel,
  MLRegressionMetrics,

  MLTask,

  MLTrainingResult,
  MLPrediction,
  MLModelComparisonSummary,
  MLOneVsRestROCAnalysis,
  MLExperimentRecord,
  MLSavedModelConfiguration,

} from "./machine-learning.types";

import {

  countUsableRows,
  compareModels,

  formatMetric,

  getNumericColumns,

  inspectFeatures,

  trainModel,

} from "./machine-learning.utils";

import { mlExperimentPersistence } from "./machine-learning.persistence";

import styles from "./machine-learning.module.css";

type WorkbenchSelectionRequest = {
  type: "experiment" | "model";
  id: string;
  requestId: number;
};

interface MachineLearningWorkbenchProps {
  selectionRequest?: WorkbenchSelectionRequest | null;
}

export default function MachineLearningWorkbench({
  selectionRequest = null,
}: MachineLearningWorkbenchProps) {

  const { datasets } = useDatasets();

  const availableDatasets = useMemo(
    () => datasets.filter((dataset) => dataset.status === "ready"),
    [datasets],
  );

  const [datasetId, setDatasetId] = useState("");

  const [targetColumn, setTargetColumn] = useState("");

  const [featureColumns, setFeatureColumns] = useState<string[]>([]);

  const [task, setTask] = useState<MLTask>("regression");
  const [model, setModel] = useState<MLModel>("linear-regression");

  const [testSize, setTestSize] = useState(0.2);

  const [neighbors, setNeighbors] = useState(5);

  const [result, setResult] = useState<MLTrainingResult | null>(null);
  const [classificationThreshold, setClassificationThreshold] = useState(0.5);
  const [committedThreshold, setCommittedThreshold] = useState<number | null>(null);

  const [comparison, setComparison] = useState<MLModelComparisonSummary | null>(null);

  const [isComparing, setIsComparing] = useState(false);

  const [error, setError] = useState("");

  const [isTraining, setIsTraining] = useState(false);
  const [experiments, setExperiments] = useState<MLExperimentRecord[]>([]);
  const [savedModels, setSavedModels] = useState<MLSavedModelConfiguration[]>([]);
  const [storageError, setStorageError] = useState<string | null>(null);
  const [activeExperimentId, setActiveExperimentId] = useState<string | null>(null);
  const [librarySearch, setLibrarySearch] = useState("");
  const [libraryFilter, setLibraryFilter] = useState<"all" | "classification" | "regression">("all");
  const [modelLibrarySearch, setModelLibrarySearch] = useState("");
  const [modelLibraryFilter, setModelLibraryFilter] = useState<"all" | "classification" | "regression">("all");

  useEffect(() => {
    const initialStore = mlExperimentPersistence.hydrate();
    setExperiments(initialStore.experiments);
    setSavedModels(initialStore.savedModels);
    setStorageError(mlExperimentPersistence.getPersistenceError());

    return mlExperimentPersistence.subscribe((store) => {
      setExperiments(store.experiments);
      setSavedModels(store.savedModels);
      setStorageError(mlExperimentPersistence.getPersistenceError());
    });
  }, []);

  const filteredExperiments = useMemo(() => {
    const query = librarySearch.trim().toLowerCase();
    return [...experiments]
      .filter((experiment) => libraryFilter === "all" || experiment.options.task === libraryFilter)
      .filter((experiment) => {
        if (!query) return true;
        return [
          experiment.name,
          experiment.datasetName,
          getModelLabel(experiment.options.model),
          experiment.options.targetColumn,
          experiment.options.task,
        ].some((value) => value.toLowerCase().includes(query));
      })
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }, [experiments, librarySearch, libraryFilter]);

  const filteredSavedModels = useMemo(() => {
    const query = modelLibrarySearch.trim().toLowerCase();

    return [...savedModels]
      .filter((configuration) =>
        modelLibraryFilter === "all" ||
        configuration.options.task === modelLibraryFilter,
      )
      .filter((configuration) => {
        if (!query) return true;

        return [
          configuration.name,
          configuration.description,
          configuration.datasetName,
          getModelLabel(configuration.options.model),
          configuration.options.targetColumn,
          configuration.options.task,
          ...configuration.options.featureColumns,
        ].some((value) => value.toLowerCase().includes(query));
      })
      .sort((a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
      );
  }, [savedModels, modelLibrarySearch, modelLibraryFilter]);

  const selectedDataset = availableDatasets.find(
    (dataset) => dataset.id === datasetId,
  );

  // Dataset loading is asynchronous. Select the first ready dataset once it
  // arrives, and recover if the currently selected dataset is removed.
  useEffect(() => {
    if (availableDatasets.length === 0) return;

    const selectionStillExists = availableDatasets.some(
      (dataset) => dataset.id === datasetId,
    );

    if (!selectionStillExists) {
      const nextDataset = availableDatasets[0];
      setDatasetId(nextDataset.id);
      setTargetColumn("");
      setFeatureColumns([]);
      setResult(null);
      setComparison(null);
      setCommittedThreshold(null);
      setActiveExperimentId(null);
      setError("");
    }
  }, [availableDatasets, datasetId]);

  const rows = useMemo(

    () =>

      datasetId

        ? (datasetRegistry.getRows(datasetId) ?? []) as MLDataRow[]

        : [],

    [datasetId, datasets],

  );

  const columns = selectedDataset?.columns.map(

    (column) => column.name,

  ) ?? [];

  const numericColumns = useMemo(

    () => getNumericColumns(rows, columns),

    [rows, columns.join("|")],

  );

  const features = useMemo(

    () => inspectFeatures(rows, columns, targetColumn),

    [rows, columns.join("|"), targetColumn],

  );

  const usableRows = useMemo(
    () => countUsableRows(rows, featureColumns, targetColumn, task),
    [rows, featureColumns, targetColumn, task],
  );

  function changeDataset(nextId: string) {

    setDatasetId(nextId);

    setTargetColumn("");

    setFeatureColumns([]);

    setResult(null);
    setComparison(null);
    setCommittedThreshold(null);
    setActiveExperimentId(null);

    setError("");

  }

  function changeTarget(nextTarget: string) {

    setTargetColumn(nextTarget);

    setFeatureColumns([]);

    setResult(null);
    setComparison(null);
    setCommittedThreshold(null);
    setActiveExperimentId(null);

    setError("");

  }

  function toggleFeature(name: string) {

    setFeatureColumns((current) =>

      current.includes(name)

        ? current.filter((item) => item !== name)

        : [...current, name],

    );

    setResult(null);
    setComparison(null);
    setCommittedThreshold(null);
    setActiveExperimentId(null);

    setError("");

  }

  function runTraining() {
    if (isTraining || isComparing) return;

    setError("");

    setResult(null);
    setComparison(null);
    setClassificationThreshold(0.5);
    setCommittedThreshold(null);

    if (!datasetId || rows.length === 0) {

      setError("Choose a dataset containing imported rows.");

      return;

    }

    if (!targetColumn) {

      setError("Choose the target column.");

      return;

    }

    if (featureColumns.length === 0) {

      setError("Choose at least one feature column.");

      return;

    }

    setIsTraining(true);
    setActiveExperimentId(null);

    try {

      const trained = trainModel({

        rows,

        targetColumn,

        featureColumns,

        task,
        model,
        testSize,

        neighbors,

      });

      setResult(trained);

      const now = new Date().toISOString();
      const experiment: MLExperimentRecord = {
        id: createMLRecordId(),
        name: `${getModelLabel(model)} · ${new Date(now).toLocaleString()}`,
        createdAt: now,
        updatedAt: now,
        datasetId,
        datasetName: selectedDataset?.name ?? datasetId,
        options: {
          datasetId,
          targetColumn,
          featureColumns: [...featureColumns],
          task,
          model,
          testSize,
          neighbors,
        },
        result: trained,
        committedThreshold: null,
        finalTestEvaluation: null,
      };

      setActiveExperimentId(experiment.id);
      if (!mlExperimentPersistence.saveExperiment(experiment)) {
        setError(
          mlExperimentPersistence.getPersistenceError() ??
            "The model trained successfully, but its experiment could not be saved.",
        );
      }

    } catch (trainingError) {

      setError(

        trainingError instanceof Error

          ? trainingError.message

          : "Training could not be completed.",

      );

    } finally {

      setIsTraining(false);

    }

  }

  function runModelComparison() {
    if (isTraining || isComparing) return;

    setError("");
    setComparison(null);

    if (!datasetId || rows.length === 0) {
      setError("Choose a dataset containing imported rows.");
      return;
    }
    if (!targetColumn) {
      setError("Choose the target column.");
      return;
    }
    if (featureColumns.length === 0) {
      setError("Choose at least one feature column.");
      return;
    }

    setIsComparing(true);
    try {
      const summary = compareModels({
        rows,
        targetColumn,
        featureColumns,
        task,
        neighbors,
        testSize,
      });
      setComparison(summary);
    } catch (comparisonError) {
      setError(
        comparisonError instanceof Error
          ? comparisonError.message
          : "Model comparison could not be completed.",
      );
    } finally {
      setIsComparing(false);
    }
  }

  function updateActiveExperiment(
    updates: Partial<Pick<MLExperimentRecord, "committedThreshold" | "finalTestEvaluation" | "name">>,
  ): boolean {
    if (!activeExperimentId) {
      setError("This result is not linked to a saved experiment. The evaluation is available in this session but cannot be added to experiment history.");
      return false;
    }

    const existing = mlExperimentPersistence.getExperimentById(activeExperimentId);
    if (!existing) {
      setError("The active experiment could not be found in workspace history. The evaluation is available in this session but was not saved.");
      setActiveExperimentId(null);
      return false;
    }

    const saved = mlExperimentPersistence.saveExperiment({
      ...existing,
      ...updates,
      updatedAt: new Date().toISOString(),
    });

    if (!saved) {
      setError(
        mlExperimentPersistence.getPersistenceError() ??
          "The evaluation was calculated, but the experiment update could not be saved.",
      );
    }

    return saved;
  }

  function saveCurrentConfiguration() {
    if (!datasetId || !targetColumn || featureColumns.length === 0) return;

    const suggestedName = `${getModelLabel(model)} configuration`;
    const name = window.prompt("Name this saved model configuration:", suggestedName);
    if (!name?.trim()) return;

    const now = new Date().toISOString();
    const configuration: MLSavedModelConfiguration = {
      id: createMLRecordId(),
      name: name.trim(),
      description: `${task === "classification" ? "Classification" : "Regression"} · target: ${targetColumn}`,
      createdAt: now,
      updatedAt: now,
      datasetId,
      datasetName: selectedDataset?.name ?? datasetId,
      options: {
        datasetId,
        targetColumn,
        featureColumns: [...featureColumns],
        task,
        model,
        testSize,
        neighbors,
      },
      sourceExperimentId: activeExperimentId,
      committedThreshold,
    };

    if (!mlExperimentPersistence.saveModelConfiguration(configuration)) {
      setError(
        mlExperimentPersistence.getPersistenceError() ??
          "Unable to save this model configuration.",
      );
    }
  }

  function loadExperiment(experiment: MLExperimentRecord) {
    const targetDataset = availableDatasets.find(
      (dataset) => dataset.id === experiment.options.datasetId,
    );

    if (!targetDataset) {
      setError(
        `The dataset “${experiment.datasetName}” is not currently available. Import it in Data Explorer before loading this experiment.`,
      );
      return;
    }

    setDatasetId(experiment.options.datasetId);
    setTargetColumn(experiment.options.targetColumn);
    setFeatureColumns([...experiment.options.featureColumns]);
    setTask(experiment.options.task);
    setModel(experiment.options.model);
    setTestSize(experiment.options.testSize);
    setNeighbors(experiment.options.neighbors);
    setResult(experiment.result);
    setClassificationThreshold(experiment.committedThreshold ?? 0.5);
    setCommittedThreshold(experiment.committedThreshold);
    setActiveExperimentId(experiment.id);
    setComparison(null);
    setError("");
  }

  function loadSavedConfiguration(configuration: MLSavedModelConfiguration) {
    const targetDataset = availableDatasets.find(
      (dataset) => dataset.id === configuration.options.datasetId,
    );

    if (!targetDataset) {
      setError(
        `The dataset “${configuration.datasetName}” is not currently available. Import it in Data Explorer before loading this configuration.`,
      );
      return;
    }

    setDatasetId(configuration.options.datasetId);
    setTargetColumn(configuration.options.targetColumn);
    setFeatureColumns([...configuration.options.featureColumns]);
    setTask(configuration.options.task);
    setModel(configuration.options.model);
    setTestSize(configuration.options.testSize);
    setNeighbors(configuration.options.neighbors);
    setResult(null);
    setComparison(null);
    setClassificationThreshold(0.5);
    setCommittedThreshold(null);
    setActiveExperimentId(null);
    setError("");
  }

  // Dashboard selections arrive through the Dock Studio parent. Resolve them
  // only after persistence has hydrated and the referenced dataset is ready.
  const handledSelectionRequestId = useRef<number | null>(null);

  useEffect(() => {
    if (!selectionRequest || availableDatasets.length === 0) return;

    if (handledSelectionRequestId.current === selectionRequest.requestId) {
      return;
    }

    if (selectionRequest.type === "experiment") {
      const experiment = experiments.find(
        (item) => item.id === selectionRequest.id,
      );

      if (!experiment) return;

      const datasetIsReady = availableDatasets.some(
        (dataset) => dataset.id === experiment.options.datasetId,
      );

      if (!datasetIsReady) {
        loadExperiment(experiment);
        handledSelectionRequestId.current = selectionRequest.requestId;
        return;
      }

      loadExperiment(experiment);
      handledSelectionRequestId.current = selectionRequest.requestId;
      return;
    }

    const configuration = savedModels.find(
      (item) => item.id === selectionRequest.id,
    );

    if (!configuration) return;

    const datasetIsReady = availableDatasets.some(
      (dataset) => dataset.id === configuration.options.datasetId,
    );

    if (!datasetIsReady) {
      loadSavedConfiguration(configuration);
      handledSelectionRequestId.current = selectionRequest.requestId;
      return;
    }

    loadSavedConfiguration(configuration);
    handledSelectionRequestId.current = selectionRequest.requestId;
  }, [
    selectionRequest,
    experiments,
    savedModels,
    availableDatasets,
  ]);

  const regression = result?.task === "regression"

    ? result.metrics as MLRegressionMetrics

    : null;

  const classification = result?.task === "classification"

    ? result.metrics as MLClassificationMetrics

    : null;

  const thresholdEvaluation = useMemo(() => {
    if (!classification || !result || classification.labels.length !== 2) return null;

    const validationPredictions = result.validationPredictions ?? [];
    if (validationPredictions.length !== result.validationRows || validationPredictions.length === 0) return null;

    const positiveLabel = [...classification.labels].sort((a, b) => a.localeCompare(b))[1];
    if (!positiveLabel) return null;

    return evaluateBinaryThreshold(validationPredictions, classification.labels, positiveLabel, classificationThreshold);
  }, [classification, result, classificationThreshold]);

  const finalTestEvaluation = useMemo(() => {
    if (!classification || !result || committedThreshold === null || classification.labels.length !== 2) return null;

    const testPredictions = result.predictions ?? [];
    if (testPredictions.length !== result.testRows || testPredictions.length === 0) return null;

    const positiveLabel = [...classification.labels].sort((a, b) => a.localeCompare(b))[1];
    if (!positiveLabel) return null;

    return evaluateBinaryThreshold(testPredictions, classification.labels, positiveLabel, committedThreshold);
  }, [classification, result, committedThreshold]);

  return (

    <div className={styles.workbench}>

      <header className={styles.header}>

        <div className={styles.heading}>

          <div className={styles.headingIcon}>

            <BrainCircuit size={20} />

          </div>

          <div>

            <span className={styles.eyebrow}>DOCK ANALYTICS</span>

            <h1>Machine Learning</h1>

            <p>Train models and evaluate their performance on your datasets.</p>

          </div>

        </div>

        <div className={styles.headerStatus}>

          <span className={styles.statusDot} />

          Local model execution

        </div>

      </header>

      {availableDatasets.length === 0 ? (

        <div className={styles.emptyState}>

          <Database size={28} />

          <h2>No datasets available</h2>

          <p>Import a dataset in Data Explorer before starting a model.</p>

        </div>

      ) : (

        <>

          <section className={styles.configuration}>

            <div className={styles.sectionHeading}>

              <div>

                <span className={styles.eyebrow}>MODEL CONFIGURATION</span>

                <h2>Prepare your training run</h2>

              </div>

              <span className={styles.datasetCount}>

                {rows.length.toLocaleString()} rows

              </span>

            </div>

            <div className={styles.formGrid}>

              <label className={styles.field}>

                <span>Dataset</span>

                <select

                  value={datasetId}

                  onChange={(event) => changeDataset(event.target.value)}

                >

                  {availableDatasets.map((dataset) => (

                    <option key={dataset.id} value={dataset.id}>

                      {dataset.name}

                    </option>

                  ))}

                </select>

              </label>

              <label className={styles.field}>

                <span>Learning task</span>

                <select

                  value={task}

                  onChange={(event) => {

                    const nextTask = event.target.value as MLTask;
                    setTask(nextTask);
                    setModel(
                      nextTask === "regression"
                        ? "linear-regression"
                        : "knn-classifier",
                    );
                    setResult(null);
                    setComparison(null);
                    setClassificationThreshold(0.5);
                    setCommittedThreshold(null);
                    setActiveExperimentId(null);

                    setError("");

                  }}

                >

                  <option value="regression">Regression</option>

                  <option value="classification">Classification</option>

                </select>

              </label>

              <label className={styles.field}>
                <span>Algorithm</span>
                <select
                  value={model}
                  onChange={(event) => {
                    setModel(event.target.value as MLModel);
                    setResult(null);
                    setComparison(null);
                    setClassificationThreshold(0.5);
                    setCommittedThreshold(null);
                    setActiveExperimentId(null);
                    setError("");
                  }}
                >
                  {task === "regression" ? (
                    <>
                      <option value="linear-regression">Linear Regression</option>
                      <option value="ridge-regression">Ridge Regression</option>
                      <option value="decision-tree-regressor">Decision Tree Regression</option>
                    </>
                  ) : (
                    <>
                      <option value="knn-classifier">K-Nearest Neighbors</option>
                      <option value="logistic-regression">Logistic Regression</option>
                      <option value="decision-tree-classifier">Decision Tree Classifier</option>
                      <option value="naive-bayes-classifier">Gaussian Naive Bayes</option>
                    </>
                  )}
                </select>
              </label>

              <label className={styles.field}>

                <span>Target column</span>

                <select

                  value={targetColumn}

                  onChange={(event) => changeTarget(event.target.value)}

                >

                  <option value="">Select target</option>

                  {columns.map((column) => (

                    <option key={column} value={column}>

                      {column}

                    </option>

                  ))}

                </select>

              </label>

              <label className={styles.field}>

                <span>Training / test split</span>

                <select

                  value={testSize}

                  onChange={(event) => {

                    setTestSize(Number(event.target.value));

                    setResult(null);
                    setComparison(null);
                    setClassificationThreshold(0.5);
                    setCommittedThreshold(null);
                    setActiveExperimentId(null);
                    setError("");

                  }}

                >

                  <option value={0.1}>90% / 10%</option>

                  <option value={0.2}>80% / 20%</option>

                  <option value={0.25}>75% / 25%</option>

                  <option value={0.3}>70% / 30%</option>

                </select>

              </label>

            </div>

            {task === "classification" && (

              <label className={styles.neighborField}>

                <span>Number of neighbors (K)</span>

                <input

                  type="number"

                  min={1}

                  max={25}

                  value={neighbors}

                  onChange={(event) => {
                    setNeighbors(
                      Math.max(1, Math.min(25, Number(event.target.value) || 1)),
                    );
                    setResult(null);
                    setComparison(null);
                    setClassificationThreshold(0.5);
                    setCommittedThreshold(null);
                    setActiveExperimentId(null);
                    setError("");
                  }}

                />

              </label>

            )}

            <div className={styles.featureSection}>

              <div className={styles.featureHeading}>

                <div>

                  <h3>Feature columns</h3>

                  <p>Choose the numeric columns used by the model.</p>

                </div>

                <span>{featureColumns.length} selected</span>

              </div>

              {features.length === 0 ? (

                <p className={styles.helperText}>

                  Choose a target column to see available features.

                </p>

              ) : (

                <div className={styles.featureGrid}>

                  {features.map((feature) => {

                    const isNumeric = numericColumns.includes(feature.name);

                    return (

                      <label

                        key={feature.name}

                        className={`${styles.featureOption} ${

                          featureColumns.includes(feature.name)

                            ? styles.featureSelected

                            : ""

                        } ${!isNumeric ? styles.featureDisabled : ""}`}

                      >

                        <input

                          type="checkbox"

                          checked={featureColumns.includes(feature.name)}

                          disabled={!isNumeric}

                          onChange={() => toggleFeature(feature.name)}

                        />

                        <span className={styles.featureName}>

                          {feature.name}

                        </span>

                        <span className={styles.featureMeta}>

                          {isNumeric

                            ? `${feature.usableRows.toLocaleString()} numeric`

                            : "Numeric values required"}

                        </span>

                      </label>

                    );

                  })}

                </div>

              )}

            </div>

            <div className={styles.runBar}>

              <div className={styles.runInfo}>

                <span>{featureColumns.length} features</span>

                <span>{usableRows.toLocaleString()} complete rows</span>

              </div>

              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <button
                  type="button"
                  className={styles.runButton}
                  onClick={runTraining}
                  disabled={isTraining || isComparing}
                >
                  <Play size={15} />
                  {isTraining ? "Training..." : "Train model"}
                </button>
                <button
                  type="button"
                  className={styles.runButton}
                  onClick={runModelComparison}
                  disabled={isTraining || isComparing}
                  style={{ background: "#263b31", border: "1px solid #347b59" }}
                >
                  <ChartNoAxesCombined size={15} />
                  {isComparing ? "Comparing models..." : "Compare all models"}
                </button>
              </div>

            </div>

            {error && (

              <div className={styles.errorMessage} role="alert">

                <CircleAlert size={16} />

                {error}

              </div>

            )}

          </section>

          <section className={styles.library}>
            <div className={styles.libraryHeader}>
              <div className={styles.libraryTitle}>
                <div className={styles.libraryIcon}><History size={18} /></div>
                <div>
                  <span className={styles.eyebrow}>WORKSPACE LIBRARY</span>
                  <h2>Experiments and saved models</h2>
                  <p>Your training history and reusable configurations are stored separately from datasets in this browser.</p>
                </div>
              </div>
              <button
                type="button"
                className={`${styles.runButton}`}
                onClick={saveCurrentConfiguration}
                disabled={!datasetId || !targetColumn || featureColumns.length === 0}
              >
                <Save size={14} />
                Save current configuration
              </button>
            </div>

            <div className={styles.libraryStats}>
              <div className={styles.libraryStat}>
                <div className={styles.libraryStatIcon}><History size={15} /></div>
                <div><span>Total experiments</span><strong>{experiments.length}</strong></div>
              </div>
              <div className={styles.libraryStat}>
                <div className={styles.libraryStatIcon}><Save size={15} /></div>
                <div><span>Saved configurations</span><strong>{savedModels.length}</strong></div>
              </div>
            </div>

            {storageError && (
              <div className={styles.errorMessage} role="status">
                <CircleAlert size={16} />
                {storageError}
              </div>
            )}

            <div className={styles.libraryToolbar}>
              <label className={styles.librarySearch}>
                <Search size={14} />
                <input
                  type="search"
                  value={librarySearch}
                  onChange={(event) => setLibrarySearch(event.target.value)}
                  placeholder="Search experiments, datasets, algorithms..."
                  aria-label="Search experiment history"
                />
              </label>
              <select
                className={styles.libraryFilter}
                value={libraryFilter}
                onChange={(event) => setLibraryFilter(event.target.value as typeof libraryFilter)}
                aria-label="Filter experiments by task"
              >
                <option value="all">All learning tasks</option>
                <option value="classification">Classification</option>
                <option value="regression">Regression</option>
              </select>
            </div>

            <div className={styles.libraryColumns}>
              <section className={styles.libraryPanel}>
                <div className={styles.libraryPanelHeader}>
                  <h3>Experiment history</h3>
                  <span>{filteredExperiments.length} of {experiments.length}</span>
                </div>
                {filteredExperiments.length === 0 ? (
                  <div className={styles.libraryEmptyState}>
                    <History size={18} />
                    <strong>{experiments.length === 0 ? "No experiments yet" : "No matching experiments"}</strong>
                    <span>{experiments.length === 0
                      ? "Completed training runs will appear here automatically."
                      : "Try another search term or change the learning-task filter."}</span>
                  </div>
                ) : (
                  <div className={styles.experimentList}>
                    {filteredExperiments.map((experiment) => {
                      const isActive = activeExperimentId === experiment.id;
                      const experimentMetric = getExperimentPrimaryMetric(experiment);
                      return (
                        <article
                          key={experiment.id}
                          className={`${styles.experimentCard} ${isActive ? styles.experimentCardActive : ""}`}
                        >
                          <div className={styles.experimentCardTop}>
                            <div className={styles.experimentIdentity}>
                              <div className={styles.experimentModelIcon}><Activity size={15} /></div>
                              <div className={styles.experimentIdentityText}>
                                <strong className={styles.experimentName}>{experiment.name}</strong>
                                <div className={styles.experimentMeta}>
                                  <span>{experiment.datasetName}</span>
                                  <span>{experiment.options.task === "classification" ? "Classification" : "Regression"}</span>
                                  <span>{getModelLabel(experiment.options.model)}</span>
                                  <span>{new Date(experiment.createdAt).toLocaleString()}</span>
                                </div>
                              </div>
                            </div>
                            {isActive && <span className={styles.activeExperimentBadge}><CheckCircle2 size={11} /> Active</span>}
                          </div>

                          <div className={styles.experimentMetrics}>
                            <div className={styles.experimentMetric}>
                              <span>{experimentMetric.label}</span>
                              <strong>{experimentMetric.value}</strong>
                            </div>
                            <div className={styles.experimentMetric}>
                              <span>Rows · train / validation / test</span>
                              <strong>{experiment.result.trainRows.toLocaleString()} / {experiment.result.validationRows.toLocaleString()} / {experiment.result.testRows.toLocaleString()}</strong>
                            </div>
                            <div className={styles.experimentMetric}>
                              <span>Features</span>
                              <strong>{experiment.result.featureCount}</strong>
                            </div>
                          </div>

                          <div className={styles.experimentCardBottom}>
                            <div className={styles.experimentMeta}>
                              <span>Target: {experiment.options.targetColumn}</span>
                              <span>{experiment.options.featureColumns.length} selected features</span>
                              {experiment.committedThreshold !== null && (
                                <span>Committed threshold: {(experiment.committedThreshold * 100).toFixed(0)}%</span>
                              )}
                              {experiment.finalTestEvaluation && <span>Final test evaluation saved</span>}
                            </div>
                          </div>

                          <div className={styles.experimentCardActions}>
                            <button
                              type="button"
                              className={`${styles.libraryActionButton} ${styles.libraryActionPrimary}`}
                              onClick={() => loadExperiment(experiment)}
                              title="Load experiment"
                            >
                              <FolderOpen size={13} /> Load experiment
                            </button>
                            <button
                              type="button"
                              className={`${styles.libraryActionButton} ${styles.libraryActionDanger}`}
                              onClick={() => {
                                if (window.confirm("Delete this experiment record? The dataset will not be deleted.")) {
                                  mlExperimentPersistence.deleteExperiment(experiment.id);
                                  if (activeExperimentId === experiment.id) setActiveExperimentId(null);
                                }
                              }}
                              title="Delete experiment"
                              aria-label={`Delete ${experiment.name}`}
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>

              <section className={styles.libraryPanel}>
                <div className={styles.libraryPanelHeader}>
                  <h3>Model library</h3>
                  <span>{filteredSavedModels.length} of {savedModels.length} saved</span>
                </div>

                <div className={styles.libraryToolbar}>
                  <label className={styles.librarySearch}>
                    <Search size={14} />
                    <input
                      type="search"
                      value={modelLibrarySearch}
                      onChange={(event) => setModelLibrarySearch(event.target.value)}
                      placeholder="Search models, datasets, targets, features..."
                      aria-label="Search saved model configurations"
                    />
                  </label>
                  <select
                    className={styles.libraryFilter}
                    value={modelLibraryFilter}
                    onChange={(event) =>
                      setModelLibraryFilter(event.target.value as typeof modelLibraryFilter)
                    }
                    aria-label="Filter saved models by task"
                  >
                    <option value="all">All model types</option>
                    <option value="classification">Classification</option>
                    <option value="regression">Regression</option>
                  </select>
                </div>

                {filteredSavedModels.length === 0 ? (
                  <div className={styles.libraryEmptyState}>
                    <Save size={18} />
                    <strong>
                      {savedModels.length === 0
                        ? "No saved model configurations"
                        : "No matching configurations"}
                    </strong>
                    <span>
                      {savedModels.length === 0
                        ? "Save a training setup to reuse its dataset, model, target, features and split settings."
                        : "Try a different search term or learning-task filter."}
                    </span>
                  </div>
                ) : (
                  <div className={styles.configurationList}>
                    {filteredSavedModels.map((configuration) => (
                      <article className={styles.savedConfigurationCard} key={configuration.id}>
                        <div className={styles.experimentCardTop}>
                          <div className={styles.experimentIdentity}>
                            <div className={styles.experimentModelIcon}><Save size={14} /></div>
                            <div className={styles.experimentIdentityText}>
                              <strong className={styles.experimentName}>{configuration.name}</strong>
                              <div className={styles.experimentMeta}>
                                <span>{configuration.datasetName}</span>
                                <span>{getModelLabel(configuration.options.model)}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={styles.savedConfigurationDetails}>
                          <span>{configuration.options.task}</span>
                          <span>Target: {configuration.options.targetColumn}</span>
                          <span>{configuration.options.featureColumns.length} features</span>
                          <span>{Math.round((1 - configuration.options.testSize) * 100)} / {Math.round(configuration.options.testSize * 100)} split</span>
                          {configuration.committedThreshold !== null && <span>Threshold: {(configuration.committedThreshold * 100).toFixed(0)}%</span>}
                        </div>
                        <div className={styles.experimentCardActions}>
                          <button
                            type="button"
                            className={`${styles.libraryActionButton} ${styles.libraryActionPrimary}`}
                            onClick={() => loadSavedConfiguration(configuration)}
                            title="Load configuration"
                          >
                            <FolderOpen size={13} /> Load setup
                          </button>
                          <button
                            type="button"
                            className={`${styles.libraryActionButton} ${styles.libraryActionDanger}`}
                            onClick={() => {
                              if (window.confirm("Delete this saved model configuration?")) {
                                mlExperimentPersistence.deleteSavedModel(configuration.id);
                              }
                            }}
                            title="Delete saved configuration"
                            aria-label={`Delete ${configuration.name}`}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            </div>
            <div className={styles.libraryNotice}>
              <SlidersHorizontal size={13} />
              Experiment records preserve evaluation results. Saved configurations preserve reusable training settings; deleting either does not delete your datasets.
            </div>
          </section>

          {result && (

            <section className={styles.results}>

              <div className={styles.sectionHeading}>

                <div>

                  <span className={styles.eyebrow}>TRAINING COMPLETE</span>

                  <h2>Model evaluation</h2>

                </div>

                <span className={styles.completedLabel}>

                  <span className={styles.statusDot} />

                  Completed

                </span>

              </div>

              <div className={styles.resultSummary}>

                <div>

                  <span>Model</span>

                  <strong>

                    {getModelLabel(result.model)}

                  </strong>

                </div>

                <div>

                  <span>Training rows</span>

                  <strong>{result.trainRows.toLocaleString()}</strong>

                </div>

                {result.task === "classification" && (
                  <div>
                    <span>Validation rows</span>
                    <strong>{result.validationRows.toLocaleString()}</strong>
                  </div>
                )}

                <div>

                  <span>Test rows</span>

                  <strong>{result.testRows.toLocaleString()}</strong>

                </div>

                <div>

                  <span>Features</span>

                  <strong>{result.featureCount}</strong>

                </div>

              </div>

              {regression && (

                <div className={styles.metricGrid}>

                  <Metric label="Mean absolute error" value={formatMetric(regression.mae)} />

                  <Metric label="Root mean squared error" value={formatMetric(regression.rmse)} />

                  <Metric label="R² score" value={formatMetric(regression.r2)} />

                </div>

              )}

              {classification && (

                <>

                  <div className={styles.metricGrid}>

                    <Metric

                      label="Default-threshold test accuracy"

                      value={`${formatMetric(classification.accuracy * 100, 2)}%`}

                    />

                    <Metric

                      label="Correct test predictions · 0.50"

                      value={`${classification.correct} / ${classification.total}`}

                    />

                    <Metric

                      label="Target classes"

                      value={String(classification.labels.length)}

                    />

                  </div>

                  {thresholdEvaluation && (
                    <section style={{ display: "flex", flexDirection: "column", gap: 14, padding: 14, border: "1px solid var(--dock-border, #343b37)", borderRadius: 6, background: "var(--dock-panel, #202422)" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
                        <div>
                          <h3 style={{ margin: 0, color: "var(--dock-text, #e5ebe7)", fontSize: 13, fontWeight: 650 }}>Classification threshold tuning</h3>
                          <p style={{ margin: "5px 0 0", color: "var(--dock-muted, #89968f)", fontSize: 11, lineHeight: 1.5 }}>
                            Adjust the probability required to predict the positive class ({thresholdEvaluation.positiveLabel}). This preview uses validation rows only; the held-out test set remains untouched.
                          </p>
                        </div>
                        <strong style={{ color: "var(--dock-accent, #35c487)", fontSize: 20, fontVariantNumeric: "tabular-nums" }}>
                          {(classificationThreshold * 100).toFixed(0)}%
                        </strong>
                      </div>

                      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto", alignItems: "center", gap: 14 }}>
                        <input
                          aria-label="Classification probability threshold"
                          type="range"
                          min="0"
                          max="1"
                          step="0.01"
                          value={classificationThreshold}
                          onChange={(event) => { setClassificationThreshold(Number(event.target.value)); setCommittedThreshold(null); }}
                          style={{ width: "100%", accentColor: "var(--dock-accent, #35c487)", cursor: "pointer" }}
                        />
                        <button
                          type="button"
                          className={styles.resetButton}
                          onClick={() => { setClassificationThreshold(0.5); setCommittedThreshold(null); }}
                          disabled={classificationThreshold === 0.5}
                        >
                          Reset to 0.50
                        </button>
                      </div>

                      <div style={{ display: "flex", justifyContent: "space-between", color: "var(--dock-muted, #89968f)", fontSize: 10 }}>
                        <span>0.00 · Predict positive more often</span>
                        <span>1.00 · Require high confidence</span>
                      </div>

                      <div className={styles.metricGrid}>
                        <Metric label="Accuracy" value={`${formatMetric(thresholdEvaluation.accuracy * 100, 2)}%`} />
                        <Metric label="Precision · positive class" value={`${formatMetric(thresholdEvaluation.precision * 100, 2)}%`} />
                        <Metric label="Recall · positive class" value={`${formatMetric(thresholdEvaluation.recall * 100, 2)}%`} />
                        <Metric label="F1-score · positive class" value={`${formatMetric(thresholdEvaluation.f1Score * 100, 2)}%`} />
                      </div>
                      <p style={{ margin: 0, color: "var(--dock-muted, #89968f)", fontSize: 11, lineHeight: 1.5 }}>
                        Evaluating {thresholdEvaluation.total} of {result.validationRows} reserved validation rows. {thresholdEvaluation.correct} predictions are correct at this threshold. Positive predictions require a probability greater than or equal to {classificationThreshold.toFixed(2)}. The held-out test predictions and metrics are not used or changed by this slider.
                      </p>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap", paddingTop: 10, borderTop: "1px solid var(--dock-border, #343b37)" }}>
                        <p style={{ margin: 0, color: "var(--dock-muted, #89968f)", fontSize: 11, lineHeight: 1.5 }}>
                          {finalTestEvaluation && committedThreshold === classificationThreshold
                            ? `Final test evaluation completed at ${(committedThreshold * 100).toFixed(0)}%. The test set has not been used to select this threshold.`
                            : committedThreshold !== null
                              ? "The selected threshold has changed. Commit it again to run a new final test evaluation."
                              : "When your validation tuning is complete, commit this threshold to evaluate the held-out test set."}
                        </p>
                        <button
                          type="button"
                          className={styles.runButton}
                          onClick={() => {
                            const nextEvaluation = evaluateBinaryThreshold(
                              result.predictions,
                              classification.labels,
                              thresholdEvaluation.positiveLabel,
                              classificationThreshold,
                            );
                            if (nextEvaluation) {
                              const saved = updateActiveExperiment({
                                committedThreshold: classificationThreshold,
                                finalTestEvaluation: {
                                  predictions: nextEvaluation.predictions,
                                  labels: nextEvaluation.labels,
                                  confusionMatrix: nextEvaluation.confusionMatrix,
                                  correct: nextEvaluation.correct,
                                  total: nextEvaluation.total,
                                  accuracy: nextEvaluation.accuracy,
                                  positiveLabel: nextEvaluation.positiveLabel,
                                  negativeLabel: nextEvaluation.negativeLabel,
                                  precision: nextEvaluation.precision,
                                  recall: nextEvaluation.recall,
                                  f1Score: nextEvaluation.f1Score,
                                  falsePositiveRate: nextEvaluation.falsePositiveRate,
                                  classificationReport: nextEvaluation.classificationReport,
                                },
                              });
                              if (saved) {
                                setCommittedThreshold(classificationThreshold);
                              }
                            }
                          }}
                          disabled={!thresholdEvaluation || (finalTestEvaluation !== null && committedThreshold === classificationThreshold)}
                        >
                          {finalTestEvaluation && committedThreshold === classificationThreshold ? "Test evaluation committed" : "Commit threshold & evaluate test"}
                        </button>
                      </div>
                    </section>
                  )}

                  {classification.roc && (
                    <ROCSection roc={classification.roc} />
                  )}

                  {!classification.roc && classification.labels.length === 2 && (
                    <section style={{ display: "flex", flexDirection: "column", gap: 8, padding: 14, border: "1px solid var(--dock-border, #343b37)", borderRadius: 6, background: "var(--dock-panel, #202422)" }}>
                      <h3 style={{ margin: 0, color: "var(--dock-text, #e5ebe7)", fontSize: 13, fontWeight: 650 }}>ROC curve and AUC</h3>
                      <p style={{ margin: 0, color: "var(--dock-muted, #89968f)", fontSize: 12, lineHeight: 1.5 }}>ROC analysis is unavailable because the held-out test set does not contain both target classes. Try a larger test split or a larger dataset.</p>
                    </section>
                  )}

                  {classification.oneVsRestRoc && (
                    <MulticlassROCSection analysis={classification.oneVsRestRoc} />
                  )}

                  {!classification.oneVsRestRoc && classification.labels.length > 2 && (
                    <section style={{ display: "flex", flexDirection: "column", gap: 8, padding: 14, border: "1px solid var(--dock-border, #343b37)", borderRadius: 6, background: "var(--dock-panel, #202422)" }}>
                      <h3 style={{ margin: 0, color: "var(--dock-text, #e5ebe7)", fontSize: 13, fontWeight: 650 }}>Multiclass ROC analysis</h3>
                      <p style={{ margin: 0, color: "var(--dock-muted, #89968f)", fontSize: 12, lineHeight: 1.5 }}>One-vs-Rest ROC analysis is unavailable. Each evaluated class needs both positive and negative examples in the held-out test set and valid class probabilities.</p>
                    </section>
                  )}

                  {classification.precisionRecall && (
                    <PrecisionRecallSection analysis={classification.precisionRecall} />
                  )}

                  {!classification.precisionRecall && classification.labels.length === 2 && (
                    <section style={{ display: "flex", flexDirection: "column", gap: 8, padding: 14, border: "1px solid var(--dock-border, #343b37)", borderRadius: 6, background: "var(--dock-panel, #202422)" }}>
                      <h3 style={{ margin: 0, color: "var(--dock-text, #e5ebe7)", fontSize: 13, fontWeight: 650 }}>Precision–Recall curve and Average Precision</h3>
                      <p style={{ margin: 0, color: "var(--dock-muted, #89968f)", fontSize: 12, lineHeight: 1.5 }}>Precision–Recall analysis is unavailable because the held-out test set does not contain both target classes or valid probability estimates. Try a larger test split or a larger dataset.</p>
                    </section>
                  )}

                  <div className={styles.confusionSection}>

                    <h3>{thresholdEvaluation ? "Validation confusion matrix" : "Test confusion matrix"}</h3>

                    <p>{thresholdEvaluation ? "Validation rows only. Rows represent actual classes; columns represent predicted classes." : "Held-out test rows. Rows represent actual classes; columns represent predicted classes."}</p>

                    <div className={styles.tableWrap}>

                      <table>

                        <thead>

                          <tr>

                            <th>Actual / Predicted</th>

                            {(thresholdEvaluation?.labels ?? classification.labels).map((label) => (

                              <th key={label}>{label}</th>

                            ))}

                          </tr>

                        </thead>

                        <tbody>

                          {(thresholdEvaluation?.labels ?? classification.labels).map((label, rowIndex) => (

                            <tr key={label}>

                              <th>{label}</th>

                              {(thresholdEvaluation?.confusionMatrix ?? classification.confusionMatrix)[rowIndex].map(

                                (value, columnIndex) => (

                                  <td

                                    key={`${rowIndex}-${columnIndex}`}

                                    className={

                                      rowIndex === columnIndex

                                        ? styles.correctCell

                                        : ""

                                    }

                                  >

                                    {value}

                                  </td>

                                ),

                              )}

                            </tr>

                          ))}

                        </tbody>

                      </table>

                    </div>

                  </div>

                  {(thresholdEvaluation?.classificationReport ?? classification.classificationReport) && (
                    <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                      <div>
                        <h3 style={{ margin: 0, color: "var(--dock-text, #e5ebe7)", fontSize: 13, fontWeight: 650 }}>{thresholdEvaluation ? "Validation classification report" : "Test classification report"}</h3>
                        <p style={{ margin: "5px 0 0", color: "var(--dock-muted, #89968f)", fontSize: 11, lineHeight: 1.5 }}>
                          {thresholdEvaluation
                            ? "Precision, recall and F1-score are recalculated using validation rows and the selected probability threshold."
                            : "Precision, recall and F1-score are calculated from held-out test predictions."}
                        </p>
                      </div>
                      <div className={styles.tableWrap}>
                        <table>
                          <thead>
                            <tr>
                              <th>Class</th>
                              <th>Precision</th>
                              <th>Recall</th>
                              <th>F1-score</th>
                              <th>Support</th>
                            </tr>
                          </thead>
                          <tbody>
                            {(thresholdEvaluation?.classificationReport ?? classification.classificationReport)!.classes.map((item) => (
                              <tr key={item.label}>
                                <th>{item.label}</th>
                                <td>{formatMetric(item.precision * 100, 2)}%</td>
                                <td>{formatMetric(item.recall * 100, 2)}%</td>
                                <td>{formatMetric(item.f1Score * 100, 2)}%</td>
                                <td>{item.support.toLocaleString()}</td>
                              </tr>
                            ))}
                            <tr>
                              <th>Macro average</th>
                              <td>{formatMetric((thresholdEvaluation?.classificationReport ?? classification.classificationReport)!.macroAverage.precision * 100, 2)}%</td>
                              <td>{formatMetric((thresholdEvaluation?.classificationReport ?? classification.classificationReport)!.macroAverage.recall * 100, 2)}%</td>
                              <td>{formatMetric((thresholdEvaluation?.classificationReport ?? classification.classificationReport)!.macroAverage.f1Score * 100, 2)}%</td>
                              <td>{(thresholdEvaluation?.total ?? classification.total).toLocaleString()}</td>
                            </tr>
                            {classification.labels.length > 2 && (
                              <tr>
                                <th>Micro average</th>
                                <td>{formatMetric(classification.accuracy * 100, 2)}%</td>
                                <td>{formatMetric(classification.accuracy * 100, 2)}%</td>
                                <td>{formatMetric(classification.accuracy * 100, 2)}%</td>
                                <td>{classification.total.toLocaleString()}</td>
                              </tr>
                            )}
                            <tr>
                              <th>Weighted average</th>
                              <td>{formatMetric((thresholdEvaluation?.classificationReport ?? classification.classificationReport)!.weightedAverage.precision * 100, 2)}%</td>
                              <td>{formatMetric((thresholdEvaluation?.classificationReport ?? classification.classificationReport)!.weightedAverage.recall * 100, 2)}%</td>
                              <td>{formatMetric((thresholdEvaluation?.classificationReport ?? classification.classificationReport)!.weightedAverage.f1Score * 100, 2)}%</td>
                              <td>{(thresholdEvaluation?.total ?? classification.total).toLocaleString()}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <p style={{ margin: 0, color: "var(--dock-muted, #89968f)", fontSize: 11, lineHeight: 1.5 }}>
                        Macro average gives every class equal weight. Weighted average accounts for each class's support. Support is the number of actual records in the displayed evaluation partition.
                      </p>
                    </section>
                  )}

                  {finalTestEvaluation && committedThreshold !== null && (
                    <section style={{ display: "flex", flexDirection: "column", gap: 14, padding: 14, border: "1px solid #347b59", borderRadius: 6, background: "var(--dock-panel, #202422)" }}>
                      <div>
                        <h3 style={{ margin: 0, color: "var(--dock-text, #e5ebe7)", fontSize: 13, fontWeight: 650 }}>Final held-out test evaluation</h3>
                        <p style={{ margin: "5px 0 0", color: "var(--dock-muted, #89968f)", fontSize: 11, lineHeight: 1.5 }}>
                          Evaluated once on {finalTestEvaluation.total} reserved test rows using the committed {(committedThreshold * 100).toFixed(0)}% threshold. This result is separate from validation tuning.
                        </p>
                      </div>
                      <div className={styles.metricGrid}>
                        <Metric label="Test accuracy" value={`${formatMetric(finalTestEvaluation.accuracy * 100, 2)}%`} />
                        <Metric label="Test precision · positive class" value={`${formatMetric(finalTestEvaluation.precision * 100, 2)}%`} />
                        <Metric label="Test recall · positive class" value={`${formatMetric(finalTestEvaluation.recall * 100, 2)}%`} />
                        <Metric label="Test F1-score · positive class" value={`${formatMetric(finalTestEvaluation.f1Score * 100, 2)}%`} />
                      </div>
                      <p style={{ margin: 0, color: "var(--dock-muted, #89968f)", fontSize: 11 }}>
                        {finalTestEvaluation.correct} of {finalTestEvaluation.total} held-out test predictions are correct.
                      </p>
                      <div className={styles.confusionSection}>
                        <h3>Final test confusion matrix</h3>
                        <p>Rows represent actual classes; columns represent predictions at the committed threshold.</p>
                        <div className={styles.tableWrap}>
                          <table>
                            <thead><tr><th>Actual / Predicted</th>{finalTestEvaluation.labels.map((label) => <th key={label}>{label}</th>)}</tr></thead>
                            <tbody>
                              {finalTestEvaluation.labels.map((label, rowIndex) => (
                                <tr key={label}>
                                  <th>{label}</th>
                                  {finalTestEvaluation.confusionMatrix[rowIndex].map((value, columnIndex) => (
                                    <td key={`${rowIndex}-${columnIndex}`} className={rowIndex === columnIndex ? styles.correctCell : ""}>{value}</td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                        <div>
                          <h3 style={{ margin: 0, color: "var(--dock-text, #e5ebe7)", fontSize: 13, fontWeight: 650 }}>Final test classification report</h3>
                          <p style={{ margin: "5px 0 0", color: "var(--dock-muted, #89968f)", fontSize: 11 }}>Per-class metrics calculated from the held-out test predictions using the committed threshold.</p>
                        </div>
                        <div className={styles.tableWrap}>
                          <table>
                            <thead><tr><th>Class</th><th>Precision</th><th>Recall</th><th>F1-score</th><th>Support</th></tr></thead>
                            <tbody>
                              {finalTestEvaluation.classificationReport.classes.map((item) => (
                                <tr key={item.label}><th>{item.label}</th><td>{formatMetric(item.precision * 100, 2)}%</td><td>{formatMetric(item.recall * 100, 2)}%</td><td>{formatMetric(item.f1Score * 100, 2)}%</td><td>{item.support.toLocaleString()}</td></tr>
                              ))}
                              <tr><th>Macro average</th><td>{formatMetric(finalTestEvaluation.classificationReport.macroAverage.precision * 100, 2)}%</td><td>{formatMetric(finalTestEvaluation.classificationReport.macroAverage.recall * 100, 2)}%</td><td>{formatMetric(finalTestEvaluation.classificationReport.macroAverage.f1Score * 100, 2)}%</td><td>{finalTestEvaluation.total.toLocaleString()}</td></tr>
                              <tr><th>Weighted average</th><td>{formatMetric(finalTestEvaluation.classificationReport.weightedAverage.precision * 100, 2)}%</td><td>{formatMetric(finalTestEvaluation.classificationReport.weightedAverage.recall * 100, 2)}%</td><td>{formatMetric(finalTestEvaluation.classificationReport.weightedAverage.f1Score * 100, 2)}%</td><td>{finalTestEvaluation.total.toLocaleString()}</td></tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </section>
                  )}

                </>

              )}

              {result.crossValidation && (
                <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <div>
                    <h3 style={{ margin: 0, color: "var(--dock-text, #e5ebe7)", fontSize: 13, fontWeight: 650 }}>Cross-validation</h3>
                    <p style={{ margin: "5px 0 0", color: "var(--dock-muted, #89968f)", fontSize: 12, lineHeight: 1.5 }}>
                      {result.crossValidation.folds}-fold evaluation. Each fold is held out once; preprocessing is fitted independently using that fold's training rows.
                    </p>
                  </div>
                  <div className={styles.metricGrid}>
                    {result.task === "classification" ? (
                      <>
                        <Metric label="Mean fold accuracy" value={`${formatMetric((result.crossValidation.meanAccuracy ?? 0) * 100, 2)}%`} />
                        <Metric label="Accuracy standard deviation" value={`${formatMetric((result.crossValidation.accuracyStdDev ?? 0) * 100, 2)} pp`} />
                        <Metric label="Completed folds" value={`${result.crossValidation.folds} / ${result.crossValidation.folds}`} />
                      </>
                    ) : (
                      <>
                        <Metric label="Mean fold MAE" value={formatMetric(result.crossValidation.meanMae ?? Number.NaN)} />
                        <Metric label="Mean fold RMSE" value={formatMetric(result.crossValidation.meanRmse ?? Number.NaN)} />
                        <Metric label="Mean fold R²" value={formatMetric(result.crossValidation.meanR2 ?? Number.NaN)} />
                      </>
                    )}
                  </div>
                  <div className={styles.tableWrap}>
                    <table>
                      <thead>
                        <tr>
                          <th>Fold</th>
                          <th>Training rows</th>
                          <th>Validation rows</th>
                          {result.task === "classification" ? (
                            <th>Accuracy</th>
                          ) : (
                            <>
                              <th>MAE</th>
                              <th>RMSE</th>
                              <th>R²</th>
                            </>
                          )}
                        </tr>
                      </thead>
                      <tbody>
                        {result.crossValidation.foldsResults.map((fold) => (
                          <tr key={fold.fold}>
                            <td>{fold.fold}</td>
                            <td>{fold.trainRows.toLocaleString()}</td>
                            <td>{fold.validationRows.toLocaleString()}</td>
                            {result.task === "classification" ? (
                              <td>{formatMetric(((fold.metrics as MLClassificationMetrics).accuracy) * 100, 2)}%</td>
                            ) : (
                              <>
                                <td>{formatMetric((fold.metrics as MLRegressionMetrics).mae)}</td>
                                <td>{formatMetric((fold.metrics as MLRegressionMetrics).rmse)}</td>
                                <td>{formatMetric((fold.metrics as MLRegressionMetrics).r2)}</td>
                              </>
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p style={{ margin: 0, color: "var(--dock-muted, #89968f)", fontSize: 11, lineHeight: 1.5 }}>
                    Standard deviation describes variation across folds, not a confidence interval. With small datasets, fold metrics can vary substantially.
                  </p>
                </section>
              )}

              <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div>
                  <h3 style={{ margin: 0, color: "var(--dock-text, #e5ebe7)", fontSize: 13, fontWeight: 650 }}>Feature importance</h3>
                  <p style={{ margin: "5px 0 0", color: "var(--dock-muted, #89968f)", fontSize: 12, lineHeight: 1.5 }}>
                    {result.task === "classification"
                      ? "Permutation importance: each feature is shuffled on the validation set, and the resulting accuracy decrease is measured. The held-out test set is not used. Scores are normalized within this training run."
                      : "Relative contribution of each selected feature to this regression model. Scores are normalized within this training run."}
                  </p>
                </div>
                {result.featureImportances.length > 0 && result.featureImportances.some((feature) => feature.importance > 0) ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12, padding: 14, background: "#202422", border: "1px solid var(--dock-border, #343b37)", borderRadius: 6 }}>
                    {result.featureImportances.map((feature) => (
                      <div key={feature.name} style={{ display: "grid", gridTemplateColumns: "minmax(90px, 1fr) minmax(100px, 2fr) 48px", alignItems: "center", gap: 12 }}>
                        <span title={feature.name} style={{ overflow: "hidden", color: "var(--dock-text, #e5ebe7)", fontSize: 11, textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{feature.name}</span>
                        <div style={{ height: 8, overflow: "hidden", background: "#343c37", borderRadius: 99 }}>
                          <div style={{ width: `${Math.max(0, Math.min(100, feature.importance * 100))}%`, height: "100%", background: "var(--dock-accent, #35c487)", borderRadius: 99 }} />
                        </div>
                        <strong style={{ color: "var(--dock-text, #e5ebe7)", fontSize: 11, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{(feature.importance * 100).toFixed(1)}%</strong>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={{ margin: 0, padding: 14, color: "var(--dock-muted, #89968f)", fontSize: 12, lineHeight: 1.5, background: "#202422", border: "1px solid var(--dock-border, #343b37)", borderRadius: 6 }}>
                    No measurable feature importance was found for this evaluation partition. The selected features may have produced no measurable change in evaluation performance.
                  </p>
                )}
              </section>

              {regression && <ActualVsPredictedChart predictions={result.predictions} />}

              <div className={styles.predictionSection}>

                <div className={styles.predictionHeading}>

                  <div>

                    <h3>Prediction preview</h3>

                    <p>{finalTestEvaluation && committedThreshold !== null
                      ? `Showing held-out test predictions at the committed ${(committedThreshold * 100).toFixed(0)}% threshold.`
                      : "Showing up to 100 held-out test predictions at the default classification threshold (0.50)."}</p>

                  </div>

                  <ChartNoAxesCombined size={18} />

                </div>

                <div className={styles.tableWrap}>

                  <table>

                    <thead>

                      <tr>

                        <th>Actual</th>

                        <th>Predicted</th>

                        {task === "classification" && <th>Result</th>}

                      </tr>

                    </thead>

                    <tbody>

                      {result.predictions.slice(0, 100).map((prediction, index) => (

                        <tr key={index}>

                          <td>{String(prediction.actual)}</td>

                          <td>{formatPrediction(prediction.predicted)}</td>

                          {task === "classification" && (

                            <td>

                              <span

                                className={

                                  prediction.correct

                                    ? styles.correctLabel

                                    : styles.incorrectLabel

                                }

                              >

                                {prediction.correct ? "Correct" : "Incorrect"}

                              </span>

                            </td>

                          )}

                        </tr>

                      ))}

                    </tbody>

                  </table>

                </div>

              </div>

              <div className={styles.resultFooter}>

                <span>

                  Evaluated {new Date(result.completedAt).toLocaleString()}

                </span>

                <button

                  type="button"

                  className={styles.resetButton}

                  onClick={() => {

                    setResult(null);
                    setComparison(null);

                    setError("");

                  }}

                >

                  <RotateCcw size={14} />

                  Clear results

                </button>

              </div>

            </section>

          )}

          {comparison && (
            <section className={styles.results}>
              <div className={styles.sectionHeading}>
                <div>
                  <span className={styles.eyebrow}>MODEL BENCHMARK</span>
                  <h2>Model comparison</h2>
                  <p style={{ margin: "5px 0 0", color: "var(--dock-muted, #89968f)", fontSize: 12 }}>
                    All {comparison.results.length} compatible algorithms evaluated on the same {comparison.folds} cross-validation folds.
                  </p>
                </div>
                <span className={styles.completedLabel}>
                  <span className={styles.statusDot} />
                  Comparison complete
                </span>
              </div>

              {comparison.bestModel && (
                <div style={{ padding: 14, border: "1px solid #347b59", borderRadius: 6, background: "#202b25" }}>
                  <span style={{ display: "block", color: "#9aaba1", fontSize: 10, marginBottom: 5 }}>BEST CROSS-VALIDATION RESULT</span>
                  <strong style={{ color: "#e5ebe7", fontSize: 15 }}>{getModelLabel(comparison.bestModel)}</strong>
                  <p style={{ margin: "5px 0 0", color: "#aab8af", fontSize: 11 }}>
                    {task === "classification"
                      ? "Ranked by highest mean fold accuracy."
                      : "Ranked by lowest mean fold RMSE."}
                  </p>
                </div>
              )}

              <div className={styles.tableWrap}>
                <table>
                  <thead>
                    <tr>
                      <th>Rank</th>
                      <th>Algorithm</th>
                      {task === "classification" ? (
                        <>
                          <th>Mean accuracy</th>
                          <th>Std. deviation</th>
                        </>
                      ) : (
                        <>
                          <th>Mean MAE</th>
                          <th>Mean RMSE</th>
                          <th>Mean R²</th>
                        </>
                      )}
                      <th>Folds</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...comparison.results]
                      .sort((a, b) => task === "classification"
                        ? (b.crossValidation.meanAccuracy ?? -Infinity) - (a.crossValidation.meanAccuracy ?? -Infinity)
                        : (a.crossValidation.meanRmse ?? Infinity) - (b.crossValidation.meanRmse ?? Infinity))
                      .map((item, index) => (
                        <tr key={item.model}>
                          <td>{index + 1}</td>
                          <td>
                            <strong>{getModelLabel(item.model)}</strong>
                            {item.model === comparison.bestModel && <span style={{ marginLeft: 7, color: "#35c487", fontSize: 10 }}>BEST</span>}
                          </td>
                          {task === "classification" ? (
                            <>
                              <td>{formatMetric((item.crossValidation.meanAccuracy ?? 0) * 100, 2)}%</td>
                              <td>{formatMetric((item.crossValidation.accuracyStdDev ?? 0) * 100, 2)} pp</td>
                            </>
                          ) : (
                            <>
                              <td>{formatMetric(item.crossValidation.meanMae ?? Number.NaN)}</td>
                              <td>{formatMetric(item.crossValidation.meanRmse ?? Number.NaN)}</td>
                              <td>{formatMetric(item.crossValidation.meanR2 ?? Number.NaN)}</td>
                            </>
                          )}
                          <td>{item.crossValidation.folds}/{comparison.folds}</td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <h3 style={{ margin: 0, color: "var(--dock-text, #e5ebe7)", fontSize: 13 }}>Cross-validation performance</h3>
                {comparison.results
                  .slice()
                  .sort((a, b) => task === "classification"
                    ? (b.crossValidation.meanAccuracy ?? -Infinity) - (a.crossValidation.meanAccuracy ?? -Infinity)
                    : (a.crossValidation.meanRmse ?? Infinity) - (b.crossValidation.meanRmse ?? Infinity))
                  .map((item) => {
                    const rawValue = task === "classification"
                      ? (item.crossValidation.meanAccuracy ?? 0) * 100
                      : item.crossValidation.meanRmse ?? 0;
                    const maxValue = task === "classification"
                      ? 100
                      : Math.max(...comparison.results.map((entry) => entry.crossValidation.meanRmse ?? 0), 1);
                    const width = task === "classification"
                      ? Math.max(0, Math.min(100, rawValue))
                      : Math.max(0, Math.min(100, (rawValue / maxValue) * 100));
                    return (
                      <div key={item.model} style={{ display: "grid", gridTemplateColumns: "minmax(130px, 1fr) minmax(100px, 2fr) 75px", alignItems: "center", gap: 12 }}>
                        <span style={{ color: "var(--dock-text, #e5ebe7)", fontSize: 11 }}>{getModelLabel(item.model)}</span>
                        <div style={{ height: 8, background: "#343c37", borderRadius: 99, overflow: "hidden" }}>
                          <div style={{ width: `${width}%`, height: "100%", background: "var(--dock-accent, #35c487)", borderRadius: 99 }} />
                        </div>
                        <strong style={{ textAlign: "right", color: "var(--dock-text, #e5ebe7)", fontSize: 11, fontVariantNumeric: "tabular-nums" }}>
                          {task === "classification" ? `${formatMetric(rawValue, 2)}%` : formatMetric(rawValue)}
                        </strong>
                      </div>
                    );
                  })}
              </div>

              <p style={{ margin: 0, color: "var(--dock-muted, #89968f)", fontSize: 11, lineHeight: 1.5 }}>
                {task === "classification"
                  ? "Higher mean accuracy is better. Lower standard deviation indicates more consistent fold performance."
                  : "Lower mean RMSE is better. Compare MAE and R² alongside RMSE; the bar lengths show relative RMSE, not a percentage score."}
                {" "}These results are estimates from this dataset and may be unstable when the dataset is small.
              </p>
            </section>
          )}

        </>

      )}

    </div>

  );

}

function evaluateBinaryThreshold(
  sourcePredictions: MLPrediction[],
  sourceLabels: string[],
  positiveLabel: string,
  threshold: number,
) {
  const negativeLabel = sourceLabels.find((label) => label !== positiveLabel);
  if (!negativeLabel || sourcePredictions.length === 0) return null;

  const hasProbabilities = sourcePredictions.every((prediction) =>
    typeof prediction.positiveProbability === "number"
    && Number.isFinite(prediction.positiveProbability),
  );
  if (!hasProbabilities) return null;

  const predictions = sourcePredictions.map((prediction) => {
    const predicted = (prediction.positiveProbability ?? 0) >= threshold ? positiveLabel : negativeLabel;
    return { ...prediction, predicted, correct: String(prediction.actual) === predicted };
  });
  const labels = [...sourceLabels].sort((a, b) => a.localeCompare(b));
  const confusionMatrix = labels.map(() => labels.map(() => 0));
  let correct = 0;

  predictions.forEach((prediction) => {
    const actualIndex = labels.indexOf(String(prediction.actual));
    const predictedIndex = labels.indexOf(String(prediction.predicted));
    if (actualIndex >= 0 && predictedIndex >= 0) confusionMatrix[actualIndex][predictedIndex] += 1;
    if (String(prediction.actual) === String(prediction.predicted)) correct += 1;
  });

  const classes = labels.map((label, index) => {
    const truePositive = confusionMatrix[index][index];
    const falsePositive = confusionMatrix.reduce((sum, row, rowIndex) => sum + (rowIndex === index ? 0 : row[index]), 0);
    const support = confusionMatrix[index].reduce((sum, value) => sum + value, 0);
    const predictedCount = truePositive + falsePositive;
    const falseNegative = support - truePositive;
    const precision = predictedCount === 0 ? 0 : truePositive / predictedCount;
    const recall = support === 0 ? 0 : truePositive / support;
    const f1Score = precision + recall === 0 ? 0 : (2 * precision * recall) / (precision + recall);
    return { label, precision, recall, f1Score, support, falseNegative };
  });

  const total = predictions.length;
  const average = (key: "precision" | "recall" | "f1Score", weighted: boolean) => {
    if (classes.length === 0) return 0;
    if (weighted) return total === 0 ? 0 : classes.reduce((sum, item) => sum + item[key] * item.support, 0) / total;
    return classes.reduce((sum, item) => sum + item[key], 0) / classes.length;
  };
  const positiveIndex = labels.indexOf(positiveLabel);
  const falsePositive = confusionMatrix.reduce((sum, row, rowIndex) => sum + (rowIndex === positiveIndex ? 0 : row[positiveIndex]), 0);
  const truePositive = confusionMatrix[positiveIndex]?.[positiveIndex] ?? 0;
  const falseNegative = classes.find((item) => item.label === positiveLabel)?.falseNegative ?? 0;
  const trueNegative = total - truePositive - falsePositive - falseNegative;

  return {
    predictions,
    labels,
    confusionMatrix,
    correct,
    total,
    accuracy: total === 0 ? 0 : correct / total,
    positiveLabel,
    negativeLabel,
    precision: truePositive + falsePositive === 0 ? 0 : truePositive / (truePositive + falsePositive),
    recall: truePositive + falseNegative === 0 ? 0 : truePositive / (truePositive + falseNegative),
    f1Score: truePositive + falsePositive === 0 || truePositive + falseNegative === 0
      ? 0
      : (2 * truePositive) / (2 * truePositive + falsePositive + falseNegative),
    falsePositiveRate: falsePositive + trueNegative === 0 ? 0 : falsePositive / (falsePositive + trueNegative),
    classificationReport: {
      classes: classes.map(({ label, precision, recall, f1Score, support }) => ({ label, precision, recall, f1Score, support })),
      macroAverage: {
        precision: average("precision", false),
        recall: average("recall", false),
        f1Score: average("f1Score", false),
      },
      weightedAverage: {
        precision: average("precision", true),
        recall: average("recall", true),
        f1Score: average("f1Score", true),
      },
    },
  };
}


function ActualVsPredictedChart({
  predictions,
}: {
  predictions: MLTrainingResult["predictions"];
}) {
  const points = predictions
    .map((prediction) => ({
      actual: Number(prediction.actual),
      predicted: Number(prediction.predicted),
    }))
    .filter((point) => Number.isFinite(point.actual) && Number.isFinite(point.predicted));

  if (points.length === 0) return null;

  const rawMin = Math.min(...points.flatMap((point) => [point.actual, point.predicted]));
  const rawMax = Math.max(...points.flatMap((point) => [point.actual, point.predicted]));
  const spread = rawMax - rawMin;
  const padding = spread === 0 ? Math.max(Math.abs(rawMin) * 0.1, 1) : spread * 0.08;
  const min = rawMin - padding;
  const max = rawMax + padding;
  const range = max - min || 1;
  const width = 720;
  const height = 320;
  const left = 62;
  const right = 22;
  const top = 18;
  const bottom = 48;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  const x = (value: number) => left + ((value - min) / range) * plotWidth;
  const y = (value: number) => top + plotHeight - ((value - min) / range) * plotHeight;
  const ticks = Array.from({ length: 5 }, (_, index) => min + (range * index) / 4);
  const formatAxis = (value: number) => Number(value.toPrecision(4)).toLocaleString();

  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div>
        <h3 style={{ margin: 0, color: "var(--dock-text, #e5ebe7)", fontSize: 13, fontWeight: 650 }}>Actual vs. predicted</h3>
        <p style={{ margin: "5px 0 0", color: "var(--dock-muted, #89968f)", fontSize: 12, lineHeight: 1.5 }}>Each point represents one held-out test row. Points closer to the diagonal line indicate more accurate predictions.</p>
      </div>
      <div style={{ padding: "12px 12px 8px", background: "#202422", border: "1px solid var(--dock-border, #343b37)", borderRadius: 6 }}>
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Scatter plot comparing actual target values with predicted values" style={{ display: "block", width: "100%", height: "auto", overflow: "visible" }}>
          {ticks.map((tick, index) => (
            <g key={index}>
              <line x1={left} x2={width - right} y1={y(tick)} y2={y(tick)} stroke="#39423d" strokeWidth="1" />
              <line x1={x(tick)} x2={x(tick)} y1={top} y2={top + plotHeight} stroke="#303934" strokeWidth="1" />
              <text x={left - 10} y={y(tick) + 4} textAnchor="end" fill="#9aa69f" fontSize="10">{formatAxis(tick)}</text>
              <text x={x(tick)} y={height - 25} textAnchor="middle" fill="#9aa69f" fontSize="10">{formatAxis(tick)}</text>
            </g>
          ))}
          <line x1={x(min)} y1={y(min)} x2={x(max)} y2={y(max)} stroke="#7c8981" strokeWidth="1.5" strokeDasharray="6 5" />
          {points.map((point, index) => (
            <circle key={index} cx={x(point.actual)} cy={y(point.predicted)} r="4.2" fill="var(--dock-accent, #35c487)" fillOpacity="0.78" stroke="#13271d" strokeWidth="1">
              <title>{`Actual: ${formatAxis(point.actual)} · Predicted: ${formatAxis(point.predicted)}`}</title>
            </circle>
          ))}
          <text x={left + plotWidth / 2} y={height - 4} textAnchor="middle" fill="#c2ccc5" fontSize="11">Actual values</text>
          <text x="15" y={top + plotHeight / 2} textAnchor="middle" fill="#c2ccc5" fontSize="11" transform={`rotate(-90 15 ${top + plotHeight / 2})`}>Predicted values</text>
        </svg>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 16, flexWrap: "wrap", color: "var(--dock-muted, #89968f)", fontSize: 10 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><span style={{ width: 8, height: 8, background: "var(--dock-accent, #35c487)", borderRadius: "50%" }} /> Test predictions</span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><span style={{ width: 18, borderTop: "1.5px dashed #7c8981" }} /> Perfect prediction</span>
        </div>
      </div>
    </section>
  );
}

function MulticlassROCSection({
  analysis,
}: {
  analysis: MLOneVsRestROCAnalysis;
}) {
  const width = 520;
  const height = 330;
  const left = 58;
  const right = 22;
  const top = 18;
  const bottom = 52;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  const x = (value: number) => left + Math.max(0, Math.min(1, value)) * plotWidth;
  const y = (value: number) => top + (1 - Math.max(0, Math.min(1, value))) * plotHeight;
  const ticks = [0, 0.2, 0.4, 0.6, 0.8, 1];

  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 14, padding: 14, border: "1px solid var(--dock-border, #343b37)", borderRadius: 6, background: "var(--dock-panel, #202422)" }}>
      <div>
        <h3 style={{ margin: 0, color: "var(--dock-text, #e5ebe7)", fontSize: 13, fontWeight: 650 }}>Multiclass ROC · One-vs-Rest</h3>
        <p style={{ margin: "5px 0 0", color: "var(--dock-muted, #89968f)", fontSize: 11, lineHeight: 1.5 }}>
          Each class is evaluated as the positive class against all remaining classes.
        </p>
      </div>

      <div className={styles.metricGrid}>
        <Metric label="Macro-average AUC" value={formatMetric(analysis.macroAuc, 4)} />
        <Metric label="Weighted-average AUC" value={formatMetric(analysis.weightedAuc, 4)} />
        <Metric label="Micro-average AUC" value={analysis.microAuc === null ? "—" : formatMetric(analysis.microAuc, 4)} />
      </div>

      <div style={{ width: "100%", overflow: "hidden" }}>
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Multiclass one-vs-rest ROC curves" style={{ display: "block", width: "100%", height: "auto", maxHeight: 330 }}>
          {ticks.map((tick) => (
            <g key={tick}>
              <line x1={left} x2={width - right} y1={y(tick)} y2={y(tick)} stroke="#39423d" strokeWidth="1" />
              <line x1={x(tick)} x2={x(tick)} y1={top} y2={top + plotHeight} stroke="#303934" strokeWidth="1" />
              <text x={left - 9} y={y(tick) + 4} textAnchor="end" fill="#9aa69f" fontSize="10">{tick.toFixed(1)}</text>
              <text x={x(tick)} y={height - 32} textAnchor="middle" fill="#9aa69f" fontSize="10">{tick.toFixed(1)}</text>
            </g>
          ))}
          <line x1={x(0)} y1={y(0)} x2={x(1)} y2={y(1)} stroke="#7c8981" strokeWidth="1.4" strokeDasharray="5 5" />
          {analysis.classes.map((item, index) => {
            const points = item.curve
              .map((point) => `${x(point.falsePositiveRate)},${y(point.truePositiveRate)}`)
              .join(" ");
            const hue = (145 + index * 67) % 360;
            return (
              <polyline
                key={item.label}
                points={points}
                fill="none"
                stroke={`hsl(${hue} 62% 52%)`}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <title>{`${item.label} · AUC ${formatMetric(item.auc, 4)}`}</title>
              </polyline>
            );
          })}
          {analysis.microCurve.length > 0 && (
            <polyline
              points={analysis.microCurve.map((point) => `${x(point.falsePositiveRate)},${y(point.truePositiveRate)}`).join(" ")}
              fill="none"
              stroke="#e5b85c"
              strokeWidth="2"
              strokeDasharray="5 3"
              strokeLinecap="round"
            >
              <title>{`Micro-average · AUC ${analysis.microAuc === null ? "unavailable" : formatMetric(analysis.microAuc, 4)}`}</title>
            </polyline>
          )}
          <text x={left + plotWidth / 2} y={height - 5} textAnchor="middle" fill="#c2ccc5" fontSize="11">False positive rate</text>
          <text x="15" y={top + plotHeight / 2} textAnchor="middle" fill="#c2ccc5" fontSize="11" transform={`rotate(-90 15 ${top + plotHeight / 2})`}>True positive rate</text>
        </svg>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 16px", color: "var(--dock-muted, #89968f)", fontSize: 10 }}>
        {analysis.classes.map((item, index) => {
          const hue = (145 + index * 67) % 360;
          return (
            <span key={item.label} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 14, height: 3, borderRadius: 2, background: `hsl(${hue} 62% 52%)` }} />
              {item.label}: AUC {formatMetric(item.auc, 4)}
            </span>
          );
        })}
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <span style={{ width: 14, height: 3, borderRadius: 2, background: "#e5b85c" }} />
          Micro average
        </span>
      </div>

      <p style={{ margin: 0, color: "var(--dock-muted, #89968f)", fontSize: 10, lineHeight: 1.5 }}>
        Macro AUC gives each supported class equal weight. Weighted AUC accounts for class support. Micro AUC pools all one-vs-rest decisions.
      </p>
    </section>
  );
}

function PrecisionRecallSection({
  analysis,
  selectedPoint,
}: {
  analysis: NonNullable<MLClassificationMetrics["precisionRecall"]>;
  selectedPoint?: { recall: number; precision: number };
}) {
  const width = 520;
  const height = 360;
  const left = 58;
  const right = 22;
  const top = 18;
  const bottom = 54;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  const x = (value: number) => left + Math.max(0, Math.min(1, value)) * plotWidth;
  const y = (value: number) => top + (1 - Math.max(0, Math.min(1, value))) * plotHeight;
  const ticks = [0, 0.2, 0.4, 0.6, 0.8, 1];
  const curve = analysis.curve
    .map((point) => `${x(point.recall)},${y(point.precision)}`)
    .join(" ");

  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 12, padding: 14, border: "1px solid var(--dock-border, #343b37)", borderRadius: 6, background: "var(--dock-panel, #202422)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
        <div>
          <h3 style={{ margin: 0, color: "var(--dock-text, #e5ebe7)", fontSize: 13, fontWeight: 650 }}>Precision–Recall curve</h3>
          <p style={{ margin: "5px 0 0", color: "var(--dock-muted, #89968f)", fontSize: 11, lineHeight: 1.5 }}>
            Precision against recall across classification thresholds. Positive class: {analysis.positiveLabel}.
          </p>
        </div>
        <div style={{ padding: "8px 12px", border: "1px solid #347b59", borderRadius: 6, background: "#202b25", minWidth: 104 }}>
          <span style={{ display: "block", color: "#9aaba1", fontSize: 9, letterSpacing: ".07em" }}>AVERAGE PRECISION</span>
          <strong style={{ display: "block", marginTop: 3, color: "#e5ebe7", fontSize: 21, fontVariantNumeric: "tabular-nums" }}>
            {formatMetric(analysis.averagePrecision, 4)}
          </strong>
        </div>
      </div>

      <div style={{ width: "100%", overflow: "hidden" }}>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={`Precision–Recall curve with average precision ${formatMetric(analysis.averagePrecision, 4)}. Positive class: ${analysis.positiveLabel}.`}
          style={{ display: "block", width: "100%", height: "auto", maxHeight: 360 }}
        >
          {ticks.map((tick) => (
            <g key={tick}>
              <line x1={left} x2={width - right} y1={y(tick)} y2={y(tick)} stroke="#39423d" strokeWidth="1" />
              <line x1={x(tick)} x2={x(tick)} y1={top} y2={top + plotHeight} stroke="#303934" strokeWidth="1" />
              <text x={left - 9} y={y(tick) + 4} textAnchor="end" fill="#9aa69f" fontSize="10">{tick.toFixed(1)}</text>
              <text x={x(tick)} y={height - 34} textAnchor="middle" fill="#9aa69f" fontSize="10">{tick.toFixed(1)}</text>
            </g>
          ))}
          <polyline
            points={curve}
            fill="none"
            stroke="var(--dock-accent, #35c487)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {analysis.curve.map((point, index) => (
            <circle
              key={`${point.recall}-${point.precision}-${index}`}
              cx={x(point.recall)}
              cy={y(point.precision)}
              r="3.2"
              fill="var(--dock-accent, #35c487)"
              stroke="#14251c"
              strokeWidth="1"
            >
              <title>{`Recall: ${formatMetric(point.recall, 3)} · Precision: ${formatMetric(point.precision, 3)} · Threshold: ${Number.isFinite(point.threshold) ? formatMetric(point.threshold, 4) : "initial"}`}</title>
            </circle>
          ))}
          {selectedPoint && (
            <g>
              <line x1={x(selectedPoint.recall)} x2={x(selectedPoint.recall)} y1={top} y2={top + plotHeight} stroke="#e5b85c" strokeWidth="1.4" strokeDasharray="4 4" />
              <line x1={left} x2={width - right} y1={y(selectedPoint.precision)} y2={y(selectedPoint.precision)} stroke="#e5b85c" strokeWidth="1.4" strokeDasharray="4 4" />
              <circle cx={x(selectedPoint.recall)} cy={y(selectedPoint.precision)} r="7" fill="#e5b85c" stroke="#17221c" strokeWidth="2">
                <title>{`Selected threshold · Recall: ${formatMetric(selectedPoint.recall, 3)} · Precision: ${formatMetric(selectedPoint.precision, 3)}`}</title>
              </circle>
            </g>
          )}
          <text x={left + plotWidth / 2} y={height - 7} textAnchor="middle" fill="#c2ccc5" fontSize="11">Recall</text>
          <text x="15" y={top + plotHeight / 2} textAnchor="middle" fill="#c2ccc5" fontSize="11" transform={`rotate(-90 15 ${top + plotHeight / 2})`}>Precision</text>
        </svg>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", color: "var(--dock-muted, #89968f)", fontSize: 10 }}>
        <span>Each point represents a probability threshold.</span>
        <span>Average Precision uses step-wise recall increments.</span>
      </div>
    </section>
  );
}

function ROCSection({
  roc,
  selectedPoint,
}: {
  roc: NonNullable<MLClassificationMetrics["roc"]>;
  selectedPoint?: { falsePositiveRate: number; truePositiveRate: number };
}) {
  const width = 520;
  const height = 360;
  const left = 58;
  const right = 22;
  const top = 18;
  const bottom = 54;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  const x = (value: number) => left + Math.max(0, Math.min(1, value)) * plotWidth;
  const y = (value: number) => top + (1 - Math.max(0, Math.min(1, value))) * plotHeight;
  const ticks = [0, 0.2, 0.4, 0.6, 0.8, 1];
  const curve = roc.curve.map((point) => `${x(point.falsePositiveRate)},${y(point.truePositiveRate)}`).join(" ");

  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 12, padding: 14, border: "1px solid var(--dock-border, #343b37)", borderRadius: 6, background: "var(--dock-panel, #202422)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
        <div>
          <h3 style={{ margin: 0, color: "var(--dock-text, #e5ebe7)", fontSize: 13, fontWeight: 650 }}>ROC curve</h3>
          <p style={{ margin: "5px 0 0", color: "var(--dock-muted, #89968f)", fontSize: 11, lineHeight: 1.5 }}>True positive rate against false positive rate across classification thresholds.</p>
        </div>
        <div style={{ padding: "8px 12px", border: "1px solid #347b59", borderRadius: 6, background: "#202b25", minWidth: 104 }}>
          <span style={{ display: "block", color: "#9aaba1", fontSize: 9, letterSpacing: ".07em" }}>AREA UNDER CURVE</span>
          <strong style={{ display: "block", marginTop: 3, color: "#e5ebe7", fontSize: 21, fontVariantNumeric: "tabular-nums" }}>{formatMetric(roc.auc, 4)}</strong>
        </div>
      </div>

      <div style={{ width: "100%", overflow: "hidden" }}>
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`ROC curve with AUC ${formatMetric(roc.auc, 4)}. Positive class: ${roc.positiveLabel}.`} style={{ display: "block", width: "100%", height: "auto", maxHeight: 360 }}>
          {ticks.map((tick) => (
            <g key={tick}>
              <line x1={left} x2={width - right} y1={y(tick)} y2={y(tick)} stroke="#39423d" strokeWidth="1" />
              <line x1={x(tick)} x2={x(tick)} y1={top} y2={top + plotHeight} stroke="#303934" strokeWidth="1" />
              <text x={left - 9} y={y(tick) + 4} textAnchor="end" fill="#9aa69f" fontSize="10">{tick.toFixed(1)}</text>
              <text x={x(tick)} y={height - 34} textAnchor="middle" fill="#9aa69f" fontSize="10">{tick.toFixed(1)}</text>
            </g>
          ))}
          <line x1={x(0)} y1={y(0)} x2={x(1)} y2={y(1)} stroke="#7c8981" strokeWidth="1.5" strokeDasharray="6 5" />
          <polyline points={curve} fill="none" stroke="var(--dock-accent, #35c487)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {roc.curve.map((point, index) => (
            <circle key={`${point.falsePositiveRate}-${point.truePositiveRate}-${index}`} cx={x(point.falsePositiveRate)} cy={y(point.truePositiveRate)} r="3.2" fill="var(--dock-accent, #35c487)" stroke="#14251c" strokeWidth="1">
              <title>{`FPR: ${formatMetric(point.falsePositiveRate, 3)} · TPR: ${formatMetric(point.truePositiveRate, 3)} · Threshold: ${Number.isFinite(point.threshold) ? formatMetric(point.threshold, 4) : "initial"}`}</title>
            </circle>
          ))}
          {selectedPoint && (
            <g>
              <line x1={x(selectedPoint.falsePositiveRate)} x2={x(selectedPoint.falsePositiveRate)} y1={top} y2={top + plotHeight} stroke="#e5b85c" strokeWidth="1.4" strokeDasharray="4 4" />
              <line x1={left} x2={width - right} y1={y(selectedPoint.truePositiveRate)} y2={y(selectedPoint.truePositiveRate)} stroke="#e5b85c" strokeWidth="1.4" strokeDasharray="4 4" />
              <circle cx={x(selectedPoint.falsePositiveRate)} cy={y(selectedPoint.truePositiveRate)} r="7" fill="#e5b85c" stroke="#17221c" strokeWidth="2">
                <title>{`Selected threshold · FPR: ${formatMetric(selectedPoint.falsePositiveRate, 3)} · TPR: ${formatMetric(selectedPoint.truePositiveRate, 3)}`}</title>
              </circle>
            </g>
          )}
          <text x={left + plotWidth / 2} y={height - 7} textAnchor="middle" fill="#c2ccc5" fontSize="11">False positive rate</text>
          <text x="15" y={top + plotHeight / 2} textAnchor="middle" fill="#c2ccc5" fontSize="11" transform={`rotate(-90 15 ${top + plotHeight / 2})`}>True positive rate</text>
        </svg>
      </div>

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", color: "var(--dock-muted, #89968f)", fontSize: 10 }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><span style={{ width: 18, borderTop: "3px solid var(--dock-accent, #35c487)" }} /> Model ROC</span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><span style={{ width: 18, borderTop: "1.5px dashed #7c8981" }} /> Random classifier baseline</span>
      </div>
      <p style={{ margin: 0, color: "var(--dock-muted, #89968f)", fontSize: 11, lineHeight: 1.5 }}>Positive class: <strong style={{ color: "var(--dock-text, #e5ebe7)" }}>{roc.positiveLabel}</strong>. Negative class: <strong style={{ color: "var(--dock-text, #e5ebe7)" }}>{roc.negativeLabel}</strong>. AUC measures how well the model ranks positive examples above negative examples; higher is better.</p>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {

  return (

    <div className={styles.metricCard}>

      <span>{label}</span>

      <strong>{value}</strong>

    </div>

  );

}

function getModelLabel(model: MLModel): string {
  const labels: Record<MLModel, string> = {
    "linear-regression": "Linear Regression",
    "ridge-regression": "Ridge Regression",
    "decision-tree-regressor": "Decision Tree Regression",
    "knn-classifier": "K-Nearest Neighbors",
    "logistic-regression": "Logistic Regression",
    "decision-tree-classifier": "Decision Tree Classifier",
    "naive-bayes-classifier": "Gaussian Naive Bayes",
  };

  return labels[model];
}

function getExperimentPrimaryMetric(experiment: MLExperimentRecord): { label: string; value: string } {
  if (experiment.result.task === "classification") {
    const metrics = experiment.result.metrics as MLClassificationMetrics;
    return {
      label: "Test accuracy",
      value: `${formatMetric(metrics.accuracy * 100, 2)}%`,
    };
  }

  const metrics = experiment.result.metrics as MLRegressionMetrics;
  return {
    label: "Test R²",
    value: formatMetric(metrics.r2, 4),
  };
}

function formatPrediction(value: string | number): string {

  return typeof value === "number"

    ? formatMetric(value, 5)

    : value;

}


function createMLRecordId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `ml-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
