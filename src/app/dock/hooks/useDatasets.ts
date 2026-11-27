
"use client";

import { useCallback, useEffect, useState } from "react";

import type { DockDataset } from "../types/dataset";
import { datasetRegistry } from "../services/datasets/DatasetRegistry";

export function useDatasets() {
  const [datasets, setDatasets] = useState<DockDataset[]>(() =>
    datasetRegistry.getAll(),
  );

  useEffect(() => {
    let isMounted = true;

    const refresh = () => {
      if (!isMounted) return;

      setDatasets(datasetRegistry.getAll());
    };

    // Subscribe before hydration so updates during hydration are not missed.
    const unsubscribe = datasetRegistry.subscribe(refresh);

    datasetRegistry.hydrateFromStorage();
    refresh();

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  const removeDataset = useCallback((id: string) => {
    datasetRegistry.remove(id);
  }, []);

  const clearDatasets = useCallback(() => {
    datasetRegistry.clear();
  }, []);

  return {
    datasets,
    removeDataset,
    clearDatasets,
    persistenceError: datasetRegistry.getPersistenceError(),
  };
}
