import type {
  MLExperimentRecord,
  MLExperimentStore,
  MLSavedModelConfiguration,
} from "./machine-learning.types";

const STORAGE_KEY = "hackersharbor:dock:machine-learning:v1";
const SCHEMA_VERSION = 1 as const;

type Listener = (store: MLExperimentStore) => void;

function createEmptyStore(): MLExperimentStore {
  return {
    schemaVersion: SCHEMA_VERSION,
    experiments: [],
    savedModels: [],
  };
}

function cloneStore(store: MLExperimentStore): MLExperimentStore {
  return {
    schemaVersion: SCHEMA_VERSION,
    experiments: store.experiments.map((item) => ({
      ...item,
      options: {
        ...item.options,
        featureColumns: [...item.options.featureColumns],
      },
      result: {
        ...item.result,
        validationPredictions: item.result.validationPredictions.map(
          (prediction) => ({
            ...prediction,
            classProbabilities: prediction.classProbabilities
              ? { ...prediction.classProbabilities }
              : undefined,
          }),
        ),
        predictions: item.result.predictions.map((prediction) => ({
          ...prediction,
          classProbabilities: prediction.classProbabilities
            ? { ...prediction.classProbabilities }
            : undefined,
        })),
        featureImportances: item.result.featureImportances.map((feature) => ({
          ...feature,
        })),
        crossValidation: item.result.crossValidation
          ? {
              ...item.result.crossValidation,
              foldsResults: item.result.crossValidation.foldsResults.map(
                (fold) => ({
                  ...fold,
                  metrics: { ...fold.metrics },
                }),
              ),
            }
          : null,
        metrics: { ...item.result.metrics },
      },
      finalTestEvaluation: item.finalTestEvaluation
        ? {
            ...item.finalTestEvaluation,
            labels: [...item.finalTestEvaluation.labels],
            confusionMatrix: item.finalTestEvaluation.confusionMatrix.map(
              (row) => [...row],
            ),
            classificationReport: {
              classes:
                item.finalTestEvaluation.classificationReport.classes.map(
                  (metric) => ({ ...metric }),
                ),
              macroAverage: {
                ...item.finalTestEvaluation.classificationReport.macroAverage,
              },
              weightedAverage: {
                ...item.finalTestEvaluation.classificationReport.weightedAverage,
              },
            },
            predictions: item.finalTestEvaluation.predictions.map(
              (prediction) => ({
                ...prediction,
                classProbabilities: prediction.classProbabilities
                  ? { ...prediction.classProbabilities }
                  : undefined,
              }),
            ),
          }
        : null,
    })),
    savedModels: store.savedModels.map((item) => ({
      ...item,
      options: {
        ...item.options,
        featureColumns: [...item.options.featureColumns],
      },
    })),
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isArrayOfRecords(value: unknown): value is Record<string, unknown>[] {
  return Array.isArray(value) && value.every(isRecord);
}

function isPredictionArray(value: unknown): boolean {
  return isArrayOfRecords(value);
}

function isTrainingOptions(value: unknown): boolean {
  return isRecord(value) && Array.isArray(value.featureColumns);
}

function isCrossValidation(value: unknown): boolean {
  if (value === null) return true;
  if (!isRecord(value) || !Array.isArray(value.foldsResults)) return false;

  return value.foldsResults.every(
    (fold) => isRecord(fold) && isRecord(fold.metrics),
  );
}

function isFinalTestEvaluation(value: unknown): boolean {
  if (value === null) return true;
  if (!isRecord(value)) return false;

  const report = value.classificationReport;

  return (
    Array.isArray(value.labels) &&
    Array.isArray(value.confusionMatrix) &&
    value.confusionMatrix.every(Array.isArray) &&
    isRecord(report) &&
    isArrayOfRecords(report.classes) &&
    isRecord(report.macroAverage) &&
    isRecord(report.weightedAverage) &&
    isPredictionArray(value.predictions)
  );
}

function isTrainingResult(value: unknown): boolean {
  if (!isRecord(value)) return false;

  return (
    isRecord(value.metrics) &&
    isPredictionArray(value.validationPredictions) &&
    isPredictionArray(value.predictions) &&
    isArrayOfRecords(value.featureImportances) &&
    isCrossValidation(value.crossValidation)
  );
}

function isExperimentRecord(value: unknown): value is MLExperimentRecord {
  if (!isRecord(value)) return false;

  return (
    typeof value.id === "string" &&
    value.id.length > 0 &&
    typeof value.name === "string" &&
    typeof value.createdAt === "string" &&
    typeof value.updatedAt === "string" &&
    typeof value.datasetId === "string" &&
    typeof value.datasetName === "string" &&
    isTrainingOptions(value.options) &&
    isTrainingResult(value.result) &&
    (value.committedThreshold === null ||
      (typeof value.committedThreshold === "number" &&
        Number.isFinite(value.committedThreshold))) &&
    isFinalTestEvaluation(value.finalTestEvaluation)
  );
}

function isSavedModelConfiguration(
  value: unknown,
): value is MLSavedModelConfiguration {
  if (!isRecord(value)) return false;

  return (
    typeof value.id === "string" &&
    value.id.length > 0 &&
    typeof value.name === "string" &&
    typeof value.description === "string" &&
    typeof value.createdAt === "string" &&
    typeof value.updatedAt === "string" &&
    typeof value.datasetId === "string" &&
    typeof value.datasetName === "string" &&
    isTrainingOptions(value.options) &&
    (value.sourceExperimentId === null ||
      typeof value.sourceExperimentId === "string") &&
    (value.committedThreshold === null ||
      (typeof value.committedThreshold === "number" &&
        Number.isFinite(value.committedThreshold)))
  );
}

function parseStore(raw: string): MLExperimentStore {
  const parsed: unknown = JSON.parse(raw);

  if (!isRecord(parsed)) {
    throw new Error("The saved Machine Learning workspace data is invalid.");
  }

  if (parsed.schemaVersion !== SCHEMA_VERSION) {
    throw new Error(
      `Unsupported Machine Learning storage version: ${String(
        parsed.schemaVersion,
      )}.`,
    );
  }

  if (
    !Array.isArray(parsed.experiments) ||
    !Array.isArray(parsed.savedModels)
  ) {
    throw new Error("The saved Machine Learning workspace data is incomplete.");
  }

  const experiments = parsed.experiments.filter(isExperimentRecord);
  const savedModels = parsed.savedModels.filter(isSavedModelConfiguration);

  if (
    experiments.length !== parsed.experiments.length ||
    savedModels.length !== parsed.savedModels.length
  ) {
    throw new Error(
      "Some saved Machine Learning records are malformed. The original stored data has been left untouched.",
    );
  }

  return {
    schemaVersion: SCHEMA_VERSION,
    experiments,
    savedModels,
  };
}

/**
 * Persists Machine Learning experiment history and reusable model
 * configurations separately from the Dock dataset registry.
 *
 * This stores evaluation results and training recipes. It does not store
 * fitted estimators or guarantee that the source dataset still exists.
 */
export class MLExperimentPersistence {
  private store: MLExperimentStore = createEmptyStore();
  private hydrated = false;
  private persistenceError: string | null = null;
  private listeners = new Set<Listener>();

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);

    return () => {
      this.listeners.delete(listener);
    };
  }

  getPersistenceError(): string | null {
    return this.persistenceError;
  }

  isHydrated(): boolean {
    return this.hydrated;
  }

  hydrate(): MLExperimentStore {
    if (this.hydrated || typeof window === "undefined") {
      return this.getStore();
    }

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);

      if (raw) {
        this.store = parseStore(raw);
      }

      this.persistenceError = null;
    } catch (error) {
      this.persistenceError =
        error instanceof Error
          ? error.message
          : "Unable to load saved Machine Learning workspace data.";
    }

    this.hydrated = true;
    this.notify();

    return this.getStore();
  }

  getStore(): MLExperimentStore {
    return cloneStore(this.store);
  }

  getExperiments(): MLExperimentRecord[] {
    return this.getStore().experiments;
  }

  getExperimentById(id: string): MLExperimentRecord | null {
    const experiment = this.store.experiments.find((item) => item.id === id);

    if (!experiment) return null;

    return cloneStore({
      ...createEmptyStore(),
      experiments: [experiment],
    }).experiments[0] ?? null;
  }

  getSavedModels(): MLSavedModelConfiguration[] {
    return this.getStore().savedModels;
  }

  getSavedModelById(id: string): MLSavedModelConfiguration | null {
    const model = this.store.savedModels.find((item) => item.id === id);

    if (!model) return null;

    return {
      ...model,
      options: {
        ...model.options,
        featureColumns: [...model.options.featureColumns],
      },
    };
  }

  saveExperiment(record: MLExperimentRecord): boolean {
    if (!isExperimentRecord(record)) {
      this.persistenceError = "The experiment record is invalid.";
      this.notify();
      return false;
    }

    const nextStore = cloneStore(this.store);
    const index = nextStore.experiments.findIndex(
      (item) => item.id === record.id,
    );
    const safeRecord = cloneStore({
      ...createEmptyStore(),
      experiments: [record],
    }).experiments[0];

    if (!safeRecord) {
      this.persistenceError = "The experiment record could not be copied.";
      this.notify();
      return false;
    }

    if (index >= 0) {
      nextStore.experiments[index] = safeRecord;
    } else {
      nextStore.experiments.unshift(safeRecord);
    }

    return this.commit(nextStore);
  }

  deleteExperiment(id: string): boolean {
    const nextStore = cloneStore(this.store);
    const previousLength = nextStore.experiments.length;

    nextStore.experiments = nextStore.experiments.filter(
      (item) => item.id !== id,
    );

    if (nextStore.experiments.length === previousLength) {
      return false;
    }

    return this.commit(nextStore);
  }

  saveModelConfiguration(
    configuration: MLSavedModelConfiguration,
  ): boolean {
    if (!isSavedModelConfiguration(configuration)) {
      this.persistenceError = "The saved model configuration is invalid.";
      this.notify();
      return false;
    }

    const nextStore = cloneStore(this.store);
    const index = nextStore.savedModels.findIndex(
      (item) => item.id === configuration.id,
    );
    const safeConfiguration: MLSavedModelConfiguration = {
      ...configuration,
      options: {
        ...configuration.options,
        featureColumns: [...configuration.options.featureColumns],
      },
    };

    if (index >= 0) {
      nextStore.savedModels[index] = safeConfiguration;
    } else {
      nextStore.savedModels.unshift(safeConfiguration);
    }

    return this.commit(nextStore);
  }

  deleteSavedModel(id: string): boolean {
    const nextStore = cloneStore(this.store);
    const previousLength = nextStore.savedModels.length;

    nextStore.savedModels = nextStore.savedModels.filter(
      (item) => item.id !== id,
    );

    if (nextStore.savedModels.length === previousLength) {
      return false;
    }

    return this.commit(nextStore);
  }

  clearExperiments(): boolean {
    if (this.store.experiments.length === 0) return true;

    const nextStore = cloneStore(this.store);
    nextStore.experiments = [];

    return this.commit(nextStore);
  }

  clearSavedModels(): boolean {
    if (this.store.savedModels.length === 0) return true;

    const nextStore = cloneStore(this.store);
    nextStore.savedModels = [];

    return this.commit(nextStore);
  }

  private commit(nextStore: MLExperimentStore): boolean {
    if (!this.persist(nextStore)) {
      this.notify();
      return false;
    }

    this.store = nextStore;
    this.persistenceError = null;
    this.notify();

    return true;
  }

  private persist(nextStore: MLExperimentStore): boolean {
    if (!this.hydrated) {
      this.persistenceError =
        "Machine Learning storage has not been hydrated yet.";
      return false;
    }

    if (typeof window === "undefined") {
      this.persistenceError =
        "Machine Learning workspace data can only be saved in a browser.";
      return false;
    }

    try {
      const serialized = JSON.stringify(nextStore);
      window.localStorage.setItem(STORAGE_KEY, serialized);
      this.persistenceError = null;
      return true;
    } catch (error) {
      this.persistenceError =
        error instanceof Error
          ? error.message
          : "Unable to save Machine Learning workspace data.";
      return false;
    }
  }

  private notify(): void {
    const snapshot = this.getStore();

    this.listeners.forEach((listener) => {
      try {
        listener(cloneStore(snapshot));
      } catch (error) {
        console.error(
          "[MLExperimentPersistence] A subscriber failed while receiving an update.",
          error,
        );
      }
    });
  }
}

export const mlExperimentPersistence = new MLExperimentPersistence();
