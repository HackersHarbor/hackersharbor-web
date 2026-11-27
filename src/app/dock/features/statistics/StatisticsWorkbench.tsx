"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  BarChart3,
  Database,
  Hash,
  Info,
  Rows3,
  Sigma,
} from "lucide-react";

import { datasetRegistry } from "../../services/datasets/DatasetRegistry";
import { useDatasets } from "../../hooks/useDatasets";

import {
  calculateCategorySummary,
  calculateCorrelationMatrix,
  calculateNumericSummary,
  createHistogram,
  formatNumber,
  getColumnProfiles,
  toNumeric,
} from "./statistics.utils";

import type { StatisticsTab } from "./statistics.types";

import styles from "./statistics.module.css";

export default function StatisticsWorkbench() {
  const { datasets } = useDatasets();

  const readyDatasets = useMemo(
    () => datasets.filter((dataset) => dataset.status === "ready"),
    [datasets],
  );

  const [selectedDatasetId, setSelectedDatasetId] = useState("");
  const [selectedNumericColumn, setSelectedNumericColumn] = useState("");
  const [selectedCategoryColumn, setSelectedCategoryColumn] = useState("");
  const [activeTab, setActiveTab] =
    useState<StatisticsTab>("overview");

  const effectiveDatasetId =
    readyDatasets.find(
      (dataset) => dataset.id === selectedDatasetId,
    )?.id ??
    readyDatasets[0]?.id ??
    "";

  const selectedDataset = readyDatasets.find(
    (dataset) => dataset.id === effectiveDatasetId,
  );

  const rows = useMemo(
    () =>
      effectiveDatasetId
        ? datasetRegistry.getRows(effectiveDatasetId)
        : [],
    [effectiveDatasetId, datasets],
  );

  const columnNames = useMemo(
    () =>
      selectedDataset?.columns.map((column) => column.name) ??
      (rows.length > 0 ? Object.keys(rows[0]) : []),
    [selectedDataset, rows],
  );

  const profiles = useMemo(
    () => getColumnProfiles(rows, columnNames),
    [rows, columnNames],
  );

  const numericColumns = useMemo(
    () =>
      profiles
        .filter((profile) => profile.type === "numeric")
        .map((profile) => profile.name),
    [profiles],
  );

  const categoricalColumns = useMemo(
    () =>
      profiles
        .filter((profile) => profile.type === "categorical")
        .map((profile) => profile.name),
    [profiles],
  );

  const effectiveNumericColumn = numericColumns.includes(
    selectedNumericColumn,
  )
    ? selectedNumericColumn
    : numericColumns[0] ?? "";

  const effectiveCategoryColumn = categoricalColumns.includes(
    selectedCategoryColumn,
  )
    ? selectedCategoryColumn
    : categoricalColumns[0] ?? "";

  const numericSummary = useMemo(
    () =>
      effectiveNumericColumn
        ? calculateNumericSummary(effectiveNumericColumn, rows)
        : null,
    [effectiveNumericColumn, rows],
  );

  const categorySummary = useMemo(
    () =>
      effectiveCategoryColumn
        ? calculateCategorySummary(effectiveCategoryColumn, rows)
        : null,
    [effectiveCategoryColumn, rows],
  );

  const histogram = useMemo(() => {
    if (!effectiveNumericColumn) return [];

    const values = rows
      .map((row) => toNumeric(row[effectiveNumericColumn]))
      .filter((value): value is number => value !== null);

    return createHistogram(values);
  }, [effectiveNumericColumn, rows]);

  const correlationMatrix = useMemo(
    () => calculateCorrelationMatrix(numericColumns, rows),
    [numericColumns, rows],
  );

  const missingCells = profiles.reduce(
    (total, profile) => total + profile.missing,
    0,
  );

  const totalCells = rows.length * columnNames.length;

  const missingPercentage =
    totalCells > 0 ? (missingCells / totalCells) * 100 : 0;

  const maximumBinCount = Math.max(
    1,
    ...histogram.map((bin) => bin.count),
  );

  const maximumCategoryCount = Math.max(
    1,
    ...(categorySummary?.frequencies.map(
      (item) => item.count,
    ) ?? []),
  );

  if (readyDatasets.length === 0) {
    return (
      <section className={styles.workbench}>
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>
            <Database size={23} />
          </div>

          <h2>No datasets available</h2>

          <p>
            Import a dataset in Data Explorer to begin statistical
            analysis. Your imported and cleaned datasets will
            appear here automatically.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.workbench}>
      <header className={styles.header}>
        <div className={styles.heading}>
          <div className={styles.headingIcon}>
            <BarChart3 size={19} />
          </div>

          <div>
            <h1>Statistics</h1>
            <p>
              Explore distributions, descriptive measures, and
              relationships across your datasets.
            </p>
          </div>
        </div>

        <div className={styles.datasetControl}>
          <label htmlFor="statistics-dataset">Dataset</label>

          <select
            id="statistics-dataset"
            value={effectiveDatasetId}
            onChange={(event) => {
              setSelectedDatasetId(event.target.value);
              setSelectedNumericColumn("");
              setSelectedCategoryColumn("");
            }}
          >
            {readyDatasets.map((dataset) => (
              <option key={dataset.id} value={dataset.id}>
                {dataset.name}
              </option>
            ))}
          </select>
        </div>
      </header>

      <div className={styles.datasetMeta}>
        <span>
          <Database size={13} />
          {selectedDataset?.name ?? "Selected dataset"}
        </span>

        <span>
          <Rows3 size={13} />
          {formatNumber(rows.length)} rows
        </span>

        <span>
          <Hash size={13} />
          {formatNumber(columnNames.length)} columns
        </span>

        <span>
          <Activity size={13} />
          {formatNumber(missingPercentage)}% missing
        </span>
      </div>

      <nav className={styles.tabs} aria-label="Statistics sections">
        <button
          type="button"
          className={activeTab === "overview" ? styles.activeTab : ""}
          onClick={() => setActiveTab("overview")}
        >
          Overview
        </button>

        <button
          type="button"
          className={
            activeTab === "distributions" ? styles.activeTab : ""
          }
          onClick={() => setActiveTab("distributions")}
        >
          Distributions
        </button>

        <button
          type="button"
          className={
            activeTab === "correlations" ? styles.activeTab : ""
          }
          onClick={() => setActiveTab("correlations")}
        >
          Correlations
        </button>
      </nav>

      {activeTab === "overview" && (
        <div className={styles.content}>
          <div className={styles.sectionHeading}>
            <div>
              <h2>Dataset summary</h2>
              <p>
                High-level statistical profile of the selected dataset.
              </p>
            </div>
          </div>

          <div className={styles.metricGrid}>
            <div className={styles.metric}>
              <span>Total observations</span>
              <strong>{formatNumber(rows.length)}</strong>
              <small>Available rows</small>
            </div>

            <div className={styles.metric}>
              <span>Variables</span>
              <strong>{formatNumber(columnNames.length)}</strong>
              <small>Available columns</small>
            </div>

            <div className={styles.metric}>
              <span>Numeric variables</span>
              <strong>{formatNumber(numericColumns.length)}</strong>
              <small>Suitable for numerical analysis</small>
            </div>

            <div className={styles.metric}>
              <span>Missing cells</span>
              <strong>{formatNumber(missingCells)}</strong>
              <small>{formatNumber(missingPercentage)}% of all cells</small>
            </div>
          </div>

          <div className={styles.analysisGrid}>
            <section className={styles.panel}>
              <div className={styles.panelHeader}>
                <div>
                  <h3>Descriptive statistics</h3>
                  <p>Numerical summary for a selected variable.</p>
                </div>

                <select
                  aria-label="Select numeric variable"
                  value={effectiveNumericColumn}
                  onChange={(event) =>
                    setSelectedNumericColumn(event.target.value)
                  }
                  disabled={numericColumns.length === 0}
                >
                  {numericColumns.length === 0 && (
                    <option value="">No numeric variables</option>
                  )}

                  {numericColumns.map((column) => (
                    <option key={column} value={column}>
                      {column}
                    </option>
                  ))}
                </select>
              </div>

              {numericSummary ? (
                <div className={styles.statisticsTable}>
                  {[
                    ["Observations", numericSummary.count],
                    ["Missing values", numericSummary.missing],
                    ["Mean", formatNumber(numericSummary.mean)],
                    ["Median", formatNumber(numericSummary.median)],
                    ["Mode", formatNumber(numericSummary.mode)],
                    ["Standard deviation", formatNumber(numericSummary.standardDeviation)],
                    ["Variance", formatNumber(numericSummary.variance)],
                    ["Minimum", formatNumber(numericSummary.min)],
                    ["Maximum", formatNumber(numericSummary.max)],
                    ["Range", formatNumber(numericSummary.range)],
                    ["First quartile (Q1)", formatNumber(numericSummary.q1)],
                    ["Third quartile (Q3)", formatNumber(numericSummary.q3)],
                    ["Interquartile range", formatNumber(numericSummary.iqr)],
                  ].map(([label, value]) => (
                    <div
                      className={styles.statisticRow}
                      key={String(label)}
                    >
                      <span>{label}</span>
                      <strong>{value}</strong>
                    </div>
                  ))}
                </div>
              ) : (
                <div className={styles.inlineEmpty}>
                  No usable numeric values were found in this dataset.
                </div>
              )}
            </section>

            <section className={styles.panel}>
              <div className={styles.panelHeader}>
                <div>
                  <h3>Category frequencies</h3>
                  <p>
                    Most common values in a categorical variable.
                  </p>
                </div>

                <select
                  aria-label="Select categorical variable"
                  value={effectiveCategoryColumn}
                  onChange={(event) =>
                    setSelectedCategoryColumn(event.target.value)
                  }
                  disabled={categoricalColumns.length === 0}
                >
                  {categoricalColumns.length === 0 && (
                    <option value="">No categorical variables</option>
                  )}

                  {categoricalColumns.map((column) => (
                    <option key={column} value={column}>
                      {column}
                    </option>
                  ))}
                </select>
              </div>

              {categorySummary ? (
                <>
                  <div className={styles.categoryMeta}>
                    <span>
                      {formatNumber(categorySummary.unique)} unique values
                    </span>
                    <span>
                      {formatNumber(categorySummary.missing)} missing
                    </span>
                  </div>

                  <div className={styles.frequencyList}>
                    {categorySummary.frequencies.map((item) => (
                      <div
                        className={styles.frequencyItem}
                        key={item.value}
                      >
                        <div className={styles.frequencyLabel}>
                          <span title={item.value}>{item.value}</span>
                          <strong>{formatNumber(item.count)}</strong>
                        </div>

                        <div className={styles.frequencyTrack}>
                          <div
                            className={styles.frequencyFill}
                            style={{
                              width: `${
                                (item.count / maximumCategoryCount) * 100
                              }%`,
                            }}
                          />
                        </div>

                        <small>
                          {formatNumber(item.percentage)}%
                        </small>
                      </div>
                    ))}
                  </div>

                  {categorySummary.frequencies.length === 0 && (
                    <div className={styles.inlineEmpty}>
                      No category values are available.
                    </div>
                  )}
                </>
              ) : (
                <div className={styles.inlineEmpty}>
                  No categorical variables were found in this dataset.
                </div>
              )}
            </section>
          </div>

          <section className={styles.panel}>
            <div className={styles.panelHeader}>
              <div>
                <h3>Column profile</h3>
                <p>
                  Variable types, available values, and missing observations.
                </p>
              </div>
            </div>

            <div className={styles.tableWrap}>
              <table className={styles.profileTable}>
                <thead>
                  <tr>
                    <th>Column</th>
                    <th>Detected type</th>
                    <th>Available values</th>
                    <th>Missing</th>
                    <th>Unique values</th>
                  </tr>
                </thead>

                <tbody>
                  {profiles.map((profile) => (
                    <tr key={profile.name}>
                      <td>{profile.name}</td>
                      <td>
                        <span className={styles.typeLabel}>
                          {profile.type}
                        </span>
                      </td>
                      <td>{formatNumber(profile.count)}</td>
                      <td>{formatNumber(profile.missing)}</td>
                      <td>{formatNumber(profile.unique)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {profiles.length === 0 && (
                <div className={styles.inlineEmpty}>
                  No columns are available for analysis.
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      {activeTab === "distributions" && (
        <div className={styles.content}>
          <div className={styles.sectionHeading}>
            <div>
              <h2>Distribution analysis</h2>
              <p>
                Inspect the frequency distribution of a numerical variable.
              </p>
            </div>

            <select
              aria-label="Select distribution variable"
              value={effectiveNumericColumn}
              onChange={(event) =>
                setSelectedNumericColumn(event.target.value)
              }
              disabled={numericColumns.length === 0}
            >
              {numericColumns.length === 0 && (
                <option value="">No numeric variables</option>
              )}

              {numericColumns.map((column) => (
                <option key={column} value={column}>
                  {column}
                </option>
              ))}
            </select>
          </div>

          <section className={styles.panel}>
            <div className={styles.panelHeader}>
              <div>
                <h3>Histogram</h3>
                <p>
                  {effectiveNumericColumn
                    ? `Distribution of ${effectiveNumericColumn}`
                    : "Select a numerical variable to view its distribution."}
                </p>
              </div>
            </div>

            {histogram.length > 0 ? (
              <div className={styles.histogram}>
                {histogram.map((bin, index) => (
                  <div
                    className={styles.histogramColumn}
                    key={index}
                  >
                    <div className={styles.histogramBarArea}>
                      <span className={styles.histogramCount}>
                        {bin.count}
                      </span>

                      <div
                        className={styles.histogramBar}
                        style={{
                          height: `${Math.max(
                            3,
                            (bin.count / maximumBinCount) * 100,
                          )}%`,
                        }}
                      />
                    </div>

                    <span className={styles.histogramLabel}>
                      {formatNumber(bin.start)}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className={styles.inlineEmpty}>
                No numerical observations are available to build a histogram.
              </div>
            )}

            {histogram.length > 0 && (
              <div className={styles.chartFooter}>
                <span>
                  Bin ranges are calculated from the observed values.
                </span>
                <span>
                  {formatNumber(numericSummary?.count)} observations
                </span>
              </div>
            )}
          </section>

          {numericSummary && (
            <section className={styles.panel}>
              <div className={styles.panelHeader}>
                <div>
                  <h3>Distribution measures</h3>
                  <p>
                    Measures describing the spread and center of the data.
                  </p>
                </div>
              </div>

              <div className={styles.metricGrid}>
                <div className={styles.metric}>
                  <span>Mean</span>
                  <strong>{formatNumber(numericSummary.mean)}</strong>
                </div>

                <div className={styles.metric}>
                  <span>Median</span>
                  <strong>{formatNumber(numericSummary.median)}</strong>
                </div>

                <div className={styles.metric}>
                  <span>Standard deviation</span>
                  <strong>
                    {formatNumber(numericSummary.standardDeviation)}
                  </strong>
                </div>

                <div className={styles.metric}>
                  <span>Interquartile range</span>
                  <strong>{formatNumber(numericSummary.iqr)}</strong>
                </div>
              </div>
            </section>
          )}
        </div>
      )}

      {activeTab === "correlations" && (
        <div className={styles.content}>
          <div className={styles.sectionHeading}>
            <div>
              <h2>Correlation analysis</h2>
              <p>
                Pearson correlation coefficients between numerical variables.
              </p>
            </div>
          </div>

          {numericColumns.length >= 2 ? (
            <section className={styles.panel}>
              <div className={styles.panelHeader}>
                <div>
                  <h3>Correlation matrix</h3>
                  <p>
                    Values range from -1 to +1. Diagonal values represent
                    self-correlation.
                  </p>
                </div>
              </div>

              <div className={styles.tableWrap}>
                <table className={styles.correlationTable}>
                  <thead>
                    <tr>
                      <th>Variable</th>

                      {numericColumns.map((column) => (
                        <th key={column}>{column}</th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {correlationMatrix.map((row) => (
                      <tr key={row.column}>
                        <th>{row.column}</th>

                        {row.values.map((cell) => {
                          const value = cell.value;
                          const intensity =
                            value === null ? 0 : Math.abs(value);

                          return (
                            <td
                              key={cell.column}
                              data-strength={
                                intensity >= 0.7 ? "high" : "normal"
                              }
                            >
                              {formatNumber(value)}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className={styles.correlationNote}>
                <Info size={14} />
                <span>
                  Correlation measures linear association. It does not
                  establish causation. Pairs with insufficient variation
                  or fewer than two complete observations are shown as
                  unavailable.
                </span>
              </div>
            </section>
          ) : (
            <section className={styles.panel}>
              <div className={styles.inlineEmpty}>
                At least two numerical variables are required to calculate
                a correlation matrix.
              </div>
            </section>
          )}
        </div>
      )}

      <footer className={styles.footer}>
        <span>
          <Sigma size={13} />
          Statistical calculations use the current registered dataset rows.
        </span>

        <span>
          {formatNumber(rows.length)} observations ·{" "}
          {formatNumber(columnNames.length)} variables
        </span>
      </footer>
    </section>
  );
}
