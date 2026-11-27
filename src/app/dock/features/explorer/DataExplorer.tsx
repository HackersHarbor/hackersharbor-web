"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import { createPortal } from "react-dom";

import * as duckdb from "@duckdb/duckdb-wasm";

import * as XLSX from "xlsx";

import CodeMirror from "@uiw/react-codemirror";
import { sql } from "@codemirror/lang-sql";
import { python } from "@codemirror/lang-python";
import { Decoration, EditorView, keymap } from "@codemirror/view";
import { EditorSelection, StateEffect, StateField } from "@codemirror/state";
import { autocompletion, completionKeymap, type CompletionContext } from "@codemirror/autocomplete";

import {
  Folder,
  Eye,
  Columns3,
  Sparkles,
  CalendarDays,
  BookOpen,
  Bookmark,
  Check,
  ShieldCheck,
  Workflow,
  PanelLeftClose,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Play,
  Square,
  Save,
  MoreVertical,
  FileCode2,
  Pencil,
  X,
} from "lucide-react";

import { useDatasets } from "../../hooks/useDatasets";

import { useDatasetImport } from "../../hooks/useDatasetImport";

import { datasetImportService } from "../../services/datasets/DatasetImportService";

import { datasetRegistry } from "../../services/datasets/DatasetRegistry";

import type { DockDataset } from "../../types/dataset";

import DatasetUpload from "./DatasetUpload";

import DatasetPreview from "./DatasetPreview";

import SchemaPanel from "./SchemaPanel";

import DataQualityPanel, { type QualityAction } from "./DataQualityPanel";

import MissingValuesPanel from "./MissingValuesPanel";

import DuplicateRowsPanel from "./DuplicateRowsPanel";

import TransformationPipelinePanel from "./TransformationPipelinePanel";
import SmartCleaningWorkbench from "./SmartCleaningWorkbench";
import EDAWorkspace from "./EDAWorkspace";
import { dataQualityEngine } from "./engine/DataQualityEngine";
import { registerDefaultDetectors } from "./engine/registerDefaultDetectors";

import styles from "./data-explorer.module.css";

const PYTHON_EDITOR_MODES = [
  { id: "EDA", name: "Exploratory Data Analysis" },
  { id: "DV", name: "Data Visualization" },
  { id: "ML", name: "Machine Learning" },
  { id: "DL", name: "Deep Learning" },
] as const;

type PythonWorkspaceMode = (typeof PYTHON_EDITOR_MODES)[number]["id"];

const pythonExportMenuItemStyle = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  width: "100%",
  padding: "7px 9px",
  border: 0,
  borderRadius: 5,
  background: "transparent",
  color: "#d6e0d9",
  fontSize: 10,
  textAlign: "left" as const,
  whiteSpace: "nowrap",
  cursor: "pointer",
};

const setSqlErrorLineEffect = StateEffect.define<number | null>();

const sqlErrorLineField = StateField.define<import("@codemirror/view").DecorationSet>({
  create: () => Decoration.none,
  update: (decorations, transaction) => {
    decorations = decorations.map(transaction.changes);
    for (const effect of transaction.effects) {
      if (effect.is(setSqlErrorLineEffect)) {
        if (effect.value === null) {
          decorations = Decoration.none;
        } else {
          const lineNumber = Math.max(1, Math.min(effect.value, transaction.state.doc.lines));
          const line = transaction.state.doc.line(lineNumber);
          decorations = Decoration.set([
            Decoration.line({
              attributes: { class: "cm-sql-error-line" },
            }).range(line.from),
          ]);
        }
      }
    }
    return decorations;
  },
  provide: (field) => EditorView.decorations.from(field),
});

function getSqlErrorLine(message: string): number | null {
  const match = message.match(/\bLINE\s+(\d+)\s*:/i);
  if (match) return Number(match[1]);

  if (/does not exist|not found|catalog error/i.test(message)) {
    return 1;
  }

  return null;
}

function getFriendlySqlError(message: string): string {
  const missingTable = message.match(/table(?:\s+with\s+name)?\s+[`"']?([\w.-]+)[`"']?\s+does not exist/i);
  if (missingTable) {
    return `Table "${missingTable[1]}" could not be found. Check the table name and make sure the dataset has been imported.`;
  }

  if (/column .* does not exist|column .* not found/i.test(message)) {
    return "A column in this query could not be found. Check the column spelling and the selected dataset schema.";
  }

  if (/syntax error|parser error/i.test(message)) {
    return "There's a SQL syntax error. Check the highlighted line for a missing comma, quote, or keyword.";
  }

  return "The SQL query could not be executed. Review the technical details to identify the cause.";
}

const dockEditorTheme = EditorView.theme(
  {
    "&": {
      height: "100%",
      minHeight: "100%",
      backgroundColor: "#1e1e1e",
      color: "#e0e0e0",
      fontSize: "12px",
    },
    ".cm-scroller": {
      overflow: "auto",
      fontFamily: "ui-monospace, SFMono-Regular, Consolas, monospace",
      lineHeight: "19px",
    },
    ".cm-content": {
      minHeight: "100%",
      padding: "10px 12px",
      caretColor: "#8bcf9b",
    },
    ".cm-gutters": {
      backgroundColor: "#1e1e1e",
      color: "#6c6c6c",
      borderRight: "1px solid #2d2d2d",
    },
    ".cm-activeLineGutter": {
      backgroundColor: "#29332c !important",
      color: "#a5c5aa !important",
    },
    ".cm-activeLine": {
      backgroundColor: "#252d27 !important",
    },
    ".cm-sql-error-line": {
      backgroundColor: "rgba(190, 68, 68, 0.16)",
      borderLeft: "2px solid #e07878",
    },
    ".cm-cursor, .cm-dropCursor": {
      borderLeftColor: "#8bcf9b",
    },
    "&.cm-focused .cm-selectionBackground, .cm-selectionBackground": {
      backgroundColor: "#31543b !important",
    },
    ".cm-tooltip, .cm-tooltip-autocomplete": {
      border: "1px solid #405447 !important",
      backgroundColor: "#202722 !important",
      color: "#e0e8e1 !important",
      boxShadow: "0 8px 24px rgba(0, 0, 0, 0.32)",
    },
    ".cm-tooltip-autocomplete ul": {
      backgroundColor: "#202722 !important",
      color: "#e0e8e1 !important",
    },
    ".cm-tooltip-autocomplete ul li": {
      padding: "3px 8px",
      backgroundColor: "#202722 !important",
      color: "#d8e2da !important",
    },
    ".cm-tooltip-autocomplete ul li[aria-selected], .cm-tooltip-autocomplete ul li[aria-selected=\"true\"]": {
      backgroundColor: "#344b3a !important",
      color: "#f1f7f2 !important",
    },
    ".cm-completionIcon": {
      opacity: "0.85",
    },
    ".cm-completionMatchedText": {
      color: "#a5d6ad !important",
      textDecoration: "none",
      fontWeight: "700",
    },
    ".cm-completionDetail": {
      color: "#9aa99d",
      marginLeft: "10px",
    },
  },
  { dark: true },
);

// Dock Studio runs Python in its dedicated persistent Web Worker.
// Keep this worker separate from the Practice Python Worker.
type DockPythonWorkerResponse = {
  id?: number;
  type: string;
  success?: boolean;
  version?: string;
  message?: string;
  stdout?: string;
  stderr?: string;
  result?: string;
  error?: string;
  stack?: string;
  elapsedMs?: number;
  packages?: string[];
};

type DockPythonWorkerRequestType = "initialize" | "load-packages" | "run";

// Worker requests are bounded so a stalled Pyodide runtime cannot leave the
// editor permanently busy. A timeout terminates the worker because Web Workers
// cannot reliably interrupt an already-running synchronous Python operation.
const DOCK_PYTHON_WORKER_TIMEOUTS = {
  initialize: 120_000,
  "load-packages": 240_000,
  run: 180_000,
} as const;


type WorkspaceKind =

  | "sql"

  | "python"

  | "dataset"

  | "quality"

  | "clean"

  | "pipeline"

  | "schema";

type WorkspaceTab = {

  id: string;

  kind: WorkspaceKind;

  title: string;

  datasetId?: string;

  tool?: QualityAction;

};

type SavedDockWorkspace = {
  tabs?: WorkspaceTab[];
  sqlText?: Record<string, string>;
  pythonText?: Record<string, string>;
  activeTabId?: string;
};

function readSavedDockWorkspace(): SavedDockWorkspace | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem("dock-studio-workspace-v1");
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedDockWorkspace;
    if (!parsed || !Array.isArray(parsed.tabs)) return null;
    const validTabs = parsed.tabs.filter((tab) =>
      tab && typeof tab.id === "string" && typeof tab.title === "string" &&
      ["sql", "python", "dataset", "quality", "clean", "pipeline", "schema"].includes(tab.kind),
    );
    return { ...parsed, tabs: validTabs };
  } catch {
    return null;
  }
}

type ResultRow = Record<string, unknown>;

type WorkspaceResult = {

  resultRows: ResultRow[];

  resultColumns: string[];

  resultMode: "table" | "output" | "ml";

  resultView: "table" | "chart";

  output: string;

  engineError: string;

  elapsedMs: number | null;

  totalRows?: number;


  chartImage?: string;
  chartImages?: string[];
  mlLeaderboard?: {
    task: "classification" | "regression";
    rows: Array<Record<string, string | number | null>>;
    errors: Record<string, string>;
  };
};

const EMPTY_WORKSPACE_RESULT: WorkspaceResult = {

  resultRows: [],

  resultColumns: [],

  resultMode: "table",

  resultView: "table",

  output: "",

  engineError: "",

  elapsedMs: null,

  totalRows: 0,

};

const DEFAULT_SQL = `-- Query an imported dataset
SELECT *
FROM {{table}};`;

const EMPTY_SQL_STARTER = `-- Upload a dataset to start querying
-- Select a dataset in Explorer to populate this query.`;

const DEFAULT_PYTHON = `# The selected dataset is available as a pandas DataFrame named data.

# Imported datasets are available through datasets (records) and dataframes (DataFrames).

print(f"Rows: {len(data)}")

print(f"Columns: {list(data.columns)}")

print("Missing values:")

print(data.isna().sum().to_dict())

`;

function sqlName(name: string): string {

  return (

    (name || "dataset")

      .replace(/[^a-zA-Z0-9_]/g, "_")

      .replace(/^[^a-zA-Z_]+/, "table") || "dataset"

  );

}

function sqlIdentifier(name: string): string {

  return `"${name.replace(/"/g, '""')}"`;

}


function datasetTableBase(dataset: DockDataset): string {
  const sourceName = (dataset.fileName || dataset.name).replace(/\.csv$/i, "");
  return sqlName(sourceName.replace(/\s+\(\d+\)$/, ""));
}

function getDatasetTableName(
  dataset: DockDataset,
  allDatasets: DockDataset[],
): string {
  const targetIndex = allDatasets.findIndex((item) => item.id === dataset.id);
  const preceding = targetIndex < 0 ? [] : allDatasets.slice(0, targetIndex);
  const used = new Set<string>();

  for (const item of preceding) {
    const base = datasetTableBase(item);
    let candidate = base;
    let suffix = 2;
    while (used.has(candidate)) {
      candidate = `${base}_${suffix}`;
      suffix += 1;
    }
    used.add(candidate);
  }

  const base = datasetTableBase(dataset);
  let candidate = base;
  let suffix = 2;
  while (used.has(candidate)) {
    candidate = `${base}_${suffix}`;
    suffix += 1;
  }
  return candidate;
}


// Use the BigInt constructor instead of bigint literals so this file also
// compiles when the TypeScript target is below ES2020.
const BIGINT_MIN = BigInt("-9223372036854775808");
const BIGINT_MAX = BigInt("9223372036854775807");
const HUGEINT_MIN = BigInt("-170141183460469231731687303715884105728");
const HUGEINT_MAX = BigInt("170141183460469231731687303715884105727");

function integerDuckType(rows: Record<string, unknown>[], columnName: string): string {
  let needsHugeInt = false;

  for (const row of rows) {
    const value = row[columnName];
    if (value === null || value === undefined || value === "") continue;

    const text = typeof value === "bigint" ? value.toString() : String(value).trim();
    if (!/^[+-]?\d+$/.test(text)) return "VARCHAR";

    try {
      const integer = BigInt(text);
      if (integer < HUGEINT_MIN || integer > HUGEINT_MAX) return "VARCHAR";
      if (integer < BIGINT_MIN || integer > BIGINT_MAX) needsHugeInt = true;
    } catch {
      return "VARCHAR";
    }
  }

  return needsHugeInt ? "HUGEINT" : "BIGINT";
}

function duckDbColumnType(
  column: DockDataset["columns"][number],
  rows: Record<string, unknown>[],
): string {
  switch (column.type) {
    case "integer":
      return integerDuckType(rows, column.name);
    case "float":
      return "DOUBLE";
    case "boolean":
      return "BOOLEAN";
    case "date":
      return "DATE";
    case "datetime":
      return "TIMESTAMP";
    case "string":
    case "null":
    case "unknown":
    default:
      return "VARCHAR";
  }
}

async function createDatasetTable(
  connection: duckdb.AsyncDuckDBConnection,
  dataset: DockDataset,
  tableName: string,
  fileName: string,
  rows: Record<string, unknown>[],
): Promise<void> {
  if (dataset.columns.length === 0) {
    throw new Error(`Dataset "${dataset.name}" has no columns to register.`);
  }

  const definitions = dataset.columns.map((column) => {
    const name = sqlIdentifier(column.name);
    const type = duckDbColumnType(column, rows);
    return `${name} ${type}`;
  });

  // Define the physical schema first. Do not let CREATE TABLE AS SELECT or
  // read_json_auto infer the destination column types.
  await connection.query(
    `CREATE TABLE ${sqlIdentifier(tableName)} (${definitions.join(", ")})`,
  );

  if (rows.length === 0) return;

  const source = `read_json_auto('${fileName.replace(/'/g, "''")}')`;
  const projection = dataset.columns.map((column) => {
    const name = sqlIdentifier(column.name);
    const type = duckDbColumnType(column, rows);
    return `TRY_CAST(${name} AS ${type}) AS ${name}`;
  }).join(", ");

  await connection.query(
    `INSERT INTO ${sqlIdentifier(tableName)} SELECT ${projection} FROM ${source}`,
  );
}

function displayValue(value: unknown): string {

  if (value === null || value === undefined) {

    return "NULL";

  }

  if (value instanceof Date) {

    return value.toISOString();

  }

  if (typeof value === "bigint") {
    return value.toString();
  }

  if (typeof value === "object") {

    // Apache Arrow represents some wide SQL integers (for example HUGEINT)
    // as Decimal scalar objects. Their toJSON() method returns the scalar
    // text, but JSON.stringify() wraps that text in another JSON string,
    // producing visible escaped quotes such as "\\\"29\\\"".
    // Prefer a scalar's primitive JSON representation when it is a string;
    // retain JSON formatting for arrays and ordinary structured objects.
    try {
      const toJSON = (value as { toJSON?: () => unknown }).toJSON;
      if (typeof toJSON === "function") {
        const jsonValue = toJSON.call(value);
        if (typeof jsonValue === "string") {
          // Some Arrow decimal scalars return a JSON-encoded string
          // (for example, the text '"29"') rather than the bare scalar
          // text. Decode that wrapper only when it matches the scalar's
          // own string representation, so ordinary text values are kept.
          try {
            let decoded: unknown = jsonValue;

            // Arrow decimal scalars may expose nested JSON string wrappers.
            // Unwrap only valid JSON string layers; ordinary text is left
            // untouched because JSON.parse() will reject unquoted text.
            for (let depth = 0; depth < 3 && typeof decoded === "string"; depth += 1) {
              const next: unknown = JSON.parse(decoded);
              if (typeof next !== "string" || next === decoded) {
                decoded = next;
                break;
              }
              decoded = next;
            }

            if (typeof decoded === "string" || typeof decoded === "number" || typeof decoded === "bigint") {
              return String(decoded);
            }
          } catch {
            // The scalar returned ordinary, non-JSON text.
          }

          return jsonValue;
        }
      }

      return JSON.stringify(value);
    } catch {
      return String(value);
    }

  }

  return String(value);

}

function errorMessage(error: unknown): string {

  return error instanceof Error ? error.message : String(error);

}

function inferColumnDisplayType(
  column: DockDataset["columns"][number],
  rows: Record<string, unknown>[],
): { kind: "empty" | "date" | "boolean" | "integer" | "decimal" | "text"; storedAsText: boolean; label: string } {
  const declared = String(column.type ?? "").trim().toLowerCase();
  const missingTokens = new Set(["", "null", "none", "n/a", "na", "nan", "unknown", "-", "?"]);
  const values = rows
    .slice(0, 500)
    .map((row) => row[column.name])
    .filter((value) => {
      if (value === null || value === undefined) return false;
      return !missingTokens.has(String(value).trim().toLowerCase());
    });

  if (values.length === 0 || declared === "null" || declared === "unknown") {
    return { kind: "empty", storedAsText: false, label: "No non-empty values" };
  }

  const numericPattern = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i;
  const booleanTokens = new Set(["true", "false", "yes", "no", "y", "n", "1", "0"]);
  const isTextDeclared = declared === "string" || declared.includes("varchar") || declared.includes("text") || declared.includes("char");
  const normalizeNumericText = (value: string) => {
    let normalized = value.trim();

    // Accept common currency symbols and thousands separators without
    // changing the underlying dataset value. Parentheses represent negatives.
    const isParenthesizedNegative = /^\(.*\)$/.test(normalized);
    if (isParenthesizedNegative) normalized = normalized.slice(1, -1).trim();
    normalized = normalized
      .replace(/[â‚¹$â‚¬Â£Â¥â‚©â‚½Â¢]/g, "")
      .replace(/\s+/g, "")
      .replace(/,/g, "");
    if (isParenthesizedNegative) normalized = `-${normalized}`;
    return normalized;
  };
  const isNumeric = (value: unknown) =>
    typeof value === "number" ? Number.isFinite(value)
      : typeof value === "bigint" || typeof value === "string" && numericPattern.test(normalizeNumericText(value));
  const isBoolean = (value: unknown) =>
    typeof value === "boolean" || booleanTokens.has(String(value).trim().toLowerCase());
  const isDate = (value: unknown) => {
    if (value instanceof Date) return !Number.isNaN(value.getTime());
    if (typeof value !== "string") return false;
    const text = value.trim();
    if (!text || numericPattern.test(text)) return false;
    // Date.parse handles ISO dates, month names (e.g. "Mar 3 2024"), and
    // common slash-separated dates. Explicitly validate day-first dates too.
    if (!Number.isNaN(Date.parse(text))) return true;
    const dayFirst = text.match(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})$/);
    if (dayFirst) {
      const day = Number(dayFirst[1]);
      const month = Number(dayFirst[2]);
      const year = Number(dayFirst[3]);
      const date = new Date(year, month - 1, day);
      return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
    }
    return false;
  };
  const ratio = (test: (value: unknown) => boolean) => values.filter(test).length / values.length;
  const threshold = values.length < 3 ? 1 : 0.75;

  // Prefer booleans before numerics because boolean values may be encoded as 0/1.
  if (ratio(isBoolean) >= threshold) {
    return { kind: "boolean", storedAsText: isTextDeclared, label: "Boolean values" };
  }
  if (ratio(isDate) >= threshold) {
    return { kind: "date", storedAsText: isTextDeclared, label: "Date values" };
  }
  if (ratio(isNumeric) >= threshold) {
    const integerRatio = values.filter((value) => {
      const normalized = typeof value === "string" ? normalizeNumericText(value) : String(value);
      return Number.isFinite(Number(normalized)) && Number.isInteger(Number(normalized));
    }).length / values.length;
    return integerRatio >= threshold
      ? { kind: "integer", storedAsText: isTextDeclared, label: "Integer values" }
      : { kind: "decimal", storedAsText: isTextDeclared, label: "Decimal values" };
  }

  const declaredDate = /date|time/.test(declared);
  const declaredBoolean = /bool/.test(declared);
  const declaredInteger = /int|bigint|smallint|tinyint/.test(declared);
  const declaredDecimal = /float|double|decimal|numeric|number|real/.test(declared);
  if (declaredDate) return { kind: "date", storedAsText: false, label: column.type || "Date" };
  if (declaredBoolean) return { kind: "boolean", storedAsText: false, label: column.type || "Boolean" };
  if (declaredInteger) return { kind: "integer", storedAsText: false, label: column.type || "Integer" };
  if (declaredDecimal) return { kind: "decimal", storedAsText: false, label: column.type || "Decimal" };
  return { kind: "text", storedAsText: false, label: column.type || "String" };
}

function normalizedDatasetName(name: string): string {
  return name.replace(/\.[^.]+$/, "").trim().toLocaleLowerCase();
}

function datasetContentSignature(datasetId: string, columns: DockDataset["columns"]): string {
  const rows = datasetRegistry.getRows(datasetId) ?? [];
  const columnNames = columns.map((column) => typeof column === "string" ? column : column.name);
  return JSON.stringify({ columns: columnNames, rows: rows.map((row) => columnNames.map((column) => row[column] ?? null)) });
}

function formatNumericValue(value: unknown): string {
  if (typeof value === "number" && Number.isFinite(value)) {
    return new Intl.NumberFormat("en-US", { maximumFractionDigits: 12 }).format(value);
  }
  if (typeof value === "string" && value.trim() !== "" && /^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?$/i.test(value.trim())) {
    const number = Number(value);
    if (Number.isFinite(number)) return new Intl.NumberFormat("en-US", { maximumFractionDigits: 12 }).format(number);
  }
  return displayValue(value);
}

function formatChartValue(value: unknown, aggregation: "sum" | "average" | "count" | "min" | "max" | "median"): string {
  const number = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(number)) return displayValue(value);
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: aggregation === "average" || aggregation === "median" ? 2 : 2,
  }).format(number);
}

export default function DataExplorer({
  openSqlEditorRequest = 0,
  openPythonEditorRequest = 0,
  onActiveEditorChange,
}: {
  openSqlEditorRequest?: number;
  openPythonEditorRequest?: number;
  onActiveEditorChange?: (section: "sql-editor" | "python-editor" | "explorer" | "eda") => void;
}) {

  const { datasets, removeDataset, persistenceError } = useDatasets();

  const {

    importFiles,

    isImporting,

    error: importError,

    clearError,

  } = useDatasetImport();

  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [selectedColumn, setSelectedColumn] = useState<{ datasetId: string; columnName: string } | null>(null);

  const [selectedColumnsByDataset, setSelectedColumnsByDataset] = useState<Record<string, string[]>>({});

  const [previewVersion, setPreviewVersion] = useState(0);

  // Keep the Quality and Smart Cleaning tree badges on the same authoritative
  // active-issue count used by the shared Dock quality engine.
  const qualityIssueCountsByDataset = useMemo(() => {
    registerDefaultDetectors();

    const counts = new Map<string, number>();

    for (const dataset of datasets) {
      const columns = dataset.columns.map((column) =>
        typeof column === "string" ? column : column.name
      );
      const rows = datasetRegistry.getRows(dataset.id) ?? [];
      const scan = dataQualityEngine.scan({
        datasetId: dataset.id,
        columns,
        rows,
        schema: datasetRegistry.getSchema(dataset.id),
      });

      counts.set(dataset.id, scan.summary.openIssues);
    }

    return counts;
  }, [datasets, previewVersion]);

  // Preserve the imported/original rows once so cleaning can be reversed.
  const [originalRowsById, setOriginalRowsById] = useState<Record<string, ResultRow[]>>(() => {
    if (typeof window === "undefined") return {};
    try {
      const saved = window.localStorage.getItem("dock-data-explorer-original-rows-v1");
      return saved ? JSON.parse(saved) as Record<string, ResultRow[]> : {};
    } catch {
      return {};
    }
  });

  const [tabs, setTabs] = useState<WorkspaceTab[]>(() => {
    const saved = readSavedDockWorkspace();
    return saved?.tabs?.length ? saved.tabs : [
      { id: "sql-main", kind: "sql", title: "Query 1" },
      { id: "python-main", kind: "python", title: "Python 1" },
    ];
  });

  const [activeTabId, setActiveTabId] = useState(() => {
    const saved = readSavedDockWorkspace();
    return saved?.activeTabId && saved.tabs?.some((tab) => tab.id === saved.activeTabId)
      ? saved.activeTabId
      : "sql-main";
  });

  const activeTabIdRef = useRef("sql-main");

  activeTabIdRef.current = activeTabId;

  const [sqlText, setSqlText] = useState<Record<string, string>>(() =>
    readSavedDockWorkspace()?.sqlText ?? { "sql-main": DEFAULT_SQL },
  );

  const [pythonText, setPythonText] = useState<Record<string, string>>(() =>
    readSavedDockWorkspace()?.pythonText ?? { "python-main": DEFAULT_PYTHON },
  );

  
  const [pythonModeByTab, setPythonModeByTab] = useState<
    Record<string, PythonWorkspaceMode>
  >({});
  const [edaDashboardByTab, setEdaDashboardByTab] = useState<Record<string, boolean>>({});
  const [openPythonModeExport, setOpenPythonModeExport] = useState<PythonWorkspaceMode | null>(null);
  const pythonModeExportRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!openPythonModeExport) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!pythonModeExportRef.current?.contains(event.target as Node)) {
        setOpenPythonModeExport(null);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPythonModeExport(null);
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [openPythonModeExport]);
// Keep the last explicitly saved editor contents so each query/notebook can
  // show whether its current contents have unsaved changes.
  const savedEditorTextRef = useRef({
    sqlText: readSavedDockWorkspace()?.sqlText ?? {},
    pythonText: readSavedDockWorkspace()?.pythonText ?? {},
  });

  // Each workspace owns its own results, output, errors and execution time.

  const [workspaceResults, setWorkspaceResults] = useState<

    Record<string, WorkspaceResult>

  >({

    "sql-main": { ...EMPTY_WORKSPACE_RESULT },
    "python-main": { ...EMPTY_WORKSPACE_RESULT },

  });

  const [rowLimit, setRowLimit] = useState("100");

  // These values represent the currently visible workspace's result panel.

  const [resultRows, setResultRows] = useState<ResultRow[]>([]);

  const [resultColumns, setResultColumns] = useState<string[]>([]);

  const [resultTotalRows, setResultTotalRows] = useState(0);

  const [resultSort, setResultSort] = useState<{ column: string; direction: "asc" | "desc" } | null>(null);

  const [resultColumnWidths, setResultColumnWidths] = useState<Record<string, number>>({});

  const [resultMode, setResultMode] = useState<"table" | "output" | "ml">("table");

  const [resultView, setResultView] = useState<"table" | "chart">("table");

  const [output, setOutput] = useState("");

  const [engineError, setEngineError] = useState("");

  const [sqlErrorDetails, setSqlErrorDetails] = useState("");

  const [isRunning, setIsRunning] = useState(false);
  const [isFormatting, setIsFormatting] = useState(false);
  const [formatStatus, setFormatStatus] = useState("");

  const [isEngineReady, setIsEngineReady] = useState(false);

  const [pythonReady, setPythonReady] = useState(false);

  const [sqlEngineError, setSqlEngineError] = useState("");

  const [pythonEngineError, setPythonEngineError] = useState("");

  // Remember the selected dataset workspace view independently for each dataset.
  // A dataset with no saved preference always opens on Preview.
  const [datasetViewTabs, setDatasetViewTabs] = useState<Record<string, "preview" | "schema" | "quality" | "smart-clean">>(() => {
    if (typeof window === "undefined") return {};
    try {
      const saved = window.localStorage.getItem("dock-data-explorer-dataset-views-v1");
      return saved ? JSON.parse(saved) as Record<string, "preview" | "schema" | "quality" | "smart-clean"> : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem("dock-data-explorer-dataset-views-v1", JSON.stringify(datasetViewTabs));
    } catch {
      // Storage may be unavailable; per-dataset view selection still works in this session.
    }
  }, [datasetViewTabs]);

  const [elapsedMs, setElapsedMs] = useState<number | null>(null);

  const [explorerSearch, setExplorerSearch] = useState("");

  const [explorerView, setExplorerView] = useState<"datasets" | "workspace">("datasets");

  // Display-name aliases are kept separately from dataset IDs/table names so
  // renaming never breaks SQL registrations, saved notebooks, or row storage.
  const [datasetNameOverrides, setDatasetNameOverrides] = useState<Record<string, string>>(() => {
    if (typeof window === "undefined") return {};
    try {
      const saved = window.localStorage.getItem("dock-data-explorer-name-overrides-v1");
      return saved ? JSON.parse(saved) as Record<string, string> : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem("dock-data-explorer-name-overrides-v1", JSON.stringify(datasetNameOverrides));
    } catch {
      // Storage may be unavailable; the current session still keeps the names.
    }
  }, [datasetNameOverrides]);

  const [expanded, setExpanded] = useState<Record<string, boolean>>({

    datasets: true,

    workspace: true,

  });

  // Each dataset and its Columns branch keep independent tree expansion state.
  const [expandedDatasetIds, setExpandedDatasetIds] = useState<Record<string, boolean>>({});
  const [expandedDatasetTools, setExpandedDatasetTools] = useState<Record<string, boolean>>({});
  const [expandedColumnGroups, setExpandedColumnGroups] = useState<Record<string, boolean>>({});

  const toggleDatasetExpanded = (datasetId: string) => {
    setExpandedDatasetIds((current) => ({
      ...current,
      [datasetId]: !current[datasetId],
    }));
  };

  const toggleColumnGroupExpanded = (datasetId: string) => {
    setExpandedColumnGroups((current) => ({
      ...current,
      [datasetId]: current[datasetId] === false,
    }));
  };

  const toggleDatasetToolsExpanded = (datasetId: string) => {
    setExpandedDatasetTools((current) => ({
      ...current,
      [datasetId]: current[datasetId] === false,
    }));
  };

  const [showExplorer, setShowExplorer] = useState(true);

  const [showNewMenu, setShowNewMenu] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [showRunMenu, setShowRunMenu] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const interruptRequestedRef = useRef(false);

  // Dataset context menu is rendered in a portal so it is not clipped by the
  // Explorer's scroll containers.
  const [datasetContextMenu, setDatasetContextMenu] = useState<{
    datasetId: string;
    x: number;
    y: number;
  } | null>(null);
  const datasetContextMenuRef = useRef<HTMLDivElement | null>(null);

  const [isUploadCompact, setIsUploadCompact] = useState(false);
  const [isExplorerDragActive, setIsExplorerDragActive] = useState(false);

  const explorerRef = useRef<HTMLElement | null>(null);

  const uploadDockRef = useRef<HTMLDivElement | null>(null);

  const tabsContainerRef = useRef<HTMLDivElement | null>(null);

  const [tabsOverflow, setTabsOverflow] = useState(false);

  const tabElementRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const [chartColumn, setChartColumn] = useState("");

  const [chartValueColumn, setChartValueColumn] = useState("");
  const [chartType, setChartType] = useState<"bar" | "column" | "line" | "pie">("column");
  const [chartAggregation, setChartAggregation] = useState<"sum" | "average" | "count" | "min" | "max" | "median">("average");
  const [chartSort, setChartSort] = useState<"value-desc" | "value-asc" | "label-asc" | "label-desc">("value-desc");
  const [chartTopN, setChartTopN] = useState("10");
  const [resultsHeight, setResultsHeight] = useState(34);
  const resultsPanelRef = useRef<HTMLElement | null>(null);
  const [isResultExportOpen, setIsResultExportOpen] = useState(false);
  const [isMoreExportOpen, setIsMoreExportOpen] = useState(false);
  const [resultExportPosition, setResultExportPosition] = useState({ top: 0, left: 0, maxHeight: 360 });
  const resultExportTriggerRef = useRef<HTMLButtonElement | null>(null);
  const resultExportMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isResultExportOpen) return;

    const updatePosition = () => {
      const trigger = resultExportTriggerRef.current;
      if (!trigger) return;
      const rect = trigger.getBoundingClientRect();
      const menuWidth = 284;
      const gap = 7;
      const edge = 8;
      const maxHeight = Math.max(160, Math.min(440, window.innerHeight - edge * 2));
      const spaceBelow = window.innerHeight - rect.bottom - gap - edge;
      const spaceAbove = rect.top - gap - edge;
      const openAbove = spaceBelow < Math.min(300, maxHeight) && spaceAbove > spaceBelow;
      const availableHeight = Math.max(160, Math.min(maxHeight, openAbove ? spaceAbove : spaceBelow));
      const left = Math.max(edge, Math.min(window.innerWidth - menuWidth - edge, rect.right - menuWidth));
      const top = openAbove ? Math.max(edge, rect.top - gap - Math.min(availableHeight, 360)) : rect.bottom + gap;
      setResultExportPosition({ top, left, maxHeight: availableHeight });
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (resultExportTriggerRef.current?.contains(target)) return;
      if (resultExportMenuRef.current?.contains(target)) return;
      setIsResultExportOpen(false);
      setIsMoreExportOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsResultExportOpen(false);
        setIsMoreExportOpen(false);
      }
    };

    updatePosition();
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [isResultExportOpen]);

  // Close the dataset menu when the user interacts elsewhere or presses Escape.
  useEffect(() => {
    if (!datasetContextMenu) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (datasetContextMenuRef.current?.contains(target)) return;
      setDatasetContextMenu(null);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setDatasetContextMenu(null);
      }
    };

    const closeOnViewportChange = () => setDatasetContextMenu(null);

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", closeOnViewportChange);
    window.addEventListener("scroll", closeOnViewportChange, true);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", closeOnViewportChange);
      window.removeEventListener("scroll", closeOnViewportChange, true);
    };
  }, [datasetContextMenu]);

  const startResultsResize = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      event.preventDefault();
      const panel = resultsPanelRef.current;
      const container = panel?.parentElement;
      if (!panel || !container) return;

      const startY = event.clientY;
      const startHeight = panel.getBoundingClientRect().height;
      const containerHeight = container.getBoundingClientRect().height;
      if (containerHeight <= 0) return;

      const previousCursor = document.body.style.cursor;
      const previousUserSelect = document.body.style.userSelect;
      document.body.style.cursor = "row-resize";
      document.body.style.userSelect = "none";

      const onPointerMove = (moveEvent: PointerEvent) => {
        const nextHeight = startHeight + (startY - moveEvent.clientY);
        const nextPercent = (nextHeight / containerHeight) * 100;
        setResultsHeight(Math.min(88, Math.max(12, nextPercent)));
      };

      const stopResize = () => {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", stopResize);
        document.body.style.cursor = previousCursor;
        document.body.style.userSelect = previousUserSelect;
      };

      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", stopResize, { once: true });
    },
    [],
  );

  const duckRef = useRef<duckdb.AsyncDuckDB | null>(null);

  const connectionRef = useRef<duckdb.AsyncDuckDBConnection | null>(null);

  const sqlInitPromiseRef = useRef<Promise<duckdb.AsyncDuckDBConnection> | null>(null);

  // SQL must wait until the currently imported/cleaned datasets have been registered.
  const datasetRegistrationRef = useRef<Promise<void>>(Promise.resolve());

  const registeredRowsRef = useRef<Map<string, unknown[]>>(new Map());

  const pythonWorkerRef = useRef<Worker | null>(null);
  const pythonInitPromiseRef = useRef<Promise<void> | null>(null);
  const pythonWorkerRequestIdRef = useRef(0);
  const pythonWorkerPendingRef = useRef(new Map<number, {
    resolve: (response: DockPythonWorkerResponse) => void;
    reject: (error: Error) => void;
    timeoutId?: ReturnType<typeof setTimeout>;
  }>());

  // Track row-array identity per dataset. Only changed/new datasets are sent
  // to the Worker; unchanged datasets remain cached in its Python runtime.
  const pythonDatasetCacheRef = useRef(new Map<string, {
    table: string;
    rows: unknown[];
  }>());
  const pythonSelectedDatasetCacheRef = useRef<{
    datasetId: string | null;
    rows: unknown[];
    previewVersion: number;
    revision: number;
  } | null>(null);

  // EDA packages are loaded once and reused by every Python notebook.
  const edaPackagesLoadedRef = useRef(false);
  // Matplotlib is loaded once and reused by every Python notebook.
  const visualizationPackagesLoadedRef = useRef(false);
  // Scikit-learn and its dependencies are loaded once and reused.
  const mlPackagesLoadedRef = useRef(false);

  const datasetsRef = useRef(datasets);
  datasetsRef.current = datasets;

  const selectedDataset = useMemo(

    () => datasets.find((dataset) => dataset.id === selectedId) ?? null,

    [datasets, selectedId],

  );

  // Build CodeMirror's SQL completion schema from the datasets currently
  // registered in the Explorer. This keeps table and column suggestions in
  // sync with imports, removals, and dataset changes.
  const sqlAutocompleteSchema = useMemo(() => {
    const schema: Record<string, string[]> = {};

    for (const dataset of datasets) {
      // Use the same deterministic table-name resolver used when registering
      // datasets in DuckDB. DockDataset does not own a tableName property.
      const tableName = getDatasetTableName(dataset, datasets);
      if (!tableName) continue;

      schema[tableName] = dataset.columns.map((column) => column.name);
    }

    return schema;
  }, [datasets]);

  // Provide context-aware SQL completions from the live Explorer schema.
  // This is deliberately lightweight (not a full SQL parser), but understands
  // common clauses, table aliases, qualified columns, functions, and joins.
  const sqlDatasetCompletion = useMemo(() => {
    const keywordItems = [
      "SELECT", "DISTINCT", "ALL", "FROM", "WHERE", "AND", "OR", "NOT",
      "IN", "IS", "NULL", "LIKE", "ILIKE", "BETWEEN", "EXISTS", "AS",
      "ON", "JOIN", "INNER JOIN", "LEFT JOIN", "LEFT OUTER JOIN", "RIGHT JOIN",
      "FULL JOIN", "CROSS JOIN", "UNION", "UNION ALL", "INTERSECT", "EXCEPT",
      "GROUP BY", "HAVING", "ORDER BY", "ASC", "DESC", "NULLS FIRST",
      "NULLS LAST", "LIMIT", "OFFSET", "CASE", "WHEN", "THEN", "ELSE",
      "END", "WITH", "RECURSIVE", "OVER", "PARTITION BY", "WINDOW",
      "QUALIFY", "CAST", "TRY_CAST", "UNNEST", "LATERAL", "USING",
    ].map((label) => ({ label, type: "keyword", detail: "SQL keyword" }));

    const functionItems = [
      ...["COUNT", "SUM", "AVG", "MIN", "MAX", "MEDIAN", "MODE", "STDDEV", "STDDEV_POP", "STDDEV_SAMP", "VARIANCE", "VAR_POP", "VAR_SAMP", "APPROX_COUNT_DISTINCT", "APPROX_QUANTILE", "QUANTILE_CONT", "QUANTILE_DISC", "CORR", "COVAR_POP", "COVAR_SAMP"],
      ...["ABS", "ROUND", "CEIL", "CEILING", "FLOOR", "POWER", "SQRT", "EXP", "LN", "LOG", "LOG10", "SIGN", "MOD", "PI", "RANDOM"],
      ...["LOWER", "UPPER", "TRIM", "LTRIM", "RTRIM", "LENGTH", "CHAR_LENGTH", "CONCAT", "CONCAT_WS", "SUBSTRING", "SUBSTR", "REPLACE", "REGEXP_REPLACE", "SPLIT_PART", "LEFT", "RIGHT", "LPAD", "RPAD"],
      ...["COALESCE", "NULLIF", "IFNULL", "GREATEST", "LEAST", "CASE", "CAST", "TRY_CAST", "TYPEOF"],
      ...["CURRENT_DATE", "CURRENT_TIME", "CURRENT_TIMESTAMP", "DATE", "TIME", "YEAR", "MONTH", "DAY", "HOUR", "MINUTE", "SECOND", "DATE_TRUNC", "DATE_PART", "EXTRACT", "STRFTIME", "STRPTIME", "AGE", "INTERVAL"],
      ...["ROW_NUMBER", "RANK", "DENSE_RANK", "NTILE", "LAG", "LEAD", "FIRST_VALUE", "LAST_VALUE", "NTH_VALUE", "PERCENT_RANK", "CUME_DIST"],
      ...["ARRAY_AGG", "STRING_AGG", "LIST", "LIST_DISTINCT", "UNNEST", "STRUCT_PACK", "MAP", "JSON_EXTRACT", "JSON_EXTRACT_STRING", "TO_JSON"],
    ].map((label) => ({ label, type: "function", detail: "DuckDB SQL function", apply: `${label}()` }));

    const tables = Object.keys(sqlAutocompleteSchema);
    const allColumns = Object.entries(sqlAutocompleteSchema).flatMap(([table, columns]) =>
      columns.map((column) => ({ label: column, type: "property", detail: `Column · ${table}` })),
    );

    return autocompletion({
      activateOnTyping: true,
      maxRenderedOptions: 120,
      override: [
        (context: CompletionContext) => {
          const beforeCursor = context.state.doc.sliceString(0, context.pos);
          const statementStart = beforeCursor.lastIndexOf(";") + 1;
          const statement = beforeCursor.slice(statementStart);
          const currentWord = /[\w$]+$/.exec(statement);
          const prefix = currentWord?.[0] ?? "";
          const beforeWord = prefix ? statement.slice(0, -prefix.length) : statement;

          // Resolve aliases from FROM/JOIN clauses in the current statement.
          const aliases = new Map<string, string>();
          const tablePattern = /\b(?:FROM|JOIN)\s+([\w$]+)(?:\s+(?:AS\s+)?([A-Za-z_][\w$]*))?/gi;
          let tableMatch: RegExpExecArray | null;
          while ((tableMatch = tablePattern.exec(statement)) !== null) {
            const table = tables.find((item) => item.toLowerCase() === tableMatch![1].toLowerCase());
            if (!table) continue;
            const possibleAlias = tableMatch[2];
            if (possibleAlias && !/^(WHERE|JOIN|INNER|LEFT|RIGHT|FULL|CROSS|ON|GROUP|ORDER|HAVING|LIMIT|OFFSET|UNION)$/i.test(possibleAlias)) {
              aliases.set(possibleAlias.toLowerCase(), table);
            }
            aliases.set(table.toLowerCase(), table);
          }

          // FROM/JOIN expects a table, not a column or a function.
          if (/\b(?:FROM|JOIN)\s*$/i.test(beforeWord)) {
            const options = tables.map((table) => ({ label: table, type: "class", detail: "Imported dataset table" }));
            const filtered = options.filter((item) => item.label.toLowerCase().startsWith(prefix.toLowerCase()));
            return filtered.length ? { from: context.pos - prefix.length, options: filtered, validFor: /^[\w$]*$/ } : null;
          }

          // Alias/table-qualified column completion: alias.column or table.column.
          const qualified = /([A-Za-z_][\w$]*)\.([\w$]*)$/.exec(statement);
          if (qualified) {
            const table = aliases.get(qualified[1].toLowerCase()) ?? tables.find((item) => item.toLowerCase() === qualified[1].toLowerCase());
            if (!table) return null;
            const columnPrefix = qualified[2];
            const columns = (sqlAutocompleteSchema[table] ?? []).map((column) => ({ label: column, type: "property", detail: `Column · ${table}` }));
            const filtered = columns.filter((item) => item.label.toLowerCase().startsWith(columnPrefix.toLowerCase()));
            return filtered.length ? { from: context.pos - columnPrefix.length, options: filtered, validFor: /^[\w$]*$/ } : null;
          }

          const expressionContext = /\b(?:SELECT|WHERE|HAVING|ON|AND|OR|WHEN|THEN|ELSE|BY|SET|QUALIFY)\b[\s\S]*$/i.test(beforeWord);
          const options = expressionContext
            ? [
                ...allColumns,
                ...Array.from(aliases.entries()).map(([alias, table]) => ({ label: alias, type: "variable", detail: `Table alias · ${table}` })),
                ...functionItems,
                ...keywordItems,
              ]
            : [
                ...keywordItems,
                ...functionItems,
                ...tables.map((table) => ({ label: table, type: "class", detail: "Imported dataset table" })),
              ];

          const filtered = options.filter((item) => item.label.toLowerCase().startsWith(prefix.toLowerCase()));
          if (!filtered.length) return null;
          return {
            from: context.pos - prefix.length,
            options: filtered,
            validFor: /^[\w$]*$/,
          };
        },
      ],
    });
  }, [sqlAutocompleteSchema]);

  // Python completion is intentionally separate from SQL completion. It offers
  // language built-ins, common data-science names, DataFrame members, and the
  // active dataset's column names without changing the Python runtime.
  const pythonDatasetCompletion = useMemo(() => {
    const toItems = (labels: string[], type: string, detail: string) =>
      labels.map((label) => ({ label, type, detail }));

    const pythonItems = [
      ...toItems(
        [
          "and", "as", "assert", "async", "await", "break", "class", "continue",
          "def", "del", "elif", "else", "except", "False", "finally", "for",
          "from", "global", "if", "import", "in", "is", "lambda", "None",
          "nonlocal", "not", "or", "pass", "raise", "return", "True", "try",
          "while", "with", "yield",
        ],
        "keyword",
        "Python keyword",
      ),
      ...toItems(
        [
          "abs", "aiter", "all", "any", "anext", "ascii", "bin", "bool", "breakpoint",
          "bytearray", "bytes", "callable", "chr", "classmethod", "compile", "complex",
          "delattr", "dict", "dir", "divmod", "enumerate", "eval", "exec", "filter",
          "float", "format", "frozenset", "getattr", "globals", "hasattr", "hash", "help",
          "hex", "id", "input", "int", "isinstance", "issubclass", "iter", "len", "list",
          "locals", "map", "max", "memoryview", "min", "next", "object", "oct", "open",
          "ord", "pow", "print", "property", "range", "repr", "reversed", "round", "set",
          "setattr", "slice", "sorted", "staticmethod", "str", "sum", "super", "tuple",
          "type", "vars", "zip",
        ],
        "function",
        "Python built-in",
      ),
      ...toItems(
        [
          "data", "dataset", "datasets", "rows", "available_datasets", "pd", "np", "plt",
          "df", "math", "statistics", "datetime", "json", "re", "pathlib",
        ],
        "variable",
        "Common workspace name",
      ),
      ...[
        { label: "import pandas as pd", detail: "Import pandas" },
        { label: "import numpy as np", detail: "Import NumPy" },
        { label: "import matplotlib.pyplot as plt", detail: "Import Matplotlib plotting" },
        { label: "import math", detail: "Import math utilities" },
        { label: "import statistics", detail: "Import statistics utilities" },
        { label: "from datetime import datetime", detail: "Import datetime" },
      ].map((item) => ({ ...item, type: "text" })),
    ];

    const dataframeMembers = toItems(
      [
        "abs", "add", "agg", "aggregate", "all", "any", "apply", "astype", "clip",
        "columns", "combine", "compare", "convert_dtypes", "corr", "count", "cov",
        "describe", "diff", "drop", "drop_duplicates", "dropna", "duplicated", "dtypes",
        "empty", "explode", "ffill", "fillna", "filter", "first", "groupby", "head",
        "iat", "idxmax", "idxmin", "iloc", "index", "interpolate", "isna", "isin",
        "isnull", "items", "iterrows", "join", "last", "loc", "マ", "mask", "max",
        "mean", "median", "melt", "memory_usage", "merge", "min", "mode", "ndim",
        "notna", "nunique", "pct_change", "pivot", "pivot_table", "plot", "pop", "quantile",
        "query", "rename", "replace", "resample", "reset_index", "round", "sample",
        "select_dtypes", "set_index", "shape", "size", "sort_index", "sort_values", "squeeze",
        "stack", "std", "sum", "tail", "to_csv", "to_dict", "to_excel", "to_json",
        "to_numpy", "transpose", "T", "unique", "value_counts", "values", "var", "where",
      ].filter((label) => label !== "マ"),
      "property",
      "pandas DataFrame member",
    );

    const seriesMembers = toItems(
      [
        "abs", "astype", "between", "clip", "count", "describe", "drop_duplicates", "dropna",
        "fillna", "head", "isna", "isnull", "map", "max", "mean", "median", "min", "mode",
        "notna", "nunique", "quantile", "rank", "replace", "round", "shift", "sort_values",
        "std", "sum", "tail", "to_frame", "to_list", "to_numpy", "unique", "value_counts", "var",
      ],
      "property",
      "pandas Series member",
    );

    const numpyMembers = toItems(
      [
        "abs", "all", "any", "arange", "argmax", "argmin", "argsort", "array", "asarray",
        "concatenate", "corrcoef", "count_nonzero", "cumsum", "diag", "dot", "empty", "exp",
        " eye", "flatten", "full", "histogram", "isfinite", "isnan", "linspace", "log", "max",
        "mean", "median", "min", "nan", "nanmean", "nanmedian", "nanstd", "nanvar", "ndarray",
        "ones", "percentile", " quantile", "random", "reshape", "round", "sort", "sqrt", "std",
        "sum", "unique", "var", "where", "zeros",
      ].map((label) => label.trim()),
      "function",
      "NumPy member",
    );

    const pandasMembers = toItems(
      [
        "DataFrame", "Index", "Series", "array", "crosstab", "date_range", " get_dummies",
        "isna", "isnull", "melt", "merge", "notna", "pivot_table", "read_csv", "read_excel",
        "read_json", "read_parquet", "to_datetime", "to_numeric", " concat",
      ].map((label) => label.trim()),
      "function",
      "pandas member",
    );

    const pyplotMembers = toItems(
      [
        "annotate", "bar", "barh", "boxplot", "close", "colorbar", "figure", "grid", "hist",
        "imshow", "legend", "pie", "plot", "scatter", "savefig", "show", "subplots", " suptitle",
        "title", "xlabel", "xlim", "xticks", "ylabel", "ylim", "yticks",
      ].map((label) => label.trim()),
      "function",
      "Matplotlib pyplot function",
    );

    const columnItems = (selectedDataset?.columns ?? []).map((column) => {
      const name = typeof column === "string" ? column : column.name;
      return {
        label: name,
        type: "property",
        detail: `Active dataset column${selectedDataset?.name ? ` · ${selectedDataset.name}` : ""}`,
        apply: name,
      };
    });

    return autocompletion({
      activateOnTyping: true,
      maxRenderedOptions: 100,
      override: [
        (context: CompletionContext) => {
          const beforeCursor = context.state.doc.sliceString(0, context.pos);
          const lineStart = beforeCursor.lastIndexOf("\n") + 1;
          const currentLine = beforeCursor.slice(lineStart);

          // Offer real column names inside df["..."] and df['...'].
          const dataframeColumn = /\bdf\s*\[\s*(["'])([^"']*)$/.exec(currentLine);
          if (dataframeColumn) {
            const prefix = dataframeColumn[2];
            const options = columnItems.filter((item) =>
              item.label.toLowerCase().startsWith(prefix.toLowerCase()),
            );
            if (!options.length) return null;
            return {
              from: context.pos - prefix.length,
              options,
              validFor: /^[^"']*$/,
            };
          }

          // Avoid noisy suggestions in comments and unfinished string literals.
          if (/(^|\s)#/.test(currentLine)) return null;
          const quoteCount = (currentLine.match(/(?<!\\)["']/g) ?? []).length;
          if (quoteCount % 2 === 1) return null;

          // Recognize both df.method and df["column"].method forms.
          const memberMatch = /(?:\b([A-Za-z_][\w]*)|\bdf\s*\[\s*["'][^"']+["']\s*\])\.([A-Za-z_][\w]*)?$/.exec(beforeCursor);
          if (memberMatch) {
            const receiver = memberMatch[1] ?? "df-column";
            const prefix = memberMatch[2] ?? "";
            const members = receiver === "df" ? dataframeMembers
              : receiver === "df-column" ? seriesMembers
                : receiver === "pd" ? pandasMembers
                  : receiver === "np" ? numpyMembers
                    : receiver === "plt" ? pyplotMembers
                      : [];
            const options = members.filter((item) =>
              item.label.toLowerCase().startsWith(prefix.toLowerCase()),
            );
            if (!options.length) return null;
            return {
              from: context.pos - prefix.length,
              options,
              validFor: /^[A-Za-z_][\w]*$/,
            };
          }

          // Module names are suggested after import/from; ordinary Python names
          // remain available in normal code contexts.
          const importMatch = /\b(?:import|from)\s+([A-Za-z_][\w]*)?$/.exec(beforeCursor);
          const prefix = importMatch?.[1] ?? /[A-Za-z_][\w]*$/.exec(beforeCursor)?.[0] ?? "";
          const options = (importMatch
            ? toItems(
                [
                  "collections", "csv", "datetime", "decimal", "functools", "itertools", "json",
                  "math", "pathlib", "random", "re", "statistics", "time", "typing",
                ],
                "module",
                "Python standard-library module",
              )
            : pythonItems
          ).filter((item) => item.label.toLowerCase().startsWith(prefix.toLowerCase()));

          if (!options.length) return null;
          return {
            from: context.pos - prefix.length,
            options,
            validFor: /^[A-Za-z_][\w]*$/,
          };
        },
      ],
    });
  }, [selectedDataset]);

  useEffect(() => {
    let changed = false;
    setOriginalRowsById((current) => {
      const next = { ...current };
      for (const dataset of datasets) {
        if (Object.prototype.hasOwnProperty.call(next, dataset.id)) continue;
        const rows = datasetRegistry.getRows(dataset.id);
        if (Array.isArray(rows)) {
          next[dataset.id] = rows.map((row) => ({ ...row }));
          changed = true;
        }
      }
      if (changed && typeof window !== "undefined") {
        try { window.localStorage.setItem("dock-data-explorer-original-rows-v1", JSON.stringify(next)); } catch { /* Storage may be unavailable for large datasets. */ }
      }
      return changed ? next : current;
    });
  }, [datasets]);

  // Compare original/current rows once per dataset revision, not every time
  // a row badge or toolbar asks whether a dataset has been cleaned.
  const datasetCleanStates = useMemo(() => {
    const states = new Map<string, { originalCount: number; currentCount: number }>();

    for (const dataset of datasets) {
      const original = originalRowsById[dataset.id];
      if (!original) continue;

      const current = datasetRegistry.getRows(dataset.id) ?? [];
      const same =
        original.length === current.length &&
        original.every((row, index) => JSON.stringify(row) === JSON.stringify(current[index]));

      if (!same) {
        states.set(dataset.id, {
          originalCount: original.length,
          currentCount: current.length,
        });
      }
    }

    return states;
  }, [datasets, originalRowsById, previewVersion]);

  const getDatasetCleanState = useCallback(
    (datasetId: string) => datasetCleanStates.get(datasetId) ?? null,
    [datasetCleanStates],
  );

  const restoreOriginalDataset = useCallback((datasetId: string) => {
    const original = originalRowsById[datasetId];
    if (!original) return;
    datasetRegistry.replaceRows(datasetId, original.map((row) => ({ ...row })));
    setPreviewVersion((version) => version + 1);
  }, [originalRowsById]);

  const allRows = useMemo(

    () => (selectedId ? datasetRegistry.getRows(selectedId) : []),

    [selectedId, previewVersion, datasets],

  );

  const activeTab = tabs.find((tab) => tab.id === activeTabId) ?? tabs[0];

  const activePythonMode =
    activeTab?.kind === "python"
      ? pythonModeByTab[activeTab.id] ?? "EDA"
      : "EDA";

  const changePythonMode = (mode: PythonWorkspaceMode) => {
    if (!activeTab || activeTab.kind !== "python") return;

    setPythonModeByTab((current) => ({
      ...current,
      [activeTab.id]: mode,
    }));

    if (mode === "EDA") {
      setEdaDashboardByTab((current) => ({
        ...current,
        [activeTab.id]: true,
      }));
    }
  };

  useEffect(() => {
    const container = tabsContainerRef.current;
    if (!container) return;

    const updateOverflow = () => {
      setTabsOverflow(container.scrollWidth > container.clientWidth + 1);
    };

    updateOverflow();

    const resizeObserver = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(updateOverflow)
      : null;

    resizeObserver?.observe(container);
    Array.from(container.children).forEach((child) => resizeObserver?.observe(child));
    window.addEventListener("resize", updateOverflow);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", updateOverflow);
    };
  }, [tabs]);

  // Keep the Dock sidebar selection aligned with the editor tab that is
  // actually visible, including tabs opened or switched inside Data Explorer.
  useEffect(() => {
    if (!onActiveEditorChange) return;

    const section = activeTab?.kind === "python"
      ? "python-editor"
      : activeTab?.kind === "sql"
        ? "sql-editor"
        : "explorer";

    onActiveEditorChange(section);
  }, [activeTab?.kind, onActiveEditorChange]);

  useEffect(() => {
    const tabElement = tabElementRefs.current[activeTabId];
    if (tabElement) tabElement.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
  }, [activeTabId, tabs.length]);

  const tabDataset = activeTab?.datasetId

    ? datasets.find((dataset) => dataset.id === activeTab.datasetId) ?? null

    : selectedDataset;

  const datasetViewTab = tabDataset ? (datasetViewTabs[tabDataset.id] ?? "preview") : "preview";

  const explorerSearchQuery = explorerSearch.trim().toLocaleLowerCase();
  const isExplorerSearching = explorerSearchQuery.length > 0;

  // Search datasets and columns separately so column matches stay grouped
  // beneath their parent dataset instead of flattening the tree.
  const filteredColumnsByDataset = useMemo(() => {
    const matches = new Map<string, typeof datasets[number]["columns"]>();

    for (const dataset of datasets) {
      if (!explorerSearchQuery) {
        matches.set(dataset.id, dataset.columns);
        continue;
      }

      const datasetSearchText = `${datasetNameOverrides[dataset.id] ?? dataset.name} ${dataset.name} ${dataset.tableName}`
        .toLocaleLowerCase();
      const datasetMatches = datasetSearchText.includes(explorerSearchQuery);

      matches.set(
        dataset.id,
        datasetMatches
          ? dataset.columns
          : dataset.columns.filter((column) => column.name.toLocaleLowerCase().includes(explorerSearchQuery)),
      );
    }

    return matches;
  }, [datasets, explorerSearchQuery, datasetNameOverrides]);

  const filteredDatasets = useMemo(() => {
    if (!explorerSearchQuery) return datasets;

    return datasets.filter((dataset) => {
      const datasetSearchText = `${datasetNameOverrides[dataset.id] ?? dataset.name} ${dataset.name} ${dataset.tableName}`
        .toLocaleLowerCase();
      return datasetSearchText.includes(explorerSearchQuery)
        || (filteredColumnsByDataset.get(dataset.id)?.length ?? 0) > 0;
    });
  }, [datasets, explorerSearchQuery, datasetNameOverrides, filteredColumnsByDataset]);

  // Keep same-name imports instead of silently deleting data; label them with suffixes.
  const datasetDisplayNames = useMemo(() => {
    const seen = new Map<string, number>();
    const labels = new Map<string, string>();
    for (const dataset of datasets) {
      const baseName = (datasetNameOverrides[dataset.id] ?? dataset.name).trim() || "Dataset";
      const key = baseName.toLocaleLowerCase();
      const occurrence = (seen.get(key) ?? 0) + 1;
      seen.set(key, occurrence);
      labels.set(dataset.id, occurrence === 1 ? baseName : `${baseName} (${occurrence})`);
    }
    return labels;
  }, [datasets, datasetNameOverrides]);

  const preview = useMemo(

    () =>

      selectedId

        ? datasetImportService.getPreview(selectedId, 0, 500)

        : null,

    [selectedId, previewVersion, datasets],

  );

  const tabPreview = useMemo(() => {
    const datasetId = tabDataset?.id;
    return datasetId
      ? datasetImportService.getPreview(datasetId, 0, 500)
      : null;
  }, [tabDataset?.id, previewVersion, datasets]);

  useEffect(() => {

    if (datasets.length === 0) {

      setSelectedId(null);

      return;

    }

    if (!selectedId || !datasets.some((dataset) => dataset.id === selectedId)) {

      setSelectedId(datasets[0].id);

    }

  }, [datasets, selectedId]);

  // Start DuckDB only when the user first runs SQL. This avoids loading the
  // worker, WASM module, and database connection during the initial page render.
  const ensureSqlRuntime = async (): Promise<duckdb.AsyncDuckDBConnection> => {
    if (connectionRef.current) return connectionRef.current;

    if (!sqlInitPromiseRef.current) {
      sqlInitPromiseRef.current = (async () => {
        let db: duckdb.AsyncDuckDB | null = null;
        let connection: duckdb.AsyncDuckDBConnection | null = null;

        try {
          const bundles = duckdb.getJsDelivrBundles();
          const bundle = await duckdb.selectBundle(bundles);
          if (!bundle.mainWorker || !bundle.mainModule) {
            throw new Error("A compatible DuckDB worker bundle was not found.");
          }

          const workerBootstrap = new Blob(
            [`importScripts(${JSON.stringify(bundle.mainWorker)});`],
            { type: "text/javascript" },
          );
          const workerUrl = URL.createObjectURL(workerBootstrap);
          const worker = new Worker(workerUrl);
          URL.revokeObjectURL(workerUrl);

          db = new duckdb.AsyncDuckDB(new duckdb.ConsoleLogger(), worker);
          await db.instantiate(bundle.mainModule, bundle.pthreadWorker);
          connection = await db.connect();

          // Register the current datasets once during first startup.
          for (const dataset of datasetsRef.current) {
            const rows = datasetRegistry.getRows(dataset.id) ?? [];
            const tableName = getDatasetTableName(dataset, datasetsRef.current);
            const fileName = `dock_${sqlName(dataset.id)}.json`;
            await db.registerFileText(fileName, JSON.stringify(rows));
            await connection.query(`DROP TABLE IF EXISTS ${sqlIdentifier(tableName)}`);

            await createDatasetTable(
              connection,
              dataset,
              tableName,
              fileName,
              rows,
            );
            registeredRowsRef.current.set(dataset.id, rows);
          }

          duckRef.current = db;
          connectionRef.current = connection;
          setSqlEngineError("");
          setIsEngineReady(true);
          return connection;
        } catch (error) {
          if (connection) await connection.close().catch(() => undefined);
          if (db) await db.terminate().catch(() => undefined);
          const message = `SQL initialization failed: ${errorMessage(error)}`;
          setSqlEngineError(message);
          setEngineError(message);
          throw new Error(message);
        }
      })();
    }

    try {
      return await sqlInitPromiseRef.current;
    } catch (error) {
      sqlInitPromiseRef.current = null;
      throw error;
    }
  };

  // Prepare SQL automatically. The Run control stays disabled until DuckDB is ready.
  useEffect(() => {
    void ensureSqlRuntime().catch(() => {
      // ensureSqlRuntime already publishes the initialization error in the UI.
    });
    // Initialize once for this mounted Explorer instance.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Pyodide is intentionally initialized on demand, when the user first runs Python.
  // This keeps the initial Dock page load lighter and avoids competing with DuckDB startup.

  // Register imported datasets as DuckDB tables.

  useEffect(() => {

    const connection = connectionRef.current;

    const db = duckRef.current;

    if (!connection || !db || !isEngineReady) return;

    let cancelled = false;

    async function registerDatasets() {

      const currentIds = new Set(datasets.map((dataset) => dataset.id));
      for (const registeredId of registeredRowsRef.current.keys()) {
        if (!currentIds.has(registeredId)) registeredRowsRef.current.delete(registeredId);
      }

      for (const dataset of datasets) {

        if (cancelled) return;

        const rows = datasetRegistry.getRows(dataset.id) ?? [];

        if (registeredRowsRef.current.get(dataset.id) === rows) continue;

        const tableName = getDatasetTableName(dataset, datasetsRef.current);

        const fileName = `dock_${sqlName(dataset.id)}.json`;

        try {

          await db!.registerFileText(fileName, JSON.stringify(rows));

          await connection!.query(

            `DROP TABLE IF EXISTS ${sqlIdentifier(tableName)}`,

          );

          await createDatasetTable(
            connection!,
            dataset,
            tableName,
            fileName,
            rows,
          );

          registeredRowsRef.current.set(dataset.id, rows);

        } catch (error) {

          if (!cancelled) {

            setEngineError(

              `Could not register ${dataset.name} in SQL: ${errorMessage(error)}`,

            );

          }

        }

      }

    }

    const registration = registerDatasets();
    datasetRegistrationRef.current = registration;

    return () => {

      cancelled = true;

    };

  }, [datasets, previewVersion, isEngineReady]);

  const saveWorkspaceResult = useCallback(

    (tabId: string, result: WorkspaceResult) => {

      setWorkspaceResults((current) => ({

        ...current,

        [tabId]: result,

      }));

    },

    [],

  );

  const activateWorkspace = useCallback(

    (tabId: string) => {

      activeTabIdRef.current = tabId;

      setActiveTabId(tabId);

      const targetTab = tabs.find((tab) => tab.id === tabId);

      if (targetTab?.datasetId) {

        setSelectedId(targetTab.datasetId);

      }

      const result =

        workspaceResults[tabId] ?? { ...EMPTY_WORKSPACE_RESULT };

      setResultRows(result.resultRows);

      setResultColumns(result.resultColumns);

      setResultTotalRows(result.totalRows ?? result.resultRows.length);

      setResultMode(result.resultMode);

      setResultView(result.resultView);

      setOutput(result.output);

      setEngineError(result.engineError);

      setElapsedMs(result.elapsedMs);

    },

    [tabs, workspaceResults],

  );

  const openTab = useCallback(

    (tab: WorkspaceTab) => {

      setTabs((current) => {

        if (current.some((existing) => existing.id === tab.id)) {

          return current;

        }

        return [...current, tab];

      });

      activateWorkspace(tab.id);

      if (tab.datasetId) {

        setSelectedId(tab.datasetId);

      }

    },

    [activateWorkspace],

  );

  const renameWorkspaceTab = useCallback((tab: WorkspaceTab) => {
    if (tab.kind !== "sql" && tab.kind !== "python") return;
    const requested = window.prompt("Rename query", tab.title);
    if (requested === null) return;
    const nextTitle = requested.trim();
    if (!nextTitle) {
      window.alert("Tab name cannot be empty.");
      return;
    }
    if (nextTitle.length > 60) {
      window.alert("Tab names must be 60 characters or fewer.");
      return;
    }
    setTabs((current) => current.map((item) =>
      item.id === tab.id ? { ...item, title: nextTitle } : item
    ));
  }, []);

  const renameDataset = useCallback((dataset: DockDataset) => {
    const currentName = datasetNameOverrides[dataset.id] ?? dataset.name;
    const requested = window.prompt("Rename dataset", currentName);
    if (requested === null) return;
    const nextName = requested.trim();
    if (!nextName) {
      window.alert("Dataset name cannot be empty.");
      return;
    }
    if (nextName.length > 100) {
      window.alert("Dataset names must be 100 characters or fewer.");
      return;
    }
    setDatasetNameOverrides((current) => ({ ...current, [dataset.id]: nextName }));
  }, [datasetNameOverrides]);

  const openDataset = useCallback(

    (dataset: DockDataset) => {

      setSelectedId(dataset.id);

      openTab({

        id: `dataset-${dataset.id}`,

        kind: "dataset",

        title: dataset.name,

        datasetId: dataset.id,

      });

    },

    [openTab],

  );

  // Double-clicking a dataset opens a SQL query for it. Reuse an existing
  // query tab already associated with this dataset so repeated double-clicks
  // do not create duplicate tabs or overwrite a user's existing SQL.
  const openDatasetQuery = useCallback(
    (dataset: DockDataset) => {
      setSelectedId(dataset.id);

      const existingQuery = tabs.find(
        (tab) => tab.kind === "sql" && tab.datasetId === dataset.id,
      );

      if (existingQuery) {
        activateWorkspace(existingQuery.id);
        return;
      }

      const id = `sql-dataset-${dataset.id}-${Date.now()}`;
      const tableName = getDatasetTableName(dataset, datasets);
      const query = `-- Query ${dataset.name}\nSELECT *\nFROM ${sqlIdentifier(tableName)};`;
      const number = tabs.filter((tab) => tab.kind === "sql").length + 1;

      setSqlText((current) => ({ ...current, [id]: query }));
      setWorkspaceResults((current) => ({
        ...current,
        [id]: { ...EMPTY_WORKSPACE_RESULT },
      }));

      openTab({
        id,
        kind: "sql",
        title: `Query ${number}`,
        datasetId: dataset.id,
      });
    },
    [activateWorkspace, datasets, openTab, tabs],
  );

  const removeDatasetFromExplorer = useCallback((dataset: DockDataset) => {
    const displayName = datasetDisplayNames.get(dataset.id) ?? dataset.name;
    if (!window.confirm(`Remove dataset "${displayName}" from Dock Data Explorer? This cannot be undone unless you import the file again.`)) return;

    removeDataset(dataset.id);
    setExpandedDatasetIds((current) => {
      if (!(dataset.id in current)) return current;
      const next = { ...current };
      delete next[dataset.id];
      return next;
    });
    setExpandedDatasetTools((current) => {
      if (!(dataset.id in current)) return current;
      const next = { ...current };
      delete next[dataset.id];
      return next;
    });
    setExpandedColumnGroups((current) => {
      if (!(dataset.id in current)) return current;
      const next = { ...current };
      delete next[dataset.id];
      return next;
    });
    setDatasetNameOverrides((current) => {
      if (!(dataset.id in current)) return current;
      const next = { ...current };
      delete next[dataset.id];
      return next;
    });
    setOriginalRowsById((current) => {
      const next = { ...current };
      delete next[dataset.id];
      try {
        window.localStorage.setItem("dock-data-explorer-original-rows-v1", JSON.stringify(next));
      } catch {
        // Storage may be unavailable.
      }
      return next;
    });
    setTabs((current) => {
      const next = current.filter((tab) => tab.datasetId !== dataset.id);
      if (next.length === 0) next.push({ id: "sql-main", kind: "sql", title: "Query 1" });
      if (!next.some((tab) => tab.id === activeTabIdRef.current)) {
        setActiveTabId(next[0].id);
        activeTabIdRef.current = next[0].id;
      }
      return next;
    });
    if (selectedId === dataset.id) setSelectedId(null);
    setSelectedColumn((current) => current?.datasetId === dataset.id ? null : current);
    setPreviewVersion((version) => version + 1);
  }, [datasetDisplayNames, removeDataset, selectedId]);

  const copyDatasetTableName = useCallback(async (dataset: DockDataset) => {
    const tableName = getDatasetTableName(dataset, datasets);
    try {
      await navigator.clipboard.writeText(tableName);
    } catch {
      // Clipboard API may be unavailable in non-secure contexts.
      const temporary = document.createElement("textarea");
      temporary.value = tableName;
      temporary.setAttribute("readonly", "");
      temporary.style.position = "fixed";
      temporary.style.opacity = "0";
      document.body.appendChild(temporary);
      temporary.select();
      document.execCommand("copy");
      temporary.remove();
    }
    setDatasetContextMenu(null);
  }, [datasets]);

  const handleDatasetContextMenu = useCallback((
    event: React.MouseEvent<HTMLDivElement>,
    dataset: DockDataset,
  ) => {
    event.preventDefault();
    event.stopPropagation();
    setSelectedId(dataset.id);

    const menuWidth = 220;
    const menuHeight = 224;
    const edge = 8;
    const x = Math.max(edge, Math.min(event.clientX, window.innerWidth - menuWidth - edge));
    const y = Math.max(edge, Math.min(event.clientY, window.innerHeight - menuHeight - edge));
    setDatasetContextMenu({ datasetId: dataset.id, x, y });
  }, []);

  const openTool = useCallback(

    (tool: QualityAction) => {

      openTab({

        id: `clean-${tool}-${selectedId ?? "none"}`,

        kind: "clean",

        title: tool === "missing-values" ? "Missing values" : "Duplicate rows",

        datasetId: selectedId ?? undefined,

        tool,

      });

    },

    [openTab, selectedId],

  );

  const closeTab = (id: string) => {

    const closingIndex = tabs.findIndex((tab) => tab.id === id);

    const remaining = tabs.filter((tab) => tab.id !== id);

    const nextTabs = remaining.length

      ? remaining

      : [{ id: "sql-main", kind: "sql" as const, title: "Query 1" }];

    setTabs(nextTabs);

    if (activeTabIdRef.current === id) {

      const replacement = nextTabs[Math.max(0, closingIndex - 1)] ?? nextTabs[0];

      const result =

        workspaceResults[replacement.id] ?? { ...EMPTY_WORKSPACE_RESULT };

      activeTabIdRef.current = replacement.id;

      setActiveTabId(replacement.id);

      setResultRows(result.resultRows);

      setResultColumns(result.resultColumns);

      setResultTotalRows(result.totalRows ?? result.resultRows.length);

      setResultMode(result.resultMode);

      setResultView(result.resultView);

      setOutput(result.output);

      setEngineError(result.engineError);

      setElapsedMs(result.elapsedMs);

      if (replacement.datasetId) {

        setSelectedId(replacement.datasetId);

      }

    }

    setWorkspaceResults((current) => {

      const next = { ...current };

      delete next[id];

      if (!next["sql-main"] && nextTabs.some((tab) => tab.id === "sql-main")) {

        next["sql-main"] = { ...EMPTY_WORKSPACE_RESULT };

      }

      return next;

    });

    setSqlText((current) => {

      const next = { ...current };

      delete next[id];

      return next;

    });

    setPythonText((current) => {

      const next = { ...current };

      delete next[id];

      return next;

    });

  };

  const handleImport = async (files: File[]) => {
    try {
      const results = await importFiles(files);
      if (results.length === 0) return;

      const newlyImported = results.map((result) => result.dataset);
      const existingDatasets = datasets.filter(
        (dataset) => !newlyImported.some((added) => added.id === dataset.id),
      );
      const replacements = new Set<string>();

      for (const added of newlyImported) {
        const addedName = normalizedDatasetName(added.name);
        const addedSignature = datasetContentSignature(added.id, added.columns);
        const matches = existingDatasets.filter((existing) => {
          if (normalizedDatasetName(existing.name) === addedName) return true;
          return addedSignature === datasetContentSignature(existing.id, existing.columns);
        });
        if (matches.length === 0) continue;

        const matchNames = matches.map((dataset) => dataset.name).join(", ");
        const replace = window.confirm(
          `An existing dataset matches "${added.name}" (${matchNames}).\n\n` +
          `Replace existing, or keep both?\n\n` +
          `OK = Replace existing dataset(s)\nCancel = Keep both`,
        );
        if (replace) matches.forEach((dataset) => replacements.add(dataset.id));
      }

      // Remove previous copies only after the replacement has imported successfully.
      replacements.forEach((id) => removeDataset(id));

      const dataset = newlyImported[newlyImported.length - 1];
      setSelectedId(dataset.id);
      openDataset(dataset);
      setPreviewVersion((version) => version + 1);
      setEngineError("");
    } catch {
      // The import hook exposes the user-facing import error.
    }
  };

  const refreshDataset = () => {
    setPreviewVersion((version) => version + 1);
  };

  // Keep every dataset view and execution engine in sync after a row mutation.
  const handleDatasetRowsChanged = (
    datasetId: string,
    nextRows: ResultRow[],
  ) => {
    datasetRegistry.replaceRows(datasetId, nextRows);
    refreshDataset();
  };

  const exportCleanedCsv = () => {

    if (!tabDataset) return;

    const rows = datasetRegistry.getRows(tabDataset.id) ?? [];

    const columns = tabDataset.columns.map((column) =>
      typeof column === "string" ? column : column.name,
    );

    const escapeCsv = (value: unknown) => {
      const text = value == null ? "" : String(value);
      return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
    };

    const csv = [
      columns.map(escapeCsv).join(","),
      ...rows.map((row) => columns.map((column) => escapeCsv(row[column])).join(",")),
    ].join("\r\n");

    const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const safeName = (tabDataset.name || "dataset")
      .replace(/[^a-z0-9-_]+/gi, "-")
      .replace(/^-+|-+$/g, "") || "dataset";

    link.href = url;
    link.download = `${safeName}-cleaned.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

  };

  const createQuery = () => {

    const number = tabs.filter((tab) => tab.kind === "sql").length + 1;

    const id = `sql-${Date.now()}`;

    setSqlText((current) => ({

      ...current,

      [id]: DEFAULT_SQL,

    }));

    setWorkspaceResults((current) => ({

      ...current,

      [id]: { ...EMPTY_WORKSPACE_RESULT },

    }));

    openTab({

      id,

      kind: "sql",

      title: `Query ${number}`,

      datasetId: selectedId ?? undefined,

    });

  };

  const createNotebook = () => {

    const id = `python-${Date.now()}`;

    const number = tabs.filter((tab) => tab.kind === "python").length + 1;

    setPythonText((current) => ({

      ...current,

      [id]: DEFAULT_PYTHON,

    }));

    setWorkspaceResults((current) => ({

      ...current,

      [id]: { ...EMPTY_WORKSPACE_RESULT },

    }));

    openTab({

      id,

      kind: "python",

      title: `Python ${number}`,

      datasetId: selectedId ?? undefined,

    });

  };


  // Import a code snippet sent from a HackersHarbor blog article.
  useEffect(() => {
    const storageKey = "hackersharbor:dock:blog-snippet:v1";

    try {
      const rawSnippet = window.sessionStorage.getItem(storageKey);

      if (!rawSnippet) return;

      // Consume the handoff before creating the tab.
      window.sessionStorage.removeItem(storageKey);

      const snippet = JSON.parse(rawSnippet) as {
        code?: unknown;
        language?: unknown;
        title?: unknown;
      };

      if (
        typeof snippet.code !== "string" ||
        !snippet.code.trim() ||
        snippet.code.length > 100_000 ||
        (snippet.language !== "sql" && snippet.language !== "python")
      ) {
        return;
      }

      const language = snippet.language;
      const code = snippet.code;

      const articleTitle =
        typeof snippet.title === "string"
          ? snippet.title.trim().slice(0, 60)
          : "";

      const number =
        tabs.filter((tab) => tab.kind === language).length + 1;

      const id = `blog-${language}-${Date.now()}`;

      const title = articleTitle
        ? articleTitle
        : language === "sql"
          ? `Blog Query ${number}`
          : `Blog Python ${number}`;

      const tab: WorkspaceTab = {
        id,
        kind: language,
        title,
        datasetId: selectedId ?? undefined,
      };

      if (language === "sql") {
        setSqlText((current) => ({
          ...current,
          [id]: code,
        }));
      } else {
        setPythonText((current) => ({
          ...current,
          [id]: code,
        }));
      }

      setWorkspaceResults((current) => ({
        ...current,
        [id]: { ...EMPTY_WORKSPACE_RESULT },
      }));

      openTab(tab);
    } catch (error) {
      console.error("Could not import the blog code snippet:", error);

      try {
        window.sessionStorage.removeItem(storageKey);
      } catch {
        // Storage may be unavailable.
      }
    }
  }, [openTab, selectedId, tabs]);
  const toggleTree = (key: string) => {

    setExpanded((current) => ({

      ...current,

      [key]: !current[key],

    }));

  };

  const previousSqlEditorRequest = useRef(0);
  const previousPythonEditorRequest = useRef(0);
  const createQueryRef = useRef(createQuery);
  const createNotebookRef = useRef(createNotebook);
  createQueryRef.current = createQuery;
  createNotebookRef.current = createNotebook;

  useEffect(() => {
    // Every SQL Editor sidebar click creates a new query tab, including
    // consecutive clicks while SQL Editor is already selected.
    if (openSqlEditorRequest > previousSqlEditorRequest.current) {
      const requestsToOpen = openSqlEditorRequest - previousSqlEditorRequest.current;
      previousSqlEditorRequest.current = openSqlEditorRequest;
      for (let index = 0; index < requestsToOpen; index += 1) {
        createQueryRef.current();
      }
    }
  }, [openSqlEditorRequest]);

  useEffect(() => {
    // Every Python Editor sidebar click creates a new Python tab while keeping
    // previously opened Python and SQL tabs untouched.
    if (openPythonEditorRequest > previousPythonEditorRequest.current) {
      const requestsToOpen = openPythonEditorRequest - previousPythonEditorRequest.current;
      previousPythonEditorRequest.current = openPythonEditorRequest;
      for (let index = 0; index < requestsToOpen; index += 1) {
        createNotebookRef.current();
      }
    }
  }, [openPythonEditorRequest]);

  const editorDataset = tabDataset ?? selectedDataset;

  const editorValue =
    activeTab?.kind === "python"
      ? pythonText[activeTab.id] ?? DEFAULT_PYTHON
      : editorDataset
        ? (sqlText[activeTab?.id ?? "sql-main"] ?? DEFAULT_SQL).replace(
            /{{table}}/g,
            sqlIdentifier(
              getDatasetTableName(editorDataset, datasets),
            ),
          )
        : activeTab?.id.startsWith("blog-sql-")
          ? sqlText[activeTab.id] ?? EMPTY_SQL_STARTER
          : EMPTY_SQL_STARTER;
  const onEditorChange = (value: string) => {

    if (!activeTab) return;

    if (activeTab.kind === "python") {

      setPythonText((current) => ({

        ...current,

        [activeTab.id]: value,

      }));

    } else {

      setSqlText((current) => ({

        ...current,

        [activeTab.id]: value,

      }));

    }

  };

  const editorViewRef = useRef<EditorView | null>(null);

  const insertEdaAnalysis = (analysis: string) => {
    if (!activeTab || activeTab.kind !== "python" || activePythonMode !== "EDA") return;
    const view = editorViewRef.current;
    if (!view) return;

    const snippets: Record<string, string> = {
      overview: `\n\n# DATASET OVERVIEW\nprint("Dataset shape:", df.shape)\nprint("\\nColumn names:", list(df.columns))\nprint("\\nData types:")\nprint(df.dtypes.to_string())\nprint("\\nSample rows:")\nprint(df.head(10).to_string(index=False))\n`,
      missing: `\n\n# MISSING-VALUE ANALYSIS\n_missing = df.isna().sum().sort_values(ascending=False)\n_missing_report = pd.DataFrame({\n    "missing_count": _missing,\n    "missing_percent": (df.isna().mean() * 100).round(2)\n})\nprint(_missing_report.to_string())\n`,
      statistics: `\n\n# DESCRIPTIVE STATISTICS\nprint(df.describe(include="all").transpose().to_string())\n`,
      duplicates: `\n\n# DUPLICATE-ROW ANALYSIS\n_duplicate_count = int(df.duplicated().sum())\nprint(f"Duplicate rows: {_duplicate_count:,}")\nprint(f"Unique rows: {len(df) - _duplicate_count:,}")\n`,
      outliers: `\n\n# POTENTIAL NUMERIC OUTLIERS (1.5 × IQR)\n_numeric = df.select_dtypes(include="number")\nif _numeric.empty:\n    print("No numeric columns are available for outlier analysis.")\nelse:\n    _outlier_rows = []\n    for _column in _numeric.columns:\n        _series = _numeric[_column].dropna()\n        if _series.empty:\n            continue\n        _q1, _q3 = _series.quantile([0.25, 0.75])\n        _iqr = _q3 - _q1\n        _count = int(((_series < _q1 - 1.5 * _iqr) | (_series > _q3 + 1.5 * _iqr)).sum())\n        _outlier_rows.append({"column": _column, "outlier_count": _count, "outlier_percent": round(_count / len(_series) * 100, 2)})\n    print(pd.DataFrame(_outlier_rows).to_string(index=False) if _outlier_rows else "No numeric values to inspect.")\n`,
      correlation: `\n\n# NUMERIC CORRELATION MATRIX\n_corr = df.select_dtypes(include="number").corr(numeric_only=True)\nif _corr.empty or len(_corr.columns) < 2:\n    print("At least two numeric columns are needed for correlation analysis.")\nelse:\n    print(_corr.round(3).to_string())\n    _fig, _ax = plt.subplots(figsize=(max(6, len(_corr.columns) * 0.8), max(4, len(_corr.columns) * 0.65)))\n    _image = _ax.imshow(_corr, cmap="coolwarm", vmin=-1, vmax=1)\n    _ax.set_xticks(range(len(_corr.columns)))\n    _ax.set_yticks(range(len(_corr.columns)))\n    _ax.set_xticklabels(_corr.columns, rotation=45, ha="right")\n    _ax.set_yticklabels(_corr.columns)\n    _ax.set_title("Feature correlation")\n    _fig.colorbar(_image, ax=_ax, fraction=0.046, pad=0.04)\n    _fig.tight_layout()\n`,
      distributions: `\n\n# NUMERIC DISTRIBUTIONS\n_numeric_columns = list(df.select_dtypes(include="number").columns)\nif not _numeric_columns:\n    print("No numeric columns are available for distribution plots.")\nelse:\n    _plot_columns = _numeric_columns[:12]\n    _fig, _axes = plt.subplots(len(_plot_columns), 1, figsize=(8, max(3, 2.6 * len(_plot_columns))))\n    if len(_plot_columns) == 1:\n        _axes = [_axes]\n    for _ax, _column in zip(_axes, _plot_columns):\n        _values = df[_column].dropna()\n        _ax.hist(_values, bins=30, edgecolor="white", alpha=0.85)\n        _ax.set_title(_column)\n        _ax.set_ylabel("Count")\n    _fig.tight_layout()\n    if len(_numeric_columns) > len(_plot_columns):\n        print(f"Showing {len(_plot_columns)} of {len(_numeric_columns)} numeric columns.")\n`,
    };

    const snippet = snippets[analysis];
    if (!snippet) return;
    const selection = view.state.selection.main;
    const from = selection.from;
    const to = selection.to;
    const prefix = from > 0 && view.state.doc.sliceString(0, from).trim() ? "\n" : "";
    const insertion = `${prefix}${snippet}`;
    view.dispatch({
      changes: { from, to, insert: insertion },
      selection: { anchor: from + insertion.length },
      scrollIntoView: true,
    });
    view.focus();
  };

  const insertColumnIntoEditor = (columnName: string) => {
    if (!activeTab || (activeTab.kind !== "sql" && activeTab.kind !== "python")) {
      return;
    }

    const view = editorViewRef.current;
    if (!view) return;

    const currentValue = view.state.doc.toString();
    const selection = view.state.selection.main;
    const selectionStart = selection.from;
    const selectionEnd = selection.to;
    const insertion = activeTab.kind === "python"
      ? `data[${JSON.stringify(columnName)}]`
      : sqlIdentifier(columnName);
    const before = currentValue.slice(0, selectionStart);
    const after = currentValue.slice(selectionEnd);
    const needsLeadingSpace = before.length > 0 && !/[\s([.,=]$/.test(before);
    const needsTrailingSpace = after.length > 0 && !/^[\s),.;\]]/.test(after);
    const textToInsert = `${needsLeadingSpace ? " " : ""}${insertion}${needsTrailingSpace ? " " : ""}`;
    const nextCursor = selectionStart + textToInsert.length;

    view.dispatch({
      changes: { from: selectionStart, to: selectionEnd, insert: textToInsert },
      selection: { anchor: nextCursor },
      scrollIntoView: true,
    });
    view.focus();
  };

  const toggleColumnForSelect = (datasetId: string, columnName: string) => {
    setSelectedColumnsByDataset((current) => {
      const selected = current[datasetId] ?? [];
      const next = selected.includes(columnName)
        ? selected.filter((name) => name !== columnName)
        : [...selected, columnName];
      return { ...current, [datasetId]: next };
    });
  };

  const generateSelectForDataset = (dataset: DockDataset) => {
    const selectedColumns = selectedColumnsByDataset[dataset.id] ?? [];
    if (!selectedColumns.length) return;

    const tableName = getDatasetTableName(dataset, datasets);
    const query = `SELECT\n  ${selectedColumns.map(sqlIdentifier).join(",\n  ")}\nFROM ${sqlIdentifier(tableName)};`;
    const existingQuery = tabs.find(
      (tab) => tab.kind === "sql" && tab.datasetId === dataset.id,
    );

    if (existingQuery) {
      setSqlText((current) => ({ ...current, [existingQuery.id]: query }));
      setWorkspaceResults((current) => ({
        ...current,
        [existingQuery.id]: { ...EMPTY_WORKSPACE_RESULT },
      }));
      activateWorkspace(existingQuery.id);
      return;
    }

    const id = `sql-select-${dataset.id}-${Date.now()}`;
    const number = tabs.filter((tab) => tab.kind === "sql").length + 1;
    setSqlText((current) => ({ ...current, [id]: query }));
    setWorkspaceResults((current) => ({
      ...current,
      [id]: { ...EMPTY_WORKSPACE_RESULT },
    }));
    openTab({
      id,
      kind: "sql",
      title: `Query ${number}`,
      datasetId: dataset.id,
    });
  };

  const lineCount = Math.max(1, editorValue.split("\n").length);

  const columns = useMemo(
    () => resultColumns.length ? resultColumns : Object.keys(resultRows[0] ?? {}),
    [resultColumns, resultRows],
  );

  const sortedResultRows = useMemo(() => {
    if (!resultSort) return resultRows;
    const direction = resultSort.direction === "asc" ? 1 : -1;
    return [...resultRows].sort((left, right) => {
      const a = left[resultSort.column];
      const b = right[resultSort.column];
      if (a === null || a === undefined) return b === null || b === undefined ? 0 : 1;
      if (b === null || b === undefined) return -1;
      const aNumber = typeof a === "number" ? a : Number(String(a).trim());
      const bNumber = typeof b === "number" ? b : Number(String(b).trim());
      if (String(a).trim() !== "" && String(b).trim() !== "" && Number.isFinite(aNumber) && Number.isFinite(bNumber)) {
        return (aNumber - bNumber) * direction;
      }
      return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: "base" }) * direction;
    });
  }, [resultRows, resultSort]);

  const copyResultText = useCallback(async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const temporary = document.createElement("textarea");
      temporary.value = value;
      temporary.style.position = "fixed";
      temporary.style.opacity = "0";
      document.body.appendChild(temporary);
      temporary.select();
      document.execCommand("copy");
      temporary.remove();
    }
  }, []);

  const copyResultRow = useCallback((row: ResultRow) => {
    const text = columns.map((column) => displayValue(row[column])).join("\t");
    void copyResultText(text);
  }, [columns, copyResultText]);

  const beginResultColumnResize = (event: ReactMouseEvent<HTMLSpanElement>, column: string) => {
    event.preventDefault();
    event.stopPropagation();
    const startX = event.clientX;
    const startWidth = resultColumnWidths[column] ?? 180;
    const onMove = (moveEvent: MouseEvent) => {
      const nextWidth = Math.max(80, Math.min(720, startWidth + moveEvent.clientX - startX));
      setResultColumnWidths((current) => ({ ...current, [column]: nextWidth }));
    };
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  // -------------------------------------------------------------------------
  // SQL Results export utilities
  // All result exports use the currently displayed resultRows and columns.
  // -------------------------------------------------------------------------

  const getResultExportData = useCallback(() => ({ columns, rows: resultRows }), [columns, resultRows]);

  const escapeCsvValue = (value: unknown) => {
    if (value === null || value === undefined) return "";
    const text = typeof value === "object" ? JSON.stringify(value) : String(value);
    return `"${text.replace(/"/g, '""')}"`;
  };

  const resultToCsv = () => {
    const { columns: exportColumns, rows } = getResultExportData();
    if (!exportColumns.length) return "";
    return [
      exportColumns.map(escapeCsvValue).join(","),
      ...rows.map((row) => exportColumns.map((column) => escapeCsvValue(row[column])).join(",")),
    ].join("\r\n");
  };

  const resultToTsv = () => {
    const { columns: exportColumns, rows } = getResultExportData();
    if (!exportColumns.length) return "";
    const escapeTsvValue = (value: unknown) => value === null || value === undefined
      ? ""
      : String(value).replace(/\t/g, " ").replace(/\r?\n/g, " ");
    return [
      exportColumns.map(escapeTsvValue).join("\t"),
      ...rows.map((row) => exportColumns.map((column) => escapeTsvValue(row[column])).join("\t")),
    ].join("\r\n");
  };

  const resultToMarkdown = () => {
    const { columns: exportColumns, rows } = getResultExportData();
    if (!exportColumns.length) return "";
    const escapeMarkdown = (value: unknown) => value === null || value === undefined
      ? ""
      : String(value).replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
    return [
      `| ${exportColumns.map(escapeMarkdown).join(" | ")} |`,
      `| ${exportColumns.map(() => "---").join(" | ")} |`,
      ...rows.map((row) => `| ${exportColumns.map((column) => escapeMarkdown(row[column])).join(" | ")} |`),
    ].join("\n");
  };

  const resultToSql = () => {
    const { columns: exportColumns, rows } = getResultExportData();
    if (!exportColumns.length || !rows.length) return "";
    const quoteIdentifier = (identifier: string) => `"${identifier.replace(/"/g, '""')}"`;
    const sqlValue = (value: unknown): string => {
      if (value === null || value === undefined) return "NULL";
      if (typeof value === "number") return Number.isFinite(value) ? String(value) : "NULL";
      if (typeof value === "boolean") return value ? "TRUE" : "FALSE";
      if (typeof value === "object") return `'${JSON.stringify(value).replace(/'/g, "''")}'`;
      return `'${String(value).replace(/'/g, "''")}'`;
    };
    const columnList = exportColumns.map(quoteIdentifier).join(", ");
    return rows.map((row) => {
      const values = exportColumns.map((column) => sqlValue(row[column])).join(", ");
      return `INSERT INTO exported_results (${columnList}) VALUES (${values});`;
    }).join("\n");
  };

  const downloadResultFile = (content: string | Blob, filename: string, mimeType: string) => {
    const blob = content instanceof Blob ? content : new Blob([content], { type: `${mimeType};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const copyResultToClipboard = async (content: string) => {
    if (!content) return;
    try {
      await navigator.clipboard.writeText(content);
    } catch {
      setEngineError("Could not copy the results. Check your browser clipboard permissions.");
    }
  };

  const exportResultsCsv = () => {
    const csv = resultToCsv();
    if (!csv) return;
    downloadResultFile(csv, "query-results.csv", "text/csv");
  };

  const exportResultsJson = () => {
    const { rows } = getResultExportData();
    if (!rows.length) return;
    downloadResultFile(JSON.stringify(rows, null, 2), "query-results.json", "application/json");
  };

  const exportResultsMarkdown = () => {
    const markdown = resultToMarkdown();
    if (!markdown) return;
    downloadResultFile(markdown, "query-results.md", "text/markdown");
  };

  const exportResultsTsv = () => {
    const tsv = resultToTsv();
    if (!tsv) return;
    downloadResultFile(tsv, "query-results.tsv", "text/tab-separated-values");
  };

  const exportResultsSql = () => {
    const sql = resultToSql();
    if (!sql) return;
    downloadResultFile(sql, "query-results.sql", "application/sql");
  };

  const exportResultsExcel = () => {
    const { columns: exportColumns, rows } = getResultExportData();
    if (!exportColumns.length || !rows.length) return;
    const worksheet = XLSX.utils.json_to_sheet(rows, { header: exportColumns });
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Query Results");
    XLSX.writeFile(workbook, "query-results.xlsx");
  };

  // Memoize result metadata so switching Results / Output / Chart does not
  // rescan every row and column for large SQL result sets.
  const numericColumns = useMemo(
    () => columns.filter((column) =>
      resultRows.some((row) =>
        row[column] !== null &&
        row[column] !== undefined &&
        row[column] !== "" &&
        (typeof row[column] === "number" || Number.isFinite(Number(row[column]))),
      ),
    ),
    [columns, resultRows],
  );

  const defaultValueColumn = useMemo(() => (
    numericColumns.find((column) => {
      const name = column.trim().toLowerCase().replace(/[\\s_-]+/g, "");
      if (name === "id" || name.endsWith("id") || name === "uuid" || name.endsWith("key")) return false;
      const values = resultRows
        .map((row) => row[column])
        .filter((value) => value !== null && value !== undefined && value !== "");
      return values.length > 0 && new Set(values.map((value) => String(value))).size < resultRows.length;
    }) ?? numericColumns.find((column) => !/(^|[_\\s-])id($|[_\\s-])/i.test(column))
  ), [numericColumns, resultRows]);

  const previousChartRowsRef = useRef<ResultRow[] | null>(null);

  useEffect(() => {
    if (!resultRows.length || !columns.length) return;

    // Use Average as the default for each newly produced result set. Preserve
    // the user's chosen aggregation while they adjust chart controls for the
    // same result set.
    const isNewResultSet = previousChartRowsRef.current !== resultRows;
    if (isNewResultSet) {
      previousChartRowsRef.current = resultRows;
      setChartAggregation(defaultValueColumn ? "average" : "count");
    }

    if (!chartColumn || !columns.includes(chartColumn)) {
      const normalizedName = (column: string) => column.trim().toLowerCase().replace(/[\s_-]+/g, "");
      const preferredCategoryNames = ["department", "category", "segment", "group", "team", "region", "division", "type", "class"];
      const preferredCategory = columns.find((column) => preferredCategoryNames.includes(normalizedName(column)) && !numericColumns.includes(column));
      const repeatedCategorical = columns.find((column) => {
        if (numericColumns.includes(column)) return false;
        const normalized = normalizedName(column);
        if (["id", "uuid", "name", "firstname", "lastname", "fullname", "email"].includes(normalized) || normalized.endsWith("id")) return false;
        const values = resultRows.map((row) => displayValue(row[column]));
        return new Set(values).size < values.length;
      });
      const nonUniqueName = columns.find((column) => {
        if (numericColumns.includes(column)) return false;
        const values = resultRows.map((row) => displayValue(row[column]));
        return new Set(values).size < values.length;
      });
      const category = preferredCategory ?? repeatedCategorical ?? nonUniqueName ?? columns.find((column) => !numericColumns.includes(column)) ?? columns[0];
      setChartColumn(category ?? "");
    }
    if (!chartValueColumn || !numericColumns.includes(chartValueColumn)) {
      setChartValueColumn(defaultValueColumn ?? "");
      setChartAggregation(defaultValueColumn ? "average" : "count");
    }
  }, [resultRows, columns, numericColumns, chartColumn, chartValueColumn, defaultValueColumn]);

  const chartData = useMemo(() => {
    if (!chartColumn || !resultRows.length) return [];

    type ChartBucket = {
      label: string;
      count: number;
      sum: number;
      min: number;
      max: number;
      numericCount: number;
      values?: number[];
    };

    const needsMedian = chartAggregation === "median";
    const buckets = new Map<string, ChartBucket>();

    for (const row of resultRows) {
      const label = displayValue(row[chartColumn]);
      let bucket = buckets.get(label);
      if (!bucket) {
        bucket = {
          label,
          count: 0,
          sum: 0,
          min: Number.POSITIVE_INFINITY,
          max: Number.NEGATIVE_INFINITY,
          numericCount: 0,
          ...(needsMedian ? { values: [] as number[] } : {}),
        };
        buckets.set(label, bucket);
      }

      bucket.count += 1;
      if (chartValueColumn) {
        const raw = row[chartValueColumn];
        const numeric = typeof raw === "number" ? raw : Number(raw);
        if (raw !== null && raw !== undefined && raw !== "" && Number.isFinite(numeric)) {
          bucket.sum += numeric;
          bucket.numericCount += 1;
          bucket.min = Math.min(bucket.min, numeric);
          bucket.max = Math.max(bucket.max, numeric);
          if (needsMedian) bucket.values!.push(numeric);
        }
      }
    }

    let grouped = Array.from(buckets.values(), (bucket) => {
      let value = bucket.count;
      if (chartAggregation === "sum") value = bucket.sum;
      else if (chartAggregation === "average") {
        value = bucket.numericCount ? bucket.sum / bucket.numericCount : 0;
      } else if (chartAggregation === "min") value = bucket.min === Number.POSITIVE_INFINITY ? 0 : bucket.min;
      else if (chartAggregation === "max") value = bucket.max === Number.NEGATIVE_INFINITY ? 0 : bucket.max;
      else if (chartAggregation === "median") {
        const values = bucket.values ?? [];
        values.sort((a, b) => a - b);
        const middle = Math.floor(values.length / 2);
        value = values.length
          ? (values.length % 2 ? values[middle] : (values[middle - 1] + values[middle]) / 2)
          : 0;
      }
      return { label: bucket.label, value, count: bucket.count };
    });

    if (chartSort === "value-desc") grouped.sort((a, b) => b.value - a.value);
    else if (chartSort === "value-asc") grouped.sort((a, b) => a.value - b.value);
    else if (chartSort === "label-asc") grouped.sort((a, b) => a.label.localeCompare(b.label));
    else grouped.sort((a, b) => b.label.localeCompare(a.label));

    const limit = Math.max(1, Math.min(100, Number(chartTopN) || 10));
    if (grouped.length > limit) {
      const visible = grouped.slice(0, limit);
      const remainder = grouped.slice(limit);
      visible.push({
        label: "Other",
        value: remainder.reduce((sum, item) => sum + item.value, 0),
        count: remainder.reduce((sum, item) => sum + item.count, 0),
      });
      grouped = visible;
    }
    return grouped;
  }, [chartColumn, chartValueColumn, chartAggregation, chartSort, chartTopN, resultRows]);

  const exportChartPng = useCallback(() => {
    if (!chartData.length) return;
    const width = 1200;
    const height = 700;
    const margin = { top: 70, right: 45, bottom: 130, left: 105 };
    const plotWidth = width - margin.left - margin.right;
    const plotHeight = height - margin.top - margin.bottom;
    const maxValue = Math.max(1, ...chartData.map((item) => item.value));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.fillStyle = "#17191c";
    context.fillRect(0, 0, width, height);
    context.font = "600 22px Arial";
    context.fillStyle = "#f3f4f6";
    context.fillText(`${chartValueColumn || "Rows"} by ${chartColumn}`, margin.left, 38);
    context.font = "14px Arial";
    context.strokeStyle = "#383d43";
    context.fillStyle = "#b8c0ca";
    for (let tick = 0; tick <= 5; tick += 1) {
      const value = maxValue * tick / 5;
      const y = margin.top + plotHeight - plotHeight * tick / 5;
      context.beginPath(); context.moveTo(margin.left, y); context.lineTo(width - margin.right, y); context.stroke();
      context.textAlign = "right"; context.fillText(formatChartValue(value, chartAggregation), margin.left - 12, y + 5);
    }
    const slot = plotWidth / chartData.length;
    const barWidth = Math.min(56, slot * 0.62);
    chartData.forEach((item, index) => {
      const barHeight = Math.max(0, item.value / maxValue * plotHeight);
      const x = margin.left + index * slot + (slot - barWidth) / 2;
      const y = margin.top + plotHeight - barHeight;
      context.fillStyle = "#29b77a"; context.fillRect(x, y, barWidth, barHeight);
      context.fillStyle = "#f3f4f6"; context.textAlign = "center";
      context.fillText(formatChartValue(item.value, chartAggregation), x + barWidth / 2, Math.max(margin.top + 14, y - 8));
      context.save(); context.translate(x + barWidth / 2, margin.top + plotHeight + 18); context.rotate(-Math.PI / 4);
      context.fillStyle = "#c7cdd5"; context.textAlign = "right"; context.fillText(item.label.slice(0, 32), 0, 0); context.restore();
    });
    context.save(); context.translate(28, margin.top + plotHeight / 2); context.rotate(-Math.PI / 2);
    context.fillStyle = "#d1d5db"; context.textAlign = "center"; context.fillText(`${chartAggregation === "average" ? "Average" : chartAggregation[0].toUpperCase() + chartAggregation.slice(1)} ${chartValueColumn || "rows"}`, 0, 0); context.restore();
    context.fillStyle = "#d1d5db"; context.textAlign = "center"; context.fillText(chartColumn, margin.left + plotWidth / 2, height - 18);
    const link = document.createElement("a");
    link.download = `dock-chart-${(chartColumn || "chart").replace(/[^a-z0-9-_]+/gi, "-")}.png`;
    link.href = canvas.toDataURL("image/png"); link.click();
  }, [chartData, chartColumn, chartValueColumn, chartAggregation]);

  const runSql = async () => {

    const tabId = activeTabIdRef.current;

    interruptRequestedRef.current = false;
    setIsRunning(true);
    setEngineError("");
    setSqlErrorDetails("");
    editorViewRef.current?.dispatch({
      effects: setSqlErrorLineEffect.of(null),
    });

    let connection: duckdb.AsyncDuckDBConnection;
    try {
      connection = await ensureSqlRuntime();
      await datasetRegistrationRef.current;
    } catch (error) {
      const message = errorMessage(error);
      setEngineError(message);
      saveWorkspaceResult(tabId, {
        ...(workspaceResults[tabId] ?? EMPTY_WORKSPACE_RESULT),
        engineError: message,
      });
      setIsRunning(false);
      return;
    }

    const tab = tabs.find((item) => item.id === tabId);

    const dataset = tab?.datasetId

      ? datasets.find((item) => item.id === tab.datasetId) ?? selectedDataset

      : selectedDataset;

    const tableName = sqlName(

      dataset ? getDatasetTableName(dataset, datasets) : "dataset",

    );

    const sourceSql = sqlText[tabId] ?? DEFAULT_SQL;
    if (/{{table}}/i.test(sourceSql) && !dataset) {
      const message = "Import a dataset and select it in Explorer before running this query, or replace {{table}} with an existing SQL table name.";
      setEngineError(message);
      saveWorkspaceResult(tabId, {
        ...(workspaceResults[tabId] ?? EMPTY_WORKSPACE_RESULT),
        engineError: message,
      });
      setIsRunning(false);
      return;
    }

    const query = sourceSql.replace(
      /{{table}}/g,
      sqlIdentifier(tableName),
    );


    setEngineError("");

    let elapsed = 0;
    try {
      // Registration and table synchronization are not part of query duration.
      await datasetRegistrationRef.current;

      const queryStart = performance.now();
      const result = await connection.query(query);
      elapsed = Math.round(performance.now() - queryStart);
      if (interruptRequestedRef.current) {
        const message = "Interrupt requested. The current DuckDB operation has finished and its results were discarded.";
        saveWorkspaceResult(tabId, { ...(workspaceResults[tabId] ?? EMPTY_WORKSPACE_RESULT), engineError: message, elapsedMs: elapsed });
        if (activeTabIdRef.current === tabId) setEngineError(message);
        return;
      }

      const resultFields = result.schema.fields;

      // Read cells from their typed Arrow vectors instead of StructRow.toJSON().
      // toJSON() serializes certain DuckDB/Arrow integer scalars into quoted
      // JSON strings (for example, a HUGEINT can become the string \"29\").
      // Vector.get() returns the typed scalar directly, preserving numeric
      // values and avoiding JSON-escape artifacts for every SQL result column.
      const resultVectors = resultFields.map((_, fieldIndex) =>
        result.getChildAt(fieldIndex),
      );
      const rows = Array.from({ length: result.numRows }, (_, rowIndex) => {
        const value: Record<string, unknown> = {};

        resultFields.forEach((field, fieldIndex) => {
          const vector = resultVectors[fieldIndex];
          value[field.name] = vector ? vector.get(rowIndex) ?? null : null;
        });

        return value as ResultRow;
      });

      const resultFieldNames = resultFields.map((field) => field.name);

      const nextResult: WorkspaceResult = {

        resultRows: rows.slice(0, Math.max(1, Number(rowLimit) || 100)),

        totalRows: rows.length,

        resultColumns: resultFieldNames,

        resultMode: "table",

        resultView: "table",

        output: `${rows.length} row(s) returned.`,

        engineError: "",

        elapsedMs: elapsed,

      };

      saveWorkspaceResult(tabId, nextResult);

      if (activeTabIdRef.current === tabId) {

        setResultRows(nextResult.resultRows);

        setResultColumns(nextResult.resultColumns);

        setResultTotalRows(nextResult.totalRows ?? nextResult.resultRows.length);

        setResultMode(nextResult.resultMode);

        setResultView(nextResult.resultView);

        setOutput(nextResult.output);

        setEngineError("");

        setElapsedMs(nextResult.elapsedMs);

      }

    } catch (error) {

      const message = errorMessage(error);
      const friendlyMessage = getFriendlySqlError(message);
      const errorLine = getSqlErrorLine(message);

      const nextResult: WorkspaceResult = {

        ...(workspaceResults[tabId] ?? EMPTY_WORKSPACE_RESULT),

        engineError: `${friendlyMessage}\n\nTechnical details: ${message}`,

        elapsedMs: elapsed,

      };

      saveWorkspaceResult(tabId, nextResult);

      if (activeTabIdRef.current === tabId) {

        setEngineError(friendlyMessage);
        setSqlErrorDetails(message);
        if (errorLine !== null) {
          editorViewRef.current?.dispatch({
            effects: setSqlErrorLineEffect.of(errorLine),
          });
        }

        setElapsedMs(nextResult.elapsedMs);

      }

    } finally {

      setIsRunning(false);

    }

  };

  const failPythonWorker = (worker: Worker, error: Error) => {
    // Ignore late failures from a worker that has already been replaced.
    if (pythonWorkerRef.current !== worker) return;

    pythonWorkerPendingRef.current.forEach((pending) => {
      if (pending.timeoutId) clearTimeout(pending.timeoutId);
      pending.reject(error);
    });
    pythonWorkerPendingRef.current.clear();

    worker.terminate();
    pythonWorkerRef.current = null;
    pythonInitPromiseRef.current = null;

    // A restarted Pyodide runtime has no Python globals or loaded packages.
    // Invalidate every cache so the next run performs a complete resync.
    pythonDatasetCacheRef.current.clear();
    pythonSelectedDatasetCacheRef.current = null;
    edaPackagesLoadedRef.current = false;
    visualizationPackagesLoadedRef.current = false;
    mlPackagesLoadedRef.current = false;

    setPythonReady(false);
    setPythonEngineError(error.message);
  };

  const ensurePythonWorker = async (): Promise<void> => {
    if (pythonWorkerRef.current && pythonInitPromiseRef.current) {
      return pythonInitPromiseRef.current;
    }

    if (!pythonInitPromiseRef.current) {
      pythonInitPromiseRef.current = new Promise<void>((resolve, reject) => {
        const worker = new Worker("/workers/dock-python.worker.js");
        pythonWorkerRef.current = worker;

        worker.onmessage = (event: MessageEvent<DockPythonWorkerResponse>) => {
          const response = event.data;
          if (response.type === "status") return;

          if (typeof response.id === "number") {
            const pending = pythonWorkerPendingRef.current.get(response.id);
            if (pending) {
              if (pending.timeoutId) clearTimeout(pending.timeoutId);
              pythonWorkerPendingRef.current.delete(response.id);
              pending.resolve(response);
            }
          }
        };

        worker.onerror = (event) => {
          event.preventDefault();
          failPythonWorker(
            worker,
            new Error(event.message || "Dock Studio Python Worker failed."),
          );
        };

        worker.onmessageerror = () => {
          failPythonWorker(
            worker,
            new Error("Dock Studio Python Worker returned an unreadable message."),
          );
        };

        const id = ++pythonWorkerRequestIdRef.current;
        const initializationTimeoutMs = DOCK_PYTHON_WORKER_TIMEOUTS.initialize;
        const initializationTimeoutSeconds = Math.ceil(initializationTimeoutMs / 1000);
        const timeoutId = setTimeout(() => {
          failPythonWorker(
            worker,
            new Error(
              `Dock Studio Python Worker initialization timed out after ${initializationTimeoutSeconds} seconds. The worker was restarted; run your code again.`,
            ),
          );
        }, initializationTimeoutMs);

        pythonWorkerPendingRef.current.set(id, {
          timeoutId,
          resolve: (response) => {
            if (response.type !== "initialized" || response.success !== true) {
              const message = response.error || response.message || "Python Worker initialization failed.";
              const initializationError = new Error(message);
              failPythonWorker(worker, initializationError);
              reject(initializationError);
              return;
            }
            setPythonEngineError("");
            setPythonReady(true);
            resolve();
          },
          reject,
        });

        try {
          worker.postMessage({ id, type: "initialize" });
        } catch (error) {
          failPythonWorker(
            worker,
            error instanceof Error ? error : new Error(String(error)),
          );
        }
      });
    }

    return pythonInitPromiseRef.current;
  };

  const requestPythonWorker = async (
    type: Exclude<DockPythonWorkerRequestType, "initialize">,
    payload: Record<string, unknown> = {},
  ): Promise<DockPythonWorkerResponse> => {
    await ensurePythonWorker();
    const worker = pythonWorkerRef.current;
    if (!worker) throw new Error("Dock Studio Python Worker is not available.");

    const id = ++pythonWorkerRequestIdRef.current;
    return new Promise<DockPythonWorkerResponse>((resolve, reject) => {
      const timeoutMs = DOCK_PYTHON_WORKER_TIMEOUTS[type];
      const timeoutSeconds = Math.ceil(timeoutMs / 1000);
      const operationLabel = type === "load-packages"
        ? "Python package loading"
        : "Python execution";
      const timeoutId = setTimeout(() => {
        failPythonWorker(
          worker,
          new Error(
            `${operationLabel} timed out after ${timeoutSeconds} seconds. The Python worker was restarted; run your code again.`,
          ),
        );
      }, timeoutMs);

      pythonWorkerPendingRef.current.set(id, { resolve, reject, timeoutId });
      try {
        worker.postMessage({ id, type, ...payload });
      } catch (error) {
        clearTimeout(timeoutId);
        pythonWorkerPendingRef.current.delete(id);
        reject(error instanceof Error ? error : new Error(String(error)));
      }
    });
  };

  const loadDockPythonPackages = async (packages: string[]): Promise<void> => {
    if (packages.length === 0) return;
    const response = await requestPythonWorker("load-packages", { packages });
    if (response.type !== "packages-loaded" || response.success !== true) {
      throw new Error(response.error || "Could not load the required Python packages.");
    }
  };

  useEffect(() => {
    return () => {
      const worker = pythonWorkerRef.current;
      if (worker) worker.terminate();
      pythonWorkerRef.current = null;
      pythonInitPromiseRef.current = null;
      pythonWorkerPendingRef.current.forEach((pending) => {
        if (pending.timeoutId) clearTimeout(pending.timeoutId);
        pending.reject(new Error("Dock Studio Python Worker was closed."));
      });
      pythonWorkerPendingRef.current.clear();
    };
  }, []);

  const runPython = async () => {
    const tabId = activeTabIdRef.current;
    interruptRequestedRef.current = false;
    setIsRunning(true);
    setEngineError("");

    const tab = tabs.find((item) => item.id === tabId);
    const datasetId = tab?.datasetId ?? selectedId;
    const rows = (datasetId ? datasetRegistry.getRows(datasetId) : []) ?? [];
    const activePythonDataset = datasetId
      ? datasets.find((item) => item.id === datasetId) ?? null
      : null;
    const activePythonDatasetName = activePythonDataset
      ? datasetDisplayNames.get(activePythonDataset.id) ?? activePythonDataset.name
      : "";
    const activePythonTable = activePythonDataset
      ? getDatasetTableName(activePythonDataset, datasets)
      : "";
    const activePythonColumns = rows.length > 0 && rows[0]
      ? Object.keys(rows[0])
      : [];

    const pythonDatasetCatalog = datasets.map((dataset) => ({
      id: dataset.id,
      name: datasetDisplayNames.get(dataset.id) ?? dataset.name,
      table: getDatasetTableName(dataset, datasets),
      columns: dataset.columns.map((column) =>
        typeof column === "string" ? column : column.name
      ),
      row_count: (datasetRegistry.getRows(dataset.id) ?? []).length,
    }));

    const previousPythonDataset = pythonSelectedDatasetCacheRef.current;
    const selectedPythonDatasetChanged =
      !previousPythonDataset ||
      previousPythonDataset.datasetId !== (datasetId ?? null) ||
      previousPythonDataset.rows !== rows ||
      previousPythonDataset.previewVersion !== previewVersion;
    const selectedPythonDatasetRevision = selectedPythonDatasetChanged
      ? (previousPythonDataset?.revision ?? 0) + 1
      : previousPythonDataset?.revision ?? 0;
    const datasetUpdates: Array<{ table: string; rows: unknown[] }> = [];
    const datasetCacheUpdates: Array<{ id: string; table: string; rows: unknown[] }> = [];
    const activeDatasetIds = new Set(datasets.map((dataset) => dataset.id));
    for (const dataset of datasets) {
      const table = getDatasetTableName(dataset, datasets);
      const datasetRows = (datasetRegistry.getRows(dataset.id) ?? []) as unknown[];
      const cached = pythonDatasetCacheRef.current.get(dataset.id);
      if (
        !cached ||
        cached.table !== table ||
        cached.rows !== datasetRows ||
        (dataset.id === datasetId && selectedPythonDatasetChanged)
      ) {
        datasetUpdates.push({ table, rows: datasetRows });
        datasetCacheUpdates.push({ id: dataset.id, table, rows: datasetRows });
      }
    }
    for (const cachedId of Array.from(pythonDatasetCacheRef.current.keys())) {
      if (!activeDatasetIds.has(cachedId)) pythonDatasetCacheRef.current.delete(cachedId);
    }

    const start = performance.now();
    let capturedOutput = "";

    const runCode = async (code: string): Promise<string> => {
      const response = await requestPythonWorker("run", { code });
      capturedOutput += response.stdout ?? "";
      if (response.stderr) capturedOutput += response.stderr;
      if (response.success !== true) {
        throw new Error(response.error || "Python execution failed.");
      }
      return response.result ?? "";
    };

    try {
      const currentPythonMode = pythonModeByTab[tabId] ?? "EDA";

      // Synchronize only changed dataset payloads. The worker keeps the full
      // dataset cache and the Python globals alive between notebook runs.
      const datasetSyncCode = `
import json

_dock_dataset_catalog = {
    str(item["table"]): item
    for item in json.loads(${JSON.stringify(JSON.stringify(pythonDatasetCatalog))})
    if item.get("table")
}
_dock_dataset_rows_cache = globals().get("_dock_dataset_rows_cache", {})
for _dock_table in list(_dock_dataset_rows_cache):
    if _dock_table not in _dock_dataset_catalog:
        del _dock_dataset_rows_cache[_dock_table]
for _dock_update in json.loads(${JSON.stringify(JSON.stringify(datasetUpdates))}):
    _dock_dataset_rows_cache[str(_dock_update["table"])] = _dock_update["rows"]

dataset_metadata = json.loads(${JSON.stringify(JSON.stringify({
  id: datasetId ?? "",
  name: activePythonDatasetName,
  table: activePythonTable,
  columns: activePythonColumns,
  row_count: rows.length,
  revision: selectedPythonDatasetRevision,
}))})
dataset_id = dataset_metadata["id"]
dataset_name = dataset_metadata["name"]
dataset_table = dataset_metadata["table"]
dataset_columns = dataset_metadata["columns"]
dataset_count = dataset_metadata["row_count"]

_dock_selected_data = _dock_dataset_rows_cache.get(dataset_table, [])
_dock_selected_dataset_revision = dataset_metadata["revision"]
data = _dock_selected_data
rows = data
dataset = data

def _dock_fetch_dataset(table_name):
    name = str(table_name)
    if name not in _dock_dataset_catalog:
        raise KeyError(
            f"Dataset {name!r} is not registered. "
            f"Available datasets: {list(_dock_dataset_catalog.keys())}"
        )
    if name not in _dock_dataset_rows_cache:
        raise RuntimeError(
            f"Dataset {name!r} has not been synchronized with the Python Worker."
        )
    return _dock_dataset_rows_cache[name]

class _DockLazyDatasetMap(dict):
    """Dictionary-compatible dataset registry backed by the Worker cache."""
    def __getitem__(self, key):
        name = str(key)
        if dict.__contains__(self, name):
            return dict.__getitem__(self, name)
        records = _dock_fetch_dataset(name)
        dict.__setitem__(self, name, records)
        return records

    def __contains__(self, key):
        return str(key) in _dock_dataset_catalog

    def __iter__(self):
        return iter(_dock_dataset_catalog)

    def __len__(self):
        return len(_dock_dataset_catalog)

    def keys(self):
        return _dock_dataset_catalog.keys()

    def items(self):
        return ((name, self[name]) for name in _dock_dataset_catalog)

    def values(self):
        return (self[name] for name in _dock_dataset_catalog)

    def get(self, key, default=None):
        if key not in self:
            return default
        return self[key]

datasets = _DockLazyDatasetMap()
if dataset_table and dataset_table in _dock_dataset_catalog:
    dict.__setitem__(datasets, dataset_table, data)

available_datasets = list(_dock_dataset_catalog.keys())

class _DockLazyDataFrameMap(dict):
    """Dictionary-compatible pandas registry with lazy DataFrame creation."""
    def __getitem__(self, key):
        name = str(key)
        if dict.__contains__(self, name):
            return dict.__getitem__(self, name)
        if name not in _dock_dataset_catalog:
            raise KeyError(name)
        import pandas as pd
        frame = pd.DataFrame(datasets[name])
        dict.__setitem__(self, name, frame)
        return frame

    def __contains__(self, key):
        return str(key) in _dock_dataset_catalog

    def __iter__(self):
        return iter(_dock_dataset_catalog)

    def __len__(self):
        return len(_dock_dataset_catalog)

    def keys(self):
        return _dock_dataset_catalog.keys()

    def items(self):
        return ((name, self[name]) for name in _dock_dataset_catalog)

    def values(self):
        return (self[name] for name in _dock_dataset_catalog)

    def get(self, key, default=None):
        if key not in self:
            return default
        return self[key]

dataframes = _DockLazyDataFrameMap()
`;
      await runCode(datasetSyncCode);
      pythonSelectedDatasetCacheRef.current = {
        datasetId: datasetId ?? null,
        rows,
        previewVersion,
        revision: selectedPythonDatasetRevision,
      };
      for (const update of datasetCacheUpdates) {
        pythonDatasetCacheRef.current.set(update.id, {
          table: update.table,
          rows: update.rows,
        });
      }

      if (currentPythonMode === "EDA" && !visualizationPackagesLoadedRef.current) {
        capturedOutput += "Loading Matplotlib for EDA visualizations...\n";
        await loadDockPythonPackages(["matplotlib"]);
        visualizationPackagesLoadedRef.current = true;
      }
      if (currentPythonMode === "DV" && !visualizationPackagesLoadedRef.current) {
        capturedOutput += "Loading Matplotlib for Data Visualization...\n";
        await loadDockPythonPackages(["matplotlib"]);
        visualizationPackagesLoadedRef.current = true;
      }
      if (currentPythonMode === "ML" && !mlPackagesLoadedRef.current) {
        capturedOutput += "Loading scikit-learn, NumPy and pandas for Machine Learning...\n";
        await loadDockPythonPackages(["numpy", "pandas", "scikit-learn"]);
        mlPackagesLoadedRef.current = true;
        edaPackagesLoadedRef.current = true;
      }
      if (currentPythonMode === "EDA" && !edaPackagesLoadedRef.current) {
        capturedOutput += "Loading pandas and NumPy for EDA...\n";
        await loadDockPythonPackages(["numpy", "pandas"]);
        edaPackagesLoadedRef.current = true;
      }

      // Expose the selected dataset as a pandas DataFrame in every Python mode.
      // Keep `rows` as the original list-of-dictionaries for row-oriented workflows.
      await loadDockPythonPackages(["pandas"]);
      await runCode(`
import pandas as pd
data = pd.DataFrame(_dock_selected_data, columns=dataset_columns or None)
rows = _dock_selected_data
dataset = data
`);

      if (currentPythonMode === "EDA") {
        await runCode(`
import numpy as np
import pandas as pd
import matplotlib
matplotlib.use("Agg", force=True)
import matplotlib.pyplot as plt
plt.ioff()
plt.close("all")

df = pd.DataFrame(data, columns=dataset_columns or None)

class _DockLazyDataFrameMap(dict):
    """Dictionary-compatible pandas registry with on-demand DataFrame creation."""

    def __getitem__(self, key):
        name = str(key)
        if dict.__contains__(self, name):
            return dict.__getitem__(self, name)
        if name not in _dock_dataset_catalog:
            raise KeyError(name)
        frame = pd.DataFrame(datasets[name])
        dict.__setitem__(self, name, frame)
        return frame

    def __contains__(self, key):
        return str(key) in _dock_dataset_catalog

    def __iter__(self):
        return iter(_dock_dataset_catalog)

    def __len__(self):
        return len(_dock_dataset_catalog)

    def keys(self):
        return _dock_dataset_catalog.keys()

    def items(self):
        return ((name, self[name]) for name in _dock_dataset_catalog)

    def values(self):
        return (self[name] for name in _dock_dataset_catalog)

    def get(self, key, default=None):
        if key not in self:
            return default
        return self[key]

dataframes = _DockLazyDataFrameMap()
`);
      }

      if (currentPythonMode === "ML") {
        await runCode(`
import numpy as np
import pandas as pd
import sklearn

from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.model_selection import train_test_split

df = pd.DataFrame(data, columns=dataset_columns or None)

class _DockLazyDataFrameMap(dict):
    """Dictionary-compatible pandas registry with on-demand DataFrame creation."""

    def __getitem__(self, key):
        name = str(key)
        if dict.__contains__(self, name):
            return dict.__getitem__(self, name)
        if name not in _dock_dataset_catalog:
            raise KeyError(name)
        frame = pd.DataFrame(datasets[name])
        dict.__setitem__(self, name, frame)
        return frame

    def __contains__(self, key):
        return str(key) in _dock_dataset_catalog

    def __iter__(self):
        return iter(_dock_dataset_catalog)

    def __len__(self):
        return len(_dock_dataset_catalog)

    def keys(self):
        return _dock_dataset_catalog.keys()

    def items(self):
        return ((name, self[name]) for name in _dock_dataset_catalog)

    def values(self):
        return (self[name] for name in _dock_dataset_catalog)

    def get(self, key, default=None):
        if key not in self:
            return default
        return self[key]

dataframes = _DockLazyDataFrameMap()

def dock_ml_prepare(
    target,
    task="classification",
    test_size=0.2,
    random_state=42,
    exclude_columns=None
):
    """
    Prepare the selected dataset for classification or regression.

    Optionally exclude columns that should not be used as predictors.
    The target column cannot be excluded.
    """

    if task not in ("classification", "regression"):
        raise ValueError(
            "task must be 'classification' or 'regression'."
        )

    if target not in df.columns:
        raise ValueError(
            f"Target '{target}' not found. "
            f"Available columns: {list(df.columns)}"
        )

    if not 0 < test_size < 1:
        raise ValueError("test_size must be between 0 and 1.")

    if exclude_columns is None:
        exclude_columns = []
    elif isinstance(exclude_columns, str):
        exclude_columns = [exclude_columns]
    else:
        exclude_columns = list(exclude_columns)

    unknown_columns = [
        column for column in exclude_columns
        if column not in df.columns
    ]

    if unknown_columns:
        raise ValueError(
            f"Excluded columns not found: {unknown_columns}"
        )

    if target in exclude_columns:
        raise ValueError(
            "The target column cannot also be excluded."
        )

    model_data = df.dropna(subset=[target]).copy()

    if model_data.empty:
        raise ValueError("No rows remain after removing missing targets.")

    excluded_columns = list(dict.fromkeys(exclude_columns))

    X = model_data.drop(
        columns=[target] + excluded_columns
    )
    y = model_data[target]

    # Remove features that contain no usable values.
    all_missing = [
        column for column in X.columns
        if X[column].isna().all()
    ]

    if all_missing:
        X = X.drop(columns=all_missing)

    if X.shape[1] == 0:
        raise ValueError("No usable feature columns remain.")

    numeric_features = X.select_dtypes(
        include=["number"]
    ).columns.tolist()

    categorical_features = X.select_dtypes(
        exclude=["number"]
    ).columns.tolist()

    transformers = []

    if numeric_features:
        numeric_pipeline = Pipeline([
            ("imputer", SimpleImputer(strategy="median")),
            ("scaler", StandardScaler())
        ])

        transformers.append((
            "numeric",
            numeric_pipeline,
            numeric_features
        ))

    if categorical_features:
        categorical_pipeline = Pipeline([
            ("imputer", SimpleImputer(strategy="most_frequent")),
            ("encoder", OneHotEncoder(handle_unknown="ignore"))
        ])

        transformers.append((
            "categorical",
            categorical_pipeline,
            categorical_features
        ))

    preprocessor = ColumnTransformer(
        transformers=transformers,
        remainder="drop"
    )

    stratify_values = None

    if task == "classification":
        class_counts = y.value_counts()

        if len(class_counts) > 1 and class_counts.min() >= 2:
            stratify_values = y

    try:
        X_train, X_test, y_train, y_test = train_test_split(
            X,
            y,
            test_size=test_size,
            random_state=random_state,
            stratify=stratify_values
        )
    except ValueError:
        # Fall back to an unstratified split when the dataset is too small.
        X_train, X_test, y_train, y_test = train_test_split(
            X,
            y,
            test_size=test_size,
            random_state=random_state
        )

    prepared = {
        "X_train": X_train,
        "X_test": X_test,
        "y_train": y_train,
        "y_test": y_test,
        "preprocessor": preprocessor,
        "feature_columns": X.columns.tolist(),
        "numeric_features": numeric_features,
        "categorical_features": categorical_features,
        "dropped_all_missing": all_missing,
        "excluded_columns": excluded_columns,
        "target": target,
        "task": task
    }

    print("Machine Learning Dataset Preparation")
    print("-------------------------------------")
    print("Target:", target)
    print("Task:", task)
    print("Usable rows:", len(model_data))
    print("Training rows:", len(X_train))
    print("Testing rows:", len(X_test))
    print("Numeric features:", numeric_features)
    print("Categorical features:", categorical_features)

    if excluded_columns:
        print("Excluded features:", excluded_columns)

    if all_missing:
        print("Removed entirely missing features:", all_missing)

    return prepared


def dock_ml_evaluate(comparison, prepared, model_name):
    """
    Evaluate a trained model using the held-out test dataset.

    Classification returns:
    - Accuracy, precision, recall and F1
    - Confusion matrix
    - Classification report
    - ROC-AUC when supported

    Regression returns:
    - MAE, RMSE and R2

    Also returns actual values and predictions.
    """

    from sklearn.metrics import (
        accuracy_score,
        precision_score,
        recall_score,
        f1_score,
        confusion_matrix,
        classification_report,
        roc_auc_score,
        mean_absolute_error,
        mean_squared_error,
        r2_score
    )

    if not isinstance(comparison, dict):
        raise TypeError("comparison must come from dock_ml_compare().")

    trained_models = comparison.get("models", {})

    if model_name not in trained_models:
        raise ValueError(
            f"Model '{model_name}' was not found. "
            f"Available models: {list(trained_models.keys())}"
        )

    if not isinstance(prepared, dict):
        raise TypeError("prepared must come from dock_ml_prepare().")

    if "X_test" not in prepared or "y_test" not in prepared:
        raise ValueError("Prepared data must contain X_test and y_test.")

    model = trained_models[model_name]
    X_test = prepared["X_test"]
    y_test = prepared["y_test"]

    predictions = model.predict(X_test)
    task = prepared.get("task", comparison.get("task", "classification"))

    metrics = {}
    confusion = None
    report = None
    roc_auc = None

    if task == "classification":
        metrics = {
            "accuracy": accuracy_score(y_test, predictions),
            "precision": precision_score(
                y_test,
                predictions,
                average="weighted",
                zero_division=0
            ),
            "recall": recall_score(
                y_test,
                predictions,
                average="weighted",
                zero_division=0
            ),
            "f1": f1_score(
                y_test,
                predictions,
                average="weighted",
                zero_division=0
            )
        }

        classes = model.named_steps["model"].classes_

        confusion = pd.DataFrame(
            confusion_matrix(
                y_test,
                predictions,
                labels=classes
            ),
            index=[f"Actual: {label}" for label in classes],
            columns=[f"Predicted: {label}" for label in classes]
        )

        report = pd.DataFrame(
            classification_report(
                y_test,
                predictions,
                output_dict=True,
                zero_division=0
            )
        ).transpose()

        if hasattr(model, "predict_proba"):
            try:
                probabilities = model.predict_proba(X_test)

                if len(classes) == 2:
                    roc_auc = roc_auc_score(
                        y_test,
                        probabilities[:, 1],
                        labels=classes
                    )
                elif len(classes) > 2:
                    roc_auc = roc_auc_score(
                        y_test,
                        probabilities,
                        labels=classes,
                        multi_class="ovr",
                        average="weighted"
                    )

            except Exception as error:
                print("ROC-AUC could not be calculated:", str(error))

        if roc_auc is not None:
            metrics["roc_auc"] = roc_auc

    elif task == "regression":
        mse = mean_squared_error(y_test, predictions)

        metrics = {
            "mae": mean_absolute_error(y_test, predictions),
            "rmse": float(np.sqrt(mse)),
            "r2": r2_score(y_test, predictions)
        }

    else:
        raise ValueError(f"Unsupported ML task: {task}")

    evaluation = {
        "model": model_name,
        "task": task,
        "metrics": metrics,
        "actual": y_test.reset_index(drop=True),
        "predictions": pd.Series(predictions, name="prediction"),
        "confusion_matrix": confusion,
        "classification_report": report
    }

    print("MODEL EVALUATION")
    print("----------------")
    print("Model:", model_name)
    print("Task:", task)

    for metric_name, metric_value in metrics.items():
        print(f"{metric_name.upper()}: {metric_value:.4f}")

    if confusion is not None:
        print("\\nCONFUSION MATRIX")
        print(confusion.to_string())

    if report is not None:
        print("\\nCLASSIFICATION REPORT")
        print(report.to_string())

    return evaluation
def dock_ml_feature_importance(comparison, model_name, top_n=20):
    """
    Extract feature importance from a fitted model.

    Supports tree-based models and linear models.
    Returns a DataFrame sorted by absolute importance.
    """

    import numpy as np
    import pandas as pd

    trained_models = comparison.get("models", {})

    if model_name not in trained_models:
        available = list(trained_models.keys())
        raise ValueError(
            f"Model {model_name!r} was not found. Available models: {available}"
        )

    pipeline = trained_models[model_name]
    estimator = pipeline.named_steps["model"]
    preprocessor = pipeline.named_steps["preprocessor"]

    if hasattr(preprocessor, "get_feature_names_out"):
        try:
            feature_names = preprocessor.get_feature_names_out()
        except Exception:
            feature_names = None
    else:
        feature_names = None

    if hasattr(estimator, "feature_importances_"):
        importance_values = np.asarray(estimator.feature_importances_)
        importance_type = "Feature importance"

    elif hasattr(estimator, "coef_"):
        coefficients = np.asarray(estimator.coef_)

        if coefficients.ndim > 1:
            importance_values = np.mean(np.abs(coefficients), axis=0)
        else:
            importance_values = np.abs(coefficients)

        importance_type = "Absolute coefficient"

    else:
        raise ValueError(
            f"{model_name} does not expose feature importance or coefficients."
        )

    if feature_names is None or len(feature_names) != len(importance_values):
        feature_names = [
            f"feature_{index}"
            for index in range(len(importance_values))
        ]

    importance_df = pd.DataFrame({
        "feature": feature_names,
        "importance": importance_values,
        "importance_type": importance_type
    })

    importance_df["absolute_importance"] = importance_df["importance"].abs()

    importance_df = importance_df.sort_values(
        "absolute_importance",
        ascending=False
    ).head(max(1, int(top_n))).reset_index(drop=True)

    print(f"FEATURE IMPORTANCE: {model_name}")
    print("--------------------------------")

    print(
        importance_df[
            ["feature", "importance", "importance_type"]
        ].to_string(index=False)
    )

    return importance_df


def dock_ml_predict(comparison, model_name, records):
    """
    Predict outcomes for new records using a fitted model
    returned by dock_ml_compare().

    Accepted inputs:
    - A pandas DataFrame
    - A single dictionary
    - A list of dictionaries

    Returns a DataFrame containing the original input fields,
    predictions, and probabilities when supported.
    """

    if not isinstance(comparison, dict):
        raise TypeError("comparison must be the result of dock_ml_compare().")

    fitted_models = comparison.get("models", {})

    if model_name not in fitted_models:
        available = list(fitted_models.keys())
        raise ValueError(
            f"Model '{model_name}' was not found. Available models: {available}"
        )

    if isinstance(records, pd.DataFrame):
        input_frame = records.copy()

    elif isinstance(records, dict):
        input_frame = pd.DataFrame([records])

    elif isinstance(records, list):
        if not records:
            raise ValueError("records cannot be an empty list.")

        if not all(isinstance(record, dict) for record in records):
            raise TypeError("Every item in records must be a dictionary.")

        input_frame = pd.DataFrame(records)

    else:
        raise TypeError(
            "records must be a DataFrame, dictionary, or list of dictionaries."
        )

    if input_frame.empty:
        raise ValueError("No records were supplied for prediction.")

    if input_frame.columns.duplicated().any():
        raise ValueError("Input records contain duplicate column names.")

    model = fitted_models[model_name]

    predictions = model.predict(input_frame)

    result = input_frame.copy()
    result["prediction"] = predictions

    task = comparison.get("task", "classification")

    if task == "classification" and hasattr(model, "predict_proba"):
        probabilities = model.predict_proba(input_frame)
        classes = model.named_steps["model"].classes_

        for index, class_name in enumerate(classes):
            result[f"probability_{class_name}"] = probabilities[:, index]

        result["confidence"] = probabilities.max(axis=1)

    print("MACHINE LEARNING PREDICTIONS")
    print("----------------------------")
    print(f"Model: {model_name}")
    print(f"Task: {task}")
    print(f"Records predicted: {len(result)}")

    if task == "classification" and "confidence" in result.columns:
        print("Class probabilities and confidence are included.")

    print(result.to_string(index=False))

    return result

def dock_ml_compare(prepared, models=None):
    """
    Train and compare multiple models using prepared ML data.

    Returns:
        results: sorted pandas DataFrame of evaluation metrics
        trained_models: fitted pipelines keyed by model name
        errors: model-specific training errors
    """

    from sklearn.base import clone
    from sklearn.pipeline import Pipeline
    from sklearn.linear_model import LogisticRegression, LinearRegression
    from sklearn.tree import DecisionTreeClassifier, DecisionTreeRegressor
    from sklearn.ensemble import RandomForestClassifier, RandomForestRegressor
    from sklearn.metrics import (
        accuracy_score,
        precision_score,
        recall_score,
        f1_score,
        mean_absolute_error,
        mean_squared_error,
        r2_score
    )

    task = prepared["task"]

    if models is None:
        if task == "classification":
            models = {
                "Logistic Regression": LogisticRegression(max_iter=1000),
                "Decision Tree": DecisionTreeClassifier(random_state=42),
                "Random Forest": RandomForestClassifier(
                    n_estimators=100,
                    random_state=42
                )
            }
        else:
            models = {
                "Linear Regression": LinearRegression(),
                "Decision Tree": DecisionTreeRegressor(random_state=42),
                "Random Forest": RandomForestRegressor(
                    n_estimators=100,
                    random_state=42
                )
            }

    if not models:
        raise ValueError("At least one model must be provided.")

    results = []
    trained_models = {}
    errors = {}

    for model_name, estimator in models.items():
        try:
            pipeline = Pipeline([
                ("preprocessor", clone(prepared["preprocessor"])),
                ("model", estimator)
            ])

            pipeline.fit(
                prepared["X_train"],
                prepared["y_train"]
            )

            predictions = pipeline.predict(prepared["X_test"])

            row = {"model": model_name, "status": "Success"}

            if task == "classification":
                row.update({
                    "accuracy": accuracy_score(
                        prepared["y_test"], predictions
                    ),
                    "precision": precision_score(
                        prepared["y_test"],
                        predictions,
                        average="weighted",
                        zero_division=0
                    ),
                    "recall": recall_score(
                        prepared["y_test"],
                        predictions,
                        average="weighted",
                        zero_division=0
                    ),
                    "f1": f1_score(
                        prepared["y_test"],
                        predictions,
                        average="weighted",
                        zero_division=0
                    )
                })
            else:
                mse = mean_squared_error(
                    prepared["y_test"], predictions
                )

                row.update({
                    "mae": mean_absolute_error(
                        prepared["y_test"], predictions
                    ),
                    "rmse": float(np.sqrt(mse)),
                    "r2": r2_score(
                        prepared["y_test"], predictions
                    )
                })

            results.append(row)
            trained_models[model_name] = pipeline

        except Exception as error:
            errors[model_name] = str(error)
            results.append({
                "model": model_name,
                "status": "Failed",
                "error": str(error)
            })

    results_df = pd.DataFrame(results)

    if task == "classification":
        if "f1" in results_df.columns:
            results_df = results_df.sort_values(
                "f1", ascending=False, na_position="last"
            )
    else:
        if "r2" in results_df.columns:
            results_df = results_df.sort_values(
                "r2", ascending=False, na_position="last"
            )

    print("MODEL COMPARISON")
    print("----------------")
    print(results_df.to_string(index=False))

    if errors:
        print("Models with errors:")
        for name, message in errors.items():
            print(f"{name}: {message}")

    comparison_result = {
        "results": results_df,
        "models": trained_models,
        "errors": errors,
        "task": task
    }
    globals()["_dock_ml_last_comparison"] = comparison_result
    return comparison_result

`);
      }


      if (currentPythonMode === "DV") {
        await runCode(`
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
plt.ioff()
`);
      }
      // Record the figures that already exist before this execution. This
      // lets the result panel display only charts created by the current run,
      // rather than replaying old figures from the persistent Python session.
      if (currentPythonMode === "EDA" || currentPythonMode === "DV") {
        await runCode(`
import matplotlib.pyplot as plt
_dock_figures_before_execution = set(plt.get_fignums())
`);
      }

      // Reset this execution's ML comparison so a previous notebook run
      // cannot leave stale leaderboard data behind.
      await runCode("_dock_ml_last_comparison = None");
      await runCode(pythonText[tabId] ?? DEFAULT_PYTHON);

      let mlLeaderboard: WorkspaceResult["mlLeaderboard"];
      if (currentPythonMode === "ML") {
        // Build the payload in a Python assignment first, then retrieve its
        // JSON string as the worker execution result.
        await runCode(`
import json

_comparison = globals().get("_dock_ml_last_comparison")
if isinstance(_comparison, dict):
    _results = _comparison.get("results")
    _rows = json.loads(_results.to_json(orient="records")) if _results is not None else []
    _errors = _comparison.get("errors", {})
    _payload = {
        "task": _comparison.get("task", "classification"),
        "rows": _rows,
        "errors": {str(key): str(value) for key, value in _errors.items()}
    }
    globals()["_dock_ml_leaderboard_json"] = json.dumps(_payload)
else:
    globals()["_dock_ml_leaderboard_json"] = ""
`);
        const leaderboardJson = await runCode("_dock_ml_leaderboard_json");
        if (leaderboardJson.trim()) {
          const parsed = JSON.parse(leaderboardJson) as NonNullable<WorkspaceResult["mlLeaderboard"]>;
          if (
            (parsed.task === "classification" || parsed.task === "regression") &&
            Array.isArray(parsed.rows)
          ) {
            mlLeaderboard = parsed;
          }
        }
      }
      
      let chartImage = "";
      let chartImages: string[] = [];

      if (currentPythonMode === "EDA" || currentPythonMode === "DV") {
        await runCode(`
import io
import base64
import json
import matplotlib.pyplot as plt

_figures_before = globals().get("_dock_figures_before_execution", set())
_figure_numbers = [
    number for number in plt.get_fignums()
    if number not in _figures_before
]
_dock_chart_images = []

for _figure_number in _figure_numbers:
    _figure = plt.figure(_figure_number)
    _chart_buffer = io.BytesIO()
    _figure.savefig(
        _chart_buffer,
        format="png",
        dpi=140,
        bbox_inches="tight"
    )
    _chart_buffer.seek(0)
    _dock_chart_images.append(
        base64.b64encode(_chart_buffer.read()).decode("ascii")
    )

_dock_chart_images_json = json.dumps(_dock_chart_images)

# Close only figures created by this execution. The Python session remains
# persistent, while old charts are not accidentally repeated on the next Run.
for _figure_number in _figure_numbers:
    plt.close(_figure_number)
`);

        const chartImagesJson = await runCode("_dock_chart_images_json");
        try {
          const parsedChartImages: unknown = JSON.parse(chartImagesJson);
          if (Array.isArray(parsedChartImages)) {
            chartImages = parsedChartImages.filter(
              (image): image is string => typeof image === "string" && image.length > 0
            );
          }
        } catch {
          chartImages = [];
        }
        chartImage = chartImages[chartImages.length - 1] ?? "";
      }
if (interruptRequestedRef.current) {
        const message = "Interrupt requested. The current Python operation has finished and its output was discarded.";
        saveWorkspaceResult(tabId, { ...(workspaceResults[tabId] ?? EMPTY_WORKSPACE_RESULT), engineError: message, elapsedMs: Math.round(performance.now() - start) });
        if (activeTabIdRef.current === tabId) setEngineError(message);
        return;
      }

      const nextResult: WorkspaceResult = {

        resultRows: [],

        resultColumns: [],

        resultMode: mlLeaderboard ? "ml" : "output",

        resultView: "table",

        chartImage,
        chartImages,
        mlLeaderboard,
        output:

          capturedOutput.trim() ||

          "Python completed successfully. Use print() to display output.",

        engineError: "",

        elapsedMs: Math.round(performance.now() - start),

      };

      saveWorkspaceResult(tabId, nextResult);

      if (activeTabIdRef.current === tabId) {

        setResultRows([]);

        setResultColumns([]);

        setResultTotalRows(0);

        setResultMode(nextResult.resultMode);

        setResultView(nextResult.resultView);

        setOutput(nextResult.output);

        setEngineError("");

        setElapsedMs(nextResult.elapsedMs);

      }

    } catch (error) {

      const message = errorMessage(error);

      const nextResult: WorkspaceResult = {

        ...(workspaceResults[tabId] ?? EMPTY_WORKSPACE_RESULT),

        resultMode: "output",

        mlLeaderboard: undefined,

        engineError: message,

        elapsedMs: Math.round(performance.now() - start),

      };

      saveWorkspaceResult(tabId, nextResult);

      if (activeTabIdRef.current === tabId) {

        setEngineError(message);

        setElapsedMs(nextResult.elapsedMs);

      }

    } finally {

      setIsRunning(false);

    }

  };

  const saveWorkspace = () => {
    try {
      const payload = {
        version: 1,
        savedAt: new Date().toISOString(),
        tabs,
        sqlText,
        pythonText,
        activeTabId: activeTabIdRef.current,
      };
      window.localStorage.setItem("dock-studio-workspace-v1", JSON.stringify(payload));
      savedEditorTextRef.current = { sqlText: { ...sqlText }, pythonText: { ...pythonText } };
      setSaveMessage("Saved");
      window.setTimeout(() => setSaveMessage(""), 2200);
    } catch {
      setSaveMessage("Save failed");
      window.setTimeout(() => setSaveMessage(""), 3000);
    }
  };

  const exportCurrentEditor = () => {
    if (!activeTab || (activeTab.kind !== "sql" && activeTab.kind !== "python")) return;
    const isPython = activeTab.kind === "python";
    const content = isPython ? (pythonText[activeTab.id] ?? DEFAULT_PYTHON) : (sqlText[activeTab.id] ?? DEFAULT_SQL);
    const extension = isPython ? "py" : "sql";
    const safeTitle = activeTab.title.replace(/[^a-z0-9-_]+/gi, "-").replace(/^-|-$/g, "") || (isPython ? "python-notebook" : "sql-query");
    downloadResultFile(content, `${safeTitle}.${extension}`, isPython ? "text/x-python" : "application/sql");
    setShowExportMenu(false);
  };

  const exportPythonModeScript = (mode: PythonWorkspaceMode) => {
    if (!activeTab || activeTab.kind !== "python") return;
    const content = pythonText[activeTab.id] ?? DEFAULT_PYTHON;
    const safeTitle = activeTab.title.replace(/[^a-z0-9-_]+/gi, "-").replace(/^-|-$/g, "") || "python-workspace";
    downloadResultFile(content, `${safeTitle}-${mode.toLowerCase()}.py`, "text/x-python");
    setOpenPythonModeExport(null);
  };

  const copyPythonModeScript = async () => {
    if (!activeTab || activeTab.kind !== "python") return;
    const content = pythonText[activeTab.id] ?? DEFAULT_PYTHON;
    await copyResultText(content);
    setOpenPythonModeExport(null);
  };

  const getPythonModeDatasetText = (format: "csv" | "json") => {
    if (!tabDataset) return "";
    const datasetRows = datasetRegistry.getRows(tabDataset.id) ?? [];
    if (!datasetRows.length) return "";
    const datasetColumns = tabDataset.columns.map((column) => typeof column === "string" ? column : column.name);
    if (format === "json") return JSON.stringify(datasetRows, null, 2);
    return [
      datasetColumns.map(escapeCsvValue).join(","),
      ...datasetRows.map((row) => datasetColumns.map((column) => escapeCsvValue(row[column])).join(",")),
    ].join("\r\n");
  };

  const copyPythonModeDataset = async (format: "csv" | "json") => {
    const content = getPythonModeDatasetText(format);
    if (!content) return;
    await copyResultText(content);
    setOpenPythonModeExport(null);
  };

  const copyPythonModeOutput = async () => {
    if (!activeTab || activeTab.kind !== "python") return;
    const content = workspaceResults[activeTab.id]?.output;
    if (!content) return;
    await copyResultText(content);
    setOpenPythonModeExport(null);
  };

  const getPythonModeLeaderboardText = (format: "csv" | "json") => {
    if (!activeTab || activeTab.kind !== "python") return "";
    const leaderboard = workspaceResults[activeTab.id]?.mlLeaderboard;
    if (!leaderboard) return "";
    if (format === "json") return JSON.stringify(leaderboard, null, 2);
    const headers = Array.from(new Set(leaderboard.rows.flatMap((row) => Object.keys(row))));
    return [
      headers.map(escapeCsvValue).join(","),
      ...leaderboard.rows.map((row) => headers.map((key) => escapeCsvValue(row[key])).join(",")),
    ].join("\r\n");
  };

  const copyPythonModeLeaderboard = async (format: "csv" | "json") => {
    const content = getPythonModeLeaderboardText(format);
    if (!content) return;
    await copyResultText(content);
    setOpenPythonModeExport(null);
  };

  const copyPythonModeChart = async () => {
    if (!activeTab || activeTab.kind !== "python") return;
    const chartImage = workspaceResults[activeTab.id]?.chartImage;
    if (!chartImage || !("ClipboardItem" in window) || !navigator.clipboard?.write) return;
    const binary = window.atob(chartImage);
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
    const blob = new Blob([bytes], { type: "image/png" });
    try {
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      setOpenPythonModeExport(null);
    } catch {
      setEngineError("Could not copy the chart image. Your browser may not support image clipboard access.");
    }
  };

  const exportPythonModeDataset = (format: "csv" | "json" | "xlsx") => {
    if (!tabDataset) return;
    const datasetRows = datasetRegistry.getRows(tabDataset.id) ?? [];
    if (!datasetRows.length) return;
    const safeName = (datasetDisplayNames.get(tabDataset.id) ?? tabDataset.name)
      .replace(/[^a-z0-9-_]+/gi, "-").replace(/^-|-$/g, "") || "dataset";
    const datasetColumns = tabDataset.columns.map((column) => typeof column === "string" ? column : column.name);

    if (format === "csv") {
      const csv = [
        datasetColumns.map(escapeCsvValue).join(","),
        ...datasetRows.map((row) => datasetColumns.map((column) => escapeCsvValue(row[column])).join(",")),
      ].join("\r\n");
      downloadResultFile(csv, `${safeName}.csv`, "text/csv");
    } else if (format === "json") {
      downloadResultFile(JSON.stringify(datasetRows, null, 2), `${safeName}.json`, "application/json");
    } else {
      const worksheet = XLSX.utils.json_to_sheet(datasetRows, { header: datasetColumns });
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Dataset");
      XLSX.writeFile(workbook, `${safeName}.xlsx`);
    }
    setOpenPythonModeExport(null);
  };

  const exportPythonModeOutput = (mode: PythonWorkspaceMode) => {
    if (!activeTab || activeTab.kind !== "python") return;
    const result = workspaceResults[activeTab.id];
    if (!result?.output) return;
    const safeTitle = activeTab.title.replace(/[^a-z0-9-_]+/gi, "-").replace(/^-|-$/g, "") || "python-workspace";
    downloadResultFile(result.output, `${safeTitle}-${mode.toLowerCase()}-output.txt`, "text/plain");
    setOpenPythonModeExport(null);
  };

  const exportPythonModeLeaderboard = (format: "csv" | "json") => {
    if (!activeTab || activeTab.kind !== "python") return;
    const leaderboard = workspaceResults[activeTab.id]?.mlLeaderboard;
    if (!leaderboard) return;
    const safeTitle = activeTab.title.replace(/[^a-z0-9-_]+/gi, "-").replace(/^-|-$/g, "") || "python-workspace";
    if (format === "json") {
      downloadResultFile(JSON.stringify(leaderboard, null, 2), `${safeTitle}-model-leaderboard.json`, "application/json");
    } else {
      const headers = Array.from(new Set(leaderboard.rows.flatMap((row) => Object.keys(row))));
      const csv = [headers.map(escapeCsvValue).join(","), ...leaderboard.rows.map((row) => headers.map((key) => escapeCsvValue(row[key])).join(","))].join("\r\n");
      downloadResultFile(csv, `${safeTitle}-model-leaderboard.csv`, "text/csv");
    }
    setOpenPythonModeExport(null);
  };

  const exportPythonModeChart = (mode: PythonWorkspaceMode) => {
    if (!activeTab || activeTab.kind !== "python") return;
    const chartImage = workspaceResults[activeTab.id]?.chartImage;
    if (!chartImage) return;
    const binary = window.atob(chartImage);
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
    const safeTitle = activeTab.title.replace(/[^a-z0-9-_]+/gi, "-").replace(/^-|-$/g, "") || "python-workspace";
    downloadResultFile(new Blob([bytes], { type: "image/png" }), `${safeTitle}-${mode.toLowerCase()}-chart.png`, "image/png");
    setOpenPythonModeExport(null);
  };

  const switchEditorLanguage = (kind: "sql" | "python") => {
    const existing = tabs.find((tab) => tab.kind === kind);
    if (existing) activateWorkspace(existing.id);
    else if (kind === "sql") createQuery();
    else createNotebook();
  };

  const runAllEditors = async () => {
    if (isRunning || isFormatting) return;
    const originalTabId = activeTabIdRef.current;
    const editorTabs = tabs.filter((tab) => tab.kind === "sql" || tab.kind === "python");
    for (const tab of editorTabs) {
      activeTabIdRef.current = tab.id;
      setActiveTabId(tab.id);
      if (tab.kind === "sql") await runSql();
      else await runPython();
      if (interruptRequestedRef.current) break;
    }
    const originalStillExists = tabs.some((tab) => tab.id === originalTabId);
    const restoreId = originalStillExists ? originalTabId : editorTabs[0]?.id;
    if (restoreId) activateWorkspace(restoreId);
  };

  const interruptExecution = () => {
    if (!isRunning) return;
    interruptRequestedRef.current = true;
    setEngineError("Interrupt requested. The current engine call will finish before its result is discarded.");
  };

  const formatPythonEditor = async () => {
    const tabId = activeTabIdRef.current;
    const tab = tabs.find((item) => item.id === tabId);
    const view = editorViewRef.current;

    if (
      !tab ||
      tab.kind !== "python" ||
      !view ||
      isRunning ||
      isFormatting
    ) {
      return;
    }

    const source = view.state.doc.toString();
    if (!source.trim()) {
      setFormatStatus("Nothing to format");
      return;
    }

    // Preserve every selection by recording its line and column before Black
    // reformats the document. The positions are restored against the new lines.
    const originalDocument = view.state.doc;
    const savedSelections = view.state.selection.ranges.map((range) => {
      const anchorLine = originalDocument.lineAt(range.anchor);
      const headLine = originalDocument.lineAt(range.head);
      return {
        anchorLine: anchorLine.number,
        anchorColumn: range.anchor - anchorLine.from,
        headLine: headLine.number,
        headColumn: range.head - headLine.from,
      };
    });
    const mainIndex = view.state.selection.mainIndex;

    setIsFormatting(true);
    setFormatStatus("Preparing Python formatter…");

    try {
      // Black runs inside the existing persistent Dock Pyodide Worker. It is
      // installed lazily on first use, so normal editor startup stays light.
      const formatterCode = `
import importlib.util as _dock_importlib_util
import sys as _dock_sys

if _dock_importlib_util.find_spec("black") is None:
    import micropip as _dock_micropip
    await _dock_micropip.install("black")

import black as _dock_black

_dock_source_to_format = ${JSON.stringify(source)}
_dock_formatted_source = _dock_black.format_str(
    _dock_source_to_format,
    mode=_dock_black.Mode(),
)
_dock_sys.stdout.write("__DOCK_BLACK_FORMAT_START__" + chr(10))
_dock_sys.stdout.write(_dock_formatted_source)
_dock_sys.stdout.write("__DOCK_BLACK_FORMAT_END__")
`;
      const response = await requestPythonWorker("run", { code: formatterCode });
      if (response.success !== true) {
        throw new Error(response.error || "Black could not format this Python code.");
      }

      const stdout = response.stdout ?? "";
      const startMarker = "__DOCK_BLACK_FORMAT_START__\n";
      const endMarker = "__DOCK_BLACK_FORMAT_END__";
      const startIndex = stdout.indexOf(startMarker);
      const endIndex = stdout.indexOf(endMarker, startIndex + startMarker.length);
      if (startIndex < 0 || endIndex < 0) {
        throw new Error("The formatter returned an incomplete response. Your code was not changed.");
      }

      const formatted = stdout.slice(startIndex + startMarker.length, endIndex);
      if (
        activeTabIdRef.current !== tabId ||
        editorViewRef.current !== view ||
        view.state.doc.toString() !== source
      ) {
        setFormatStatus("Formatting finished; editor changed, so the result was not applied");
        return;
      }

      const newDocument = formatted;
      const formattedLines = newDocument.split("\n");
      const lineStarts: number[] = [];
      let nextLineStart = 0;
      for (const line of formattedLines) {
        lineStarts.push(nextLineStart);
        nextLineStart += line.length + 1;
      }
      const resolvePosition = (lineNumber: number, column: number) => {
        const safeLineIndex = Math.max(0, Math.min(lineNumber - 1, formattedLines.length - 1));
        return lineStarts[safeLineIndex] + Math.min(column, formattedLines[safeLineIndex].length);
      };
      const mappedSelections = savedSelections.map((selection) =>
        EditorSelection.range(
          resolvePosition(selection.anchorLine, selection.anchorColumn),
          resolvePosition(selection.headLine, selection.headColumn),
        ),
      );

      view.dispatch({
        changes: {
          from: 0,
          to: view.state.doc.length,
          insert: formatted,
        },
        selection: EditorSelection.create(mappedSelections, Math.min(mainIndex, mappedSelections.length - 1)),
      });
      setFormatStatus("Formatted with Black");
    } catch (error) {
      setFormatStatus(`Formatting failed: ${errorMessage(error)}`);
    } finally {
      setIsFormatting(false);
    }
  };

  const runActiveEditor = () => {

    if (isRunning || isFormatting) return;

    if (activeTab?.kind === "python") {

      void runPython();

    } else if (activeTab?.kind === "sql") {

      void runSql();

    }

  };

  return (

    <main className={styles.workspace}>

      <div className={`${styles.toolbar} ${styles.dockExecutionToolbar}`}>
        <div className={styles.toolbarExecutionLeft}>
          <div className={styles.toolbarBreadcrumb} aria-label="Current location">
            <span>Dock</span>
            <span className={styles.toolbarBreadcrumbSeparator}>/</span>
            <span>Explorer</span>
            {(() => {
              const breadcrumbDataset = activeTab?.datasetId
                ? datasets.find((dataset) => dataset.id === activeTab.datasetId) ?? null
                : selectedDataset;
              const breadcrumbName = breadcrumbDataset
                ? datasetDisplayNames.get(breadcrumbDataset.id) ?? breadcrumbDataset.name
                : null;
              return breadcrumbName ? (
                <>
                  <span className={styles.toolbarBreadcrumbSeparator}>/</span>
                  <strong title={breadcrumbName}>{breadcrumbName}</strong>
                </>
              ) : null;
            })()}
          </div>
        </div>

        <div className={styles.toolbarExecutionRight}>
          {(activeTab?.kind === "sql" || activeTab?.kind === "python") && (
            <>
              <div className={`${styles.newMenuWrap} ${styles.runMenuWrap}`}>
                <div className={styles.toolbarRunSplit}>
                <button
                  className={`${styles.toolbarButton} ${styles.runButton} ${styles.runPrimary}`}
                  onClick={runActiveEditor}
                  disabled={isRunning || isFormatting || (activeTab?.kind === "sql" && !isEngineReady)}
                  type="button"
                  aria-busy={isRunning}
                  title={`${sqlEngineError ? `${sqlEngineError} Â· ` : ""}${isRunning ? "Execution in progress" : "Run current editor"} Â· Ctrl+Enter`}
                >
                  <Play size={12} fill="currentColor" aria-hidden="true" />
                  <span>{isRunning ? "Running" : "Run"}</span>
                </button>
                <button
                  className={`${styles.toolbarButton} ${styles.runDropdownButton}`}
                  type="button"
                  onClick={() => setShowRunMenu((open) => !open)}
                  aria-label="Run options"
                  title="Run options"
                  disabled={isRunning}
                  aria-haspopup="menu"
                  aria-expanded={showRunMenu}
                >
                  <ChevronDown size={12} aria-hidden="true" />
                </button>
                </div>
                {showRunMenu && (
                  <div className={styles.newMenu} role="menu" aria-label="Run options">
                    <button type="button" role="menuitem" onClick={() => { setShowRunMenu(false); runActiveEditor(); }}><span>Run current editor</span></button>
                    <button type="button" role="menuitem" onClick={() => { setShowRunMenu(false); void runAllEditors(); }}><span>Run all editors</span></button>
                  </div>
                )}
              </div>
              <span
                aria-label="Keyboard shortcut: Ctrl plus Enter"
                title="Run current editor"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  whiteSpace: "nowrap",
                  marginLeft: 6,
                  marginRight: 8,
                  color: "var(--dock-text-muted, #aebbb2)",
                  fontSize: 10,
                  fontWeight: 550,
                  lineHeight: 1,
                  letterSpacing: "0.01em",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                Ctrl + Enter
              </span>
              <button className={`${styles.toolbarButton} ${styles.toolbarSecondary}`} type="button" onClick={() => void runAllEditors()} disabled={isRunning || isFormatting} title="Run every open SQL query and Python notebook">
                <Play size={11} aria-hidden="true" /> Run All
              </button>
              <button className={`${styles.toolbarButton} ${styles.toolbarSecondary} ${styles.interruptButton}`} type="button" onClick={interruptExecution} disabled={!isRunning} title="Request interruption after the current engine operation finishes">
                <Square size={10} fill="currentColor" aria-hidden="true" /> Interrupt
              </button>
              <div className={styles.toolbarDivider} />
              <div className={styles.newMenuWrap}>
                <button className={`${styles.toolbarButton} ${styles.newMenuTrigger}`} onClick={() => setShowNewMenu((open) => !open)} type="button" aria-haspopup="menu" aria-expanded={showNewMenu}>
                  <span>+ New</span><ChevronDown size={12} aria-hidden="true" />
                </button>
                {showNewMenu && (
                  <div className={styles.newMenu} role="menu" aria-label="Create new workspace item">
                    <button type="button" role="menuitem" onClick={() => { setShowNewMenu(false); createQuery(); }}><span>SQL query</span></button>
                    <button type="button" role="menuitem" onClick={() => { setShowNewMenu(false); createNotebook(); }}><span>Python notebook</span></button>
                  </div>
                )}
              </div>
              <button className={`${styles.toolbarButton} ${styles.toolbarSecondary}`} type="button" onClick={saveWorkspace} title="Save the current workspace to this browser">
                <Save size={12} aria-hidden="true" /> {saveMessage || "Save"}
              </button>
              <div className={styles.newMenuWrap}>
                <button className={`${styles.toolbarButton} ${styles.toolbarSecondary}`} type="button" onClick={() => setShowExportMenu((open) => !open)} aria-haspopup="menu" aria-expanded={showExportMenu}>
                  <Download size={12} aria-hidden="true" /> Export <ChevronDown size={11} aria-hidden="true" />
                </button>
                {showExportMenu && (
                  <div className={styles.newMenu} role="menu" aria-label="Export workspace">
                    <button type="button" role="menuitem" onClick={exportCurrentEditor}><FileCode2 size={13} aria-hidden="true" /><span>Export current editor</span></button>
                    <button type="button" role="menuitem" onClick={() => { exportResultsCsv(); setShowExportMenu(false); }} disabled={!resultRows.length}><span>Results as CSV</span></button>
                    <button type="button" role="menuitem" onClick={() => { exportResultsJson(); setShowExportMenu(false); }} disabled={!resultRows.length}><span>Results as JSON</span></button>
                    <button type="button" role="menuitem" onClick={() => { exportResultsExcel(); setShowExportMenu(false); }} disabled={!resultRows.length}><span>Results as Excel</span></button>
                  </div>
                )}
              </div>
            </>
          )}

          {activeTab?.kind === "sql" && (
            <div className={`${styles.toolbarGroup} ${styles.sqlLimitGroup}`} title="Maximum rows returned by SQL queries">
              <span className={styles.toolbarLabel}>Rows</span>
              <select className={styles.limitSelect} value={rowLimit} onChange={(event) => setRowLimit(event.target.value)} aria-label="Maximum rows returned by SQL queries">
                <option value="50">50</option><option value="100">100</option><option value="250">250</option><option value="500">500</option><option value="1000">1000</option>
              </select>
            </div>
          )}
          <div className={styles.languageSwitch} role="group" aria-label="Editor language">
            <button type="button" className={activeTab?.kind === "python" ? styles.languageActive : ""} onClick={() => switchEditorLanguage("python")} aria-pressed={activeTab?.kind === "python"}>Python</button>
            <button type="button" className={activeTab?.kind === "sql" ? styles.languageActive : ""} onClick={() => switchEditorLanguage("sql")} aria-pressed={activeTab?.kind === "sql"}>SQL</button>
          </div>
          <div className={styles.newMenuWrap}>
            <button className={styles.toolbarMoreButton} type="button" aria-label="More workspace actions" title="More workspace actions" onClick={() => setShowMoreMenu((open) => !open)}><MoreVertical size={15} /></button>
            {showMoreMenu && (
              <div className={`${styles.newMenu} ${styles.moreActionsMenu}`} role="menu" aria-label="More workspace actions">
                <button type="button" role="menuitem" onClick={() => { setShowMoreMenu(false); setShowNewMenu(true); }}><span>Create new editor</span></button>
                <button type="button" role="menuitem" onClick={() => { setShowMoreMenu(false); saveWorkspace(); }}><span>Save workspace</span></button>
              </div>
            )}
          </div>
        </div>

        {activeTab?.kind === "dataset" && (
          <div className={styles.toolbarGroup}>
            <button className={styles.quietButton} onClick={refreshDataset} type="button" title="Refresh the current dataset preview">Refresh preview</button>
            <button className={styles.toolbarButton} onClick={exportCleanedCsv} type="button" disabled={!tabDataset} title="Export the current dataset as a cleaned CSV file">Export cleaned CSV</button>
            {tabDataset && getDatasetCleanState(tabDataset.id) && (
              <button className={styles.quietButton} onClick={() => restoreOriginalDataset(tabDataset.id)} type="button" title={`Restore original rows (${getDatasetCleanState(tabDataset.id)!.originalCount} to ${getDatasetCleanState(tabDataset.id)!.currentCount} rows)`}>Restore original</button>
            )}
          </div>
        )}
      </div>

      <div className={styles.body}>

        <aside className={styles.rail} aria-label="Tool rail â€” hover or focus an icon for its tooltip">

          <button

            className={`${styles.railButton} ${showExplorer ? styles.railActive : ""}`}

            onClick={() => setShowExplorer((value) => !value)}

            type="button"

            aria-label={showExplorer ? "Hide explorer panel" : "Show explorer panel"}

            title={showExplorer ? "Explorer panel â€” hide dataset browser" : "Explorer panel â€” show dataset browser"}

          >

            <PanelLeftClose size={16} aria-hidden="true" />

          </button>

          <button

            className={`${styles.railButton} ${activeTab?.kind === "quality" ? styles.railActive : ""}`}

            onClick={() =>

              openTab({

                id: `quality-${selectedId ?? "none"}`,

                kind: "quality",

                title: "Quality",

                datasetId: selectedId ?? undefined,

              })

            }

            type="button"

            aria-label="Data quality"

            title="Data quality â€” inspect missing values and duplicates"

          >

            <ShieldCheck size={16} aria-hidden="true" />

          </button>

          <button

            className={`${styles.railButton} ${activeTab?.kind === "pipeline" ? styles.railActive : ""}`}

            onClick={() =>

              openTab({

                id: `pipeline-${selectedId ?? "none"}`,

                kind: "pipeline",

                title: "Pipeline",

                datasetId: selectedId ?? undefined,

              })

            }

            type="button"

            aria-label="Transformation pipeline"

            title="Transformation pipeline â€” inspect cleaning steps"

          >

            <Workflow size={16} aria-hidden="true" />

          </button>

          <span className={styles.railSpacer} />

        </aside>

        {(

          <aside
            className={`${styles.explorer} ${
              !showExplorer ? styles.explorerCollapsed : ""
            } ${isExplorerDragActive && showExplorer ? styles.explorerDragActive : ""}`}
            aria-hidden={!showExplorer}
            ref={explorerRef}
            onDragOver={(event) => {
              if (!event.dataTransfer.types.includes("Files")) return;
              event.preventDefault();
              event.dataTransfer.dropEffect = "copy";
              setIsExplorerDragActive(true);
            }}
            onDragLeave={(event) => {
              const nextTarget = event.relatedTarget;
              if (nextTarget instanceof Node && event.currentTarget.contains(nextTarget)) {
                return;
              }
              setIsExplorerDragActive(false);
            }}
            onDrop={(event) => {
              if (!event.dataTransfer.types.includes("Files")) return;
              event.preventDefault();
              setIsExplorerDragActive(false);

              // DatasetUpload already handles drops directly on its own dropzone.
              // Only handle drops elsewhere in the Explorer here to avoid importing twice.
              const target = event.target;
              if (target instanceof Element && target.closest(".dock-dropzone")) {
                return;
              }

              const droppedFiles = Array.from(event.dataTransfer.files);
              if (droppedFiles.length > 0) {
                void handleImport(droppedFiles);
              }
            }}
          >

            <div className={styles.explorerReferenceHeader}>
              <span className={styles.explorerReferenceTitle}>Explorer</span>
              <button
                className={styles.explorerReferenceImport}
                type="button"
                onClick={() => {
                  uploadDockRef.current
                    ?.querySelector<HTMLButtonElement>(".dock-action-secondary")
                    ?.click();
                }}
                disabled={isImporting}
                title="Import a dataset"
              >
                <span aria-hidden="true">+</span> Import
              </button>
            </div>

            <div className={styles.explorerReferenceTabs} role="tablist" aria-label="Explorer sections">
              <button
                type="button"
                role="tab"
                aria-selected={explorerView === "datasets"}
                className={explorerView === "datasets" ? styles.explorerReferenceTabActive : styles.explorerReferenceTab}
                onClick={() => setExplorerView("datasets")}
              >Datasets</button>
              <button
                type="button"
                role="tab"
                aria-selected={explorerView === "workspace"}
                className={explorerView === "workspace" ? styles.explorerReferenceTabActive : styles.explorerReferenceTab}
                onClick={() => setExplorerView("workspace")}
              >Notebooks</button>
              <button type="button" role="tab" className={styles.explorerReferenceTab} disabled title="History is not available yet">History</button>
            </div>

            <label className={styles.searchWrap}>
              <input
                value={explorerSearch}
                onChange={(event) => setExplorerSearch(event.target.value)}
                placeholder="Search datasets, tables, columns..."
                aria-label="Search datasets, tables, and columns"
              />
            </label>

            <div className={styles.tree}>
              {explorerView === "datasets" ? (
                <>
              <button

                className={styles.treeHeading}

                onClick={() => toggleTree("datasets")}

                type="button"

                aria-expanded={expanded.datasets}

              >

                {expanded.datasets ? (

                  <ChevronDown size={13} aria-hidden="true" />

                ) : (

                  <ChevronRight size={13} aria-hidden="true" />

                )}

                <Folder size={13} aria-hidden="true" />

                <span className={styles.sectionLabel}>Datasets</span>

                <span className={styles.sectionCount}>{datasets.length}</span>

              </button>

              {expanded.datasets && (

                <div className={styles.treeChildren}>

                  {filteredDatasets.map((dataset) => (

                    <div
                      key={dataset.id}
                      className={styles.datasetNode}
                      onContextMenu={(event) => handleDatasetContextMenu(event, dataset)}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 2,
                          width: "100%",
                          minWidth: 0,
                        }}
                      >
                        <button
                          type="button"
                          aria-label={`${(isExplorerSearching || expandedDatasetIds[dataset.id]) ? "Collapse" : "Expand"} columns for ${datasetDisplayNames.get(dataset.id) ?? dataset.name}`}
                          aria-expanded={isExplorerSearching || Boolean(expandedDatasetIds[dataset.id])}
                          title={isExplorerSearching ? "Matching columns are shown while searching" : `${expandedDatasetIds[dataset.id] ? "Collapse" : "Expand"} columns`}
                          onClick={(event) => {
                            event.stopPropagation();
                            toggleDatasetExpanded(dataset.id);
                          }}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flex: "0 0 20px",
                            width: 20,
                            height: 26,
                            padding: 0,
                            border: 0,
                            borderRadius: 4,
                            background: "transparent",
                            color: "inherit",
                            cursor: "pointer",
                          }}
                        >
                          {(isExplorerSearching || expandedDatasetIds[dataset.id]) ? (
                            <ChevronDown size={13} aria-hidden="true" />
                          ) : (
                            <ChevronRight size={13} aria-hidden="true" />
                          )}
                        </button>

                        <button
                          className={`${styles.treeItem} ${
                            selectedId === dataset.id ? styles.treeSelected : ""
                          }`}
                          onClick={() => openDataset(dataset)}
                          onDoubleClick={() => openDatasetQuery(dataset)}
                          type="button"
                          title={datasetDisplayNames.get(dataset.id) ?? dataset.name}
                          style={{ flex: "1 1 auto", minWidth: 0 }}
                        >
                          <span
                            title={datasetDisplayNames.get(dataset.id) ?? dataset.name}
                            aria-label={datasetDisplayNames.get(dataset.id) ?? dataset.name}
                          >
                            {datasetDisplayNames.get(dataset.id) ?? dataset.name}
                          </span>

                          <span
                            className={styles.rowCount}
                            title={`${(datasetRegistry.getRows(dataset.id) ?? []).length.toLocaleString()} rows`}
                          >
                            {(datasetRegistry.getRows(dataset.id) ?? []).length.toLocaleString()} rows
                          </span>
                          {getDatasetCleanState(dataset.id) && (
                            <span
                              className={styles.cleanedDot}
                              title={`${getDatasetCleanState(dataset.id)!.originalCount.toLocaleString()} to ${getDatasetCleanState(dataset.id)!.currentCount.toLocaleString()} rows`}
                              aria-label="Cleaned dataset"
                            >
                              Cleaned
                            </span>
                          )}
                        </button>

                        <button
                          className={styles.renameDatasetButton}
                          type="button"
                          title={`Rename ${datasetDisplayNames.get(dataset.id) ?? dataset.name}`}
                          aria-label={`Rename dataset ${datasetDisplayNames.get(dataset.id) ?? dataset.name}`}
                          onClick={(event) => {
                            event.stopPropagation();
                            renameDataset(dataset);
                          }}
                        >
                          <Pencil size={12} aria-hidden="true" />
                        </button>

                        <button
                          className={styles.removeDatasetButton}
                          type="button"
                          title={`Remove ${datasetDisplayNames.get(dataset.id) ?? dataset.name} from Explorer`}
                          aria-label={`Remove dataset ${datasetDisplayNames.get(dataset.id) ?? dataset.name}`}
                          onClick={(event) => {
                            event.stopPropagation();
                            removeDatasetFromExplorer(dataset);
                          }}
                        >
                          <X size={12} aria-hidden="true" />
                        </button>
                      </div>

                      {(isExplorerSearching || expandedDatasetIds[dataset.id]) && (
                        <div
                          className={styles.columnsTree}
                          role="group"
                          aria-label={`Contents of ${datasetDisplayNames.get(dataset.id) ?? dataset.name}`}
                        >
                          <div className={styles.datasetToolsBranch}>
                            <button
                              type="button"
                              aria-expanded={isExplorerSearching || expandedDatasetTools[dataset.id] !== false}
                              onClick={(event) => {
                                event.stopPropagation();
                                toggleDatasetToolsExpanded(dataset.id);
                              }}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 6,
                                width: "100%",
                                minHeight: 25,
                                padding: "3px 7px",
                                border: 0,
                                borderRadius: 4,
                                background: "transparent",
                                color: "var(--dock-text-muted, #b8c5bc)",
                                font: "inherit",
                                fontSize: 11,
                                textAlign: "left",
                                cursor: "pointer",
                              }}
                            >
                              {(isExplorerSearching || expandedDatasetTools[dataset.id] !== false)
                                ? <ChevronDown size={12} aria-hidden="true" />
                                : <ChevronRight size={12} aria-hidden="true" />}
                              <Sparkles size={12} aria-hidden="true" />
                              <span style={{ flex: 1 }}>Dataset tools</span>
                            </button>

                            {(isExplorerSearching || expandedDatasetTools[dataset.id] !== false) && (
                              <div
                                className={styles.datasetToolsList}
                                role="group"
                                aria-label={`Dataset tools for ${datasetDisplayNames.get(dataset.id) ?? dataset.name}`}
                              >
                                {([
                                  { id: "preview", label: "Preview", Icon: Eye },
                                  { id: "schema", label: "Schema", Icon: Columns3 },
                                  { id: "quality", label: "Quality", Icon: ShieldCheck },
                                  { id: "smart-clean", label: "Smart Cleaning", Icon: Sparkles },
                                ] as const).map(({ id, label, Icon }) => {
                                  const isActive = selectedId === dataset.id && (datasetViewTabs[dataset.id] ?? "preview") === id;
                                  return (
                                    <button
                                      key={id}
                                      type="button"
                                      className={`${styles.datasetNavigationButton} ${isActive ? styles.datasetNavigationButtonActive : ""}`}
                                      aria-pressed={isActive}
                                      title={`${label} for ${datasetDisplayNames.get(dataset.id) ?? dataset.name}`}
                                      onClick={(event) => {
                                        event.stopPropagation();
                                        setSelectedId(dataset.id);
                                        openDataset(dataset);
                                        setDatasetViewTabs((current) => ({ ...current, [dataset.id]: id }));
                                      }}
                                      style={{
                                        minWidth: 0,
                                        minHeight: 27,
                                        padding: "4px 6px",
                                        justifyContent: "flex-start",
                                        fontSize: 10,
                                      }}
                                    >
                                      <Icon size={12} aria-hidden="true" />
                                      <span>{label}</span>
                                      {(id === "quality" || id === "smart-clean") && (
                                        <span
                                          aria-label={`${qualityIssueCountsByDataset.get(dataset.id) ?? 0} open issues`}
                                          title={`${qualityIssueCountsByDataset.get(dataset.id) ?? 0} open issues`}
                                          style={{
                                            display: "inline-flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            minWidth: 17,
                                            height: 17,
                                            marginLeft: "auto",
                                            padding: "0 4px",
                                            border: "1px solid rgba(120, 190, 145, 0.28)",
                                            borderRadius: 9,
                                            color: "var(--dock-text, #d7e3da)",
                                            background: "rgba(120, 190, 145, 0.10)",
                                            fontSize: 9,
                                            fontWeight: 650,
                                            lineHeight: 1,
                                            fontVariantNumeric: "tabular-nums",
                                          }}
                                        >
                                          {qualityIssueCountsByDataset.get(dataset.id) ?? 0}
                                        </span>
                                      )}
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </div>

                          <button
                            className={styles.datasetColumnsBranch}
                            type="button"
                            aria-expanded={isExplorerSearching || expandedColumnGroups[dataset.id] !== false}
                            onClick={(event) => {
                              event.stopPropagation();
                              toggleColumnGroupExpanded(dataset.id);
                            }}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 6,
                              width: "100%",
                              minHeight: 25,
                              padding: "3px 7px",
                              border: 0,
                              borderRadius: 4,
                              background: "transparent",
                              color: "var(--dock-text-muted, #9aa89e)",
                              font: "inherit",
                              fontSize: 11,
                              textAlign: "left",
                              cursor: "pointer",
                            }}
                          >
                            {(isExplorerSearching || expandedColumnGroups[dataset.id] !== false)
                              ? <ChevronDown size={12} aria-hidden="true" />
                              : <ChevronRight size={12} aria-hidden="true" />}
                            <Columns3 size={12} aria-hidden="true" />
                            <span style={{ flex: 1 }}>Columns</span>
                            <span style={{ fontSize: 10, color: "var(--dock-text-muted, #b8c5bc)", opacity: 1, fontVariantNumeric: "tabular-nums" }}>
                              {(filteredColumnsByDataset.get(dataset.id) ?? []).length}
                            </span>
                          </button>

                          {(isExplorerSearching || expandedColumnGroups[dataset.id] !== false) && (
                            <div
                              className={styles.datasetColumnList}
                              role="group"
                              aria-label={`Columns in ${datasetDisplayNames.get(dataset.id) ?? dataset.name}`}
                            >
                              {(filteredColumnsByDataset.get(dataset.id) ?? []).slice(0, 30).map((column) => {
                                const isSelected = selectedColumn?.datasetId === dataset.id && selectedColumn.columnName === column.name;
                                const isIncluded = (selectedColumnsByDataset[dataset.id] ?? []).includes(column.name);
                                return (
                                  <div
                                    className={`${styles.columnNode} ${isSelected ? styles.treeSelected : ""}`}
                                    key={column.name}
                                    role="button"
                                    tabIndex={0}
                                    title={activeTab?.kind === "sql" || activeTab?.kind === "python"
                                      ? `Click to insert ${column.name} into the ${activeTab.kind === "python" ? "Python" : "SQL"} editor`
                                      : `Select ${column.name}`}
                                    aria-pressed={isSelected}
                                    onClick={() => {
                                      setSelectedColumn({ datasetId: dataset.id, columnName: column.name });
                                      insertColumnIntoEditor(column.name);
                                    }}
                                    onKeyDown={(event) => {
                                      if (event.key === "Enter" || event.key === " ") {
                                        event.preventDefault();
                                        setSelectedColumn({ datasetId: dataset.id, columnName: column.name });
                                        insertColumnIntoEditor(column.name);
                                      }
                                    }}
                                    style={{ display: "flex", alignItems: "center", gap: 7 }}
                                  >
                                    <input
                                      type="checkbox"
                                      checked={isIncluded}
                                      aria-label={`Include ${column.name} in generated SELECT query`}
                                      title={`Include ${column.name} in generated SELECT query`}
                                      onClick={(event) => event.stopPropagation()}
                                      onChange={() => toggleColumnForSelect(dataset.id, column.name)}
                                      style={{ flex: "0 0 auto", margin: 0, accentColor: "var(--dock-accent, #55b879)" }}
                                    />
                                    <span className={styles.columnName} title={column.name} style={{ flex: 1, minWidth: 0 }}>{column.name}</span>
                                    {(() => {
                                      const rows = datasetRegistry.getRows(dataset.id) ?? [];
                                      const inferred = inferColumnDisplayType(column, rows);
                                      const typeText = inferred.kind === "integer"
                                        ? "Integer"
                                        : inferred.kind === "decimal"
                                          ? "Decimal"
                                          : inferred.kind === "date"
                                            ? "Date"
                                            : inferred.kind === "boolean"
                                              ? "Boolean"
                                              : inferred.kind === "empty"
                                                ? "Empty"
                                                : "String";
                                      const label = inferred.storedAsText ? `${typeText} Â· stored as text` : typeText;
                                      const compactLabel = inferred.storedAsText ? `${typeText}*` : typeText;
                                      return (
                                        <span className={styles.typeLabel} title={label} aria-label={`Column type: ${label}`}>
                                          {compactLabel}
                                        </span>
                                      );
                                    })()}
                                  </div>
                                );
                              })}
                              {(selectedColumnsByDataset[dataset.id] ?? []).length > 0 && (
                                <button
                                  type="button"
                                  onClick={() => generateSelectForDataset(dataset)}
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    width: "100%",
                                    minHeight: 26,
                                    marginTop: 5,
                                    padding: "4px 8px",
                                    border: "1px solid var(--dock-border, rgba(130, 150, 138, 0.28))",
                                    borderRadius: 4,
                                    background: "var(--dock-surface-raised, rgba(85, 184, 121, 0.08))",
                                    color: "var(--dock-text, inherit)",
                                    font: "inherit",
                                    fontSize: 11,
                                    cursor: "pointer",
                                  }}
                                >
                                  Generate SELECT ({(selectedColumnsByDataset[dataset.id] ?? []).length})
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      )}

                    </div>

                  ))}

                  {filteredDatasets.length === 0 && (

                    <div className={styles.treeEmpty}>

                      {datasets.length ? (
                        "No matching datasets or columns."
                      ) : (
                        <button
                          className={styles.emptyUploadAction}
                          type="button"
                          onClick={() => {
                            uploadDockRef.current
                              ?.querySelector<HTMLButtonElement>(".dock-action-secondary")
                              ?.click();
                          }}
                          disabled={isImporting}
                        >
                          Upload a CSV to get started
                        </button>
                      )}

                    </div>

                  )}

                </div>

              )}


                  <div className={styles.explorerBottomGroups}>
                    <div className={styles.treeSection}>
                      <button className={styles.treeHeading} type="button" onClick={() => toggleTree("savedQueries")} aria-expanded={!!expanded.savedQueries}>
                        {expanded.savedQueries ? <ChevronDown size={13} aria-hidden="true" /> : <ChevronRight size={13} aria-hidden="true" />}
                        <Bookmark size={13} aria-hidden="true" />
                        <span className={styles.sectionLabel}>Saved Queries</span>
                        <span className={styles.sectionCount}>{tabs.filter((tab) => tab.kind === "sql").length}</span>
                      </button>
                      {expanded.savedQueries && (
                        <div className={styles.workspaceItems}>
                          <button className={styles.treeItem} type="button" onClick={createQuery}>
                            <Bookmark size={14} aria-hidden="true" /><span>New SQL query</span>
                          </button>
                        </div>
                      )}
                    </div>
                    <div className={styles.treeSection}>
                      <button className={styles.treeHeading} type="button" onClick={() => toggleTree("notebooks")} aria-expanded={!!expanded.notebooks}>
                        {expanded.notebooks ? <ChevronDown size={13} aria-hidden="true" /> : <ChevronRight size={13} aria-hidden="true" />}
                        <BookOpen size={13} aria-hidden="true" />
                        <span className={styles.sectionLabel}>Notebooks</span>
                        <span className={styles.sectionCount}>{tabs.filter((tab) => tab.kind === "python").length}</span>
                      </button>
                      {expanded.notebooks && (
                        <div className={styles.workspaceItems}>
                          <button className={styles.treeItem} type="button" onClick={createNotebook}>
                            <BookOpen size={14} aria-hidden="true" /><span>New Python notebook</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </>
              ) : (
                <div className={styles.explorerNotebookView}>
                  <div className={styles.treeSection}>
                    <button className={styles.treeHeading} type="button" onClick={() => toggleTree("notebooks")} aria-expanded={!!expanded.notebooks}>
                      {expanded.notebooks ? <ChevronDown size={13} aria-hidden="true" /> : <ChevronRight size={13} aria-hidden="true" />}
                      <BookOpen size={13} aria-hidden="true" />
                      <span className={styles.sectionLabel}>Notebooks</span>
                      <span className={styles.sectionCount}>{tabs.filter((tab) => tab.kind === "python").length}</span>
                    </button>
                    {expanded.notebooks && (
                      <div className={styles.workspaceItems}>
                        {tabs.filter((tab) => tab.kind === "python").map((tab) => (
                          <button key={tab.id} className={styles.treeItem} type="button" onClick={() => setActiveTabId(tab.id)}>
                            <BookOpen size={14} aria-hidden="true" /><span>{tab.title}</span>
                          </button>
                        ))}
                        <button className={styles.treeItem} type="button" onClick={createNotebook}>
                          <span>+</span><span>New Python notebook</span>
                        </button>
                      </div>
                    )}
                  </div>
                  <div className={styles.treeSection}>
                    <button className={styles.treeHeading} type="button" onClick={() => toggleTree("savedQueries")} aria-expanded={!!expanded.savedQueries}>
                      {expanded.savedQueries ? <ChevronDown size={13} aria-hidden="true" /> : <ChevronRight size={13} aria-hidden="true" />}
                      <Bookmark size={13} aria-hidden="true" />
                      <span className={styles.sectionLabel}>SQL queries</span>
                      <span className={styles.sectionCount}>{tabs.filter((tab) => tab.kind === "sql").length}</span>
                    </button>
                    {expanded.savedQueries && (
                      <div className={styles.workspaceItems}>
                        {tabs.filter((tab) => tab.kind === "sql").map((tab) => (
                          <button key={tab.id} className={styles.treeItem} type="button" onClick={() => setActiveTabId(tab.id)}>
                            <Bookmark size={14} aria-hidden="true" /><span>{tab.title}</span>
                          </button>
                        ))}
                        <button className={styles.treeItem} type="button" onClick={createQuery}>
                          <span>+</span><span>New SQL query</span>
                        </button>
                      </div>
                    )}
                  </div>
                  <div className={styles.treeSection}>
                    <button className={styles.treeHeading} type="button" onClick={() => toggleTree("datasetTools")} aria-expanded={!!expanded.datasetTools}>
                      {expanded.datasetTools ? <ChevronDown size={13} aria-hidden="true" /> : <ChevronRight size={13} aria-hidden="true" />}
                      <span className={styles.sectionLabel}>Workspace tools</span>
                    </button>
                    {expanded.datasetTools && (
                      <div className={styles.workspaceItems}>
                        <button className={styles.treeItem} type="button" onClick={() => openTab({ id: `pipeline-${selectedId ?? "none"}`, kind: "pipeline", title: "Pipeline", datasetId: selectedId ?? undefined })}><Workflow size={14} aria-hidden="true" /><span>Pipeline</span></button>
                        <button className={styles.treeItem} type="button" onClick={() => openTab({ id: `quality-${selectedId ?? "none"}`, kind: "quality", title: "Quality", datasetId: selectedId ?? undefined })}><ShieldCheck size={14} aria-hidden="true" /><span>Quality workspace</span></button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div

              className={`${styles.uploadDock} ${

                isUploadCompact ? styles.uploadDockCompact : ""

              }`}

              ref={uploadDockRef}

            >

              <div className={styles.fullUpload}>

  <DatasetUpload

    onImport={handleImport}

    isImporting={isImporting}

    error={importError}

    onClearError={clearError}

  />

</div>

              <button

                className={styles.compactUpload}

                type="button"

                onClick={() => {

                  uploadDockRef.current

                    ?.querySelector<HTMLButtonElement>(".dock-action-secondary")

                    ?.click();

                }}

                disabled={isImporting}

              >

                <span>Upload</span>

              </button>

            </div>

            {importError && (

              <div className={styles.inlineError}>

                <span>{importError}</span>

                <button onClick={clearError} type="button">

                  Dismiss

                </button>

              </div>

            )}

            {persistenceError && (
              <div
                role="alert"
                aria-live="assertive"
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 8,
                  margin: "8px 10px 10px",
                  padding: "9px 10px",
                  border: "1px solid rgba(210, 164, 82, 0.42)",
                  borderRadius: 6,
                  color: "#e8c98e",
                  background: "rgba(150, 103, 35, 0.14)",
                  fontSize: 11,
                  lineHeight: 1.5,
                  overflowWrap: "anywhere",
                }}
              >
                <span aria-hidden="true" style={{ flex: "0 0 auto", fontWeight: 700 }}>!</span>
                <span>{persistenceError}</span>
              </div>
            )}

          </aside>

        )}

        <section className={styles.mainPane}>

          <div className={styles.tabBar}>
            {tabsOverflow && (
              <button className={styles.tabScrollButton} type="button" aria-label="Scroll tabs left" title="Scroll tabs left" onClick={() => tabsContainerRef.current?.scrollBy({ left: -220, behavior: "smooth" })}>
                <ChevronLeft size={14} aria-hidden="true" />
              </button>
            )}
            <div ref={tabsContainerRef} className={styles.tabs} role="tablist" aria-label="Workspace tabs" onWheel={(event) => {
              if (tabsContainerRef.current && Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
                tabsContainerRef.current.scrollLeft += event.deltaY;
              }
            }}>

            {tabs.map((tab) => {

              const active = activeTabId === tab.id;

              return (

                <div

                  key={tab.id}
                  ref={(element) => { tabElementRefs.current[tab.id] = element; }}
                  data-tab-id={tab.id}
                  title={tab.kind === "dataset" && tab.datasetId ? (datasetDisplayNames.get(tab.datasetId) ?? tab.title) : tab.title}
                  role="tab"

                  aria-selected={active}

                  tabIndex={active ? 0 : -1}

                  className={`${styles.tab} ${active ? styles.activeTab : ""}`}

                  onClick={() => activateWorkspace(tab.id)}

                  onKeyDown={(event) => {

                    if (event.key === "Enter" || event.key === " ") {

                      event.preventDefault();

                      activateWorkspace(tab.id);

                    }

                  }}

                >

                  {(tab.kind === "sql" || tab.kind === "python" || tab.kind === "quality") && (
                    <span className={`${styles.tabTypeIcon} ${tab.kind === "python" ? styles.pythonTabIcon : styles.sqlTabIcon}`} aria-hidden="true">
                      {tab.kind === "quality" ? (
                        <ShieldCheck size={14} strokeWidth={1.8} />
                      ) : tab.kind === "sql" ? (
                        <svg viewBox="0 0 20 16" width="16" height="13" focusable="false">
                          <path d="M2 3.2C2 1.98 5.58 1 10 1s8 0.98 8 2.2v9.6c0 1.22-3.58 2.2-8 2.2s-8-.98-8-2.2V3.2Z" fill="none" stroke="currentColor" strokeWidth="1.35" />
                          <path d="M2 3.2c0 1.22 3.58 2.2 8 2.2s8-.98 8-2.2" fill="none" stroke="currentColor" strokeWidth="1.15" />
                          <text x="10" y="10.2" textAnchor="middle" fontSize="5.1" fontWeight="700" fill="currentColor">SQL</text>
                        </svg>
                      ) : (
                        <svg viewBox="0 0 24 24" width="15" height="15" focusable="false">
                          <path d="M12 2.5c-5.2 0-5.8.5-5.8 3.5v2.2h6.1v1.2H4.8c-2.7 0-3.3 1.8-3.3 4.8s.7 4.5 3.3 4.5h1.9v-2.6c0-2.1 1.2-3.5 3.5-3.5h5.5c1.8 0 3.2-1.4 3.2-3.2V6c0-2.1-1.8-3.5-4-3.5H12Z" fill="#3776AB" />
                          <path d="M12 21.5c5.2 0 5.8-.5 5.8-3.5v-2.2h-6.1v-1.2h7.5c2.7 0 3.3-1.8 3.3-4.8s-.7-4.5-3.3-4.5h-1.9v2.6c0 2.1-1.2 3.5-3.5 3.5H8.3c-1.8 0-3.2 1.4-3.2 3.2V18c0 2.1 1.8 3.5 4 3.5H12Z" fill="#FFD43B" />
                          <circle cx="9.1" cy="5.1" r=".9" fill="#fff" />
                          <circle cx="14.9" cy="18.9" r=".9" fill="#fff" />
                        </svg>
                      )}
                    </span>
                  )}
                  <span className={styles.tabTitle}>{tab.kind === "dataset" && tab.datasetId ? (datasetDisplayNames.get(tab.datasetId) ?? tab.title) : tab.title}</span>
                  {(tab.kind === "sql" || tab.kind === "python") && (() => {
                    const currentText = tab.kind === "sql"
                      ? sqlText[tab.id] ?? (tab.id === "sql-main" ? DEFAULT_SQL : "")
                      : pythonText[tab.id] ?? (tab.id === "python-main" ? DEFAULT_PYTHON : "");
                    const savedText = tab.kind === "sql"
                      ? savedEditorTextRef.current.sqlText[tab.id]
                      : savedEditorTextRef.current.pythonText[tab.id];
                    const isDirty = savedText === undefined
                      ? currentText !== (tab.kind === "sql" ? DEFAULT_SQL : DEFAULT_PYTHON)
                      : currentText !== savedText;
                    return (
                      <>
                        {isDirty && (
                          <span
                            aria-label="Unsaved changes"
                            title="Unsaved changes"
                            style={{ width: 6, height: 6, flex: "0 0 6px", borderRadius: "50%", background: "#d6b66a", marginLeft: 3 }}
                          />
                        )}
                        <button
                          type="button"
                          aria-label={`Rename ${tab.title}`}
                          title={`Rename ${tab.title}`}
                          onClick={(event) => {
                            event.stopPropagation();
                            renameWorkspaceTab(tab);
                          }}
                          style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 18, height: 18, padding: 0, marginLeft: 2, border: 0, borderRadius: 4, background: "transparent", color: "var(--dock-muted, #9aa99d)", cursor: "pointer" }}
                        >
                          <Pencil size={10} aria-hidden="true" />
                        </button>
                      </>
                    );
                  })()}
                  {tab.kind === "dataset" && tab.datasetId && getDatasetCleanState(tab.datasetId) && (
                    <span
                      className={styles.cleanedMarker}
                      title={`${getDatasetCleanState(tab.datasetId)!.originalCount.toLocaleString()} to ${getDatasetCleanState(tab.datasetId)!.currentCount.toLocaleString()} rows`}
                      aria-label={`Cleaned dataset: ${getDatasetCleanState(tab.datasetId)!.originalCount} to ${getDatasetCleanState(tab.datasetId)!.currentCount} rows`}
                    >Cleaned</span>
                  )}

                  <button

                    className={styles.tabClose}

                    title={`Close ${tab.title}`}

                    aria-label={`Close ${tab.title}`}

                    onClick={(event) => {

                      event.stopPropagation();

                      closeTab(tab.id);

                    }}

                    type="button"

                  >

                    <X size={13} aria-hidden="true" />

                  </button>

                </div>

              );

            })}

            </div>
            {tabsOverflow && (
              <button className={styles.tabScrollButton} type="button" aria-label="Scroll tabs right" title="Scroll tabs right" onClick={() => tabsContainerRef.current?.scrollBy({ left: 220, behavior: "smooth" })}>
                <ChevronRight size={14} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className={styles.workspaceContent}>

            {(activeTab?.kind === "sql" || activeTab?.kind === "python") && (

              <>

                <div className={styles.editorHeader}>

                  <div
                    className={styles.editorTitle}
                    style={{ flex: "1 1 auto", minWidth: 0, overflow: "hidden", whiteSpace: "nowrap" }}
                  >

                    <strong>

                      {activeTab.kind === "python" ? "Python editor" : "SQL editor"}

                    </strong>

                    <span
                      className={styles.editorHint}
                      title={tabDataset ? `Dataset: ${datasetDisplayNames.get(tabDataset.id) ?? tabDataset.name}` : "Select a dataset to run this query"}
                      style={{ minWidth: 0, maxWidth: 190, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: "0 1 190px" }}
                    >
                      {tabDataset
                        ? `Dataset: ${datasetDisplayNames.get(tabDataset.id) ?? tabDataset.name}`
                        : "Select a dataset to run this query"}
                    </span>
                    {activeTab.kind === "python" && (
                      <div
                        role="group"
                        aria-label="Python workspace mode"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 5,
                          marginLeft: 10,
                          flexShrink: 0,
                        }}
                      >
                        {PYTHON_EDITOR_MODES.map((mode) => {
                          const isActive = activePythonMode === mode.id;
                          const isMenuOpen = openPythonModeExport === mode.id;
                          const currentResult = activeTab?.kind === "python" ? workspaceResults[activeTab.id] : undefined;
                          const hasDataset = Boolean(tabDataset && (datasetRegistry.getRows(tabDataset.id) ?? []).length);
                          const hasOutput = Boolean(currentResult?.output);
                          const hasLeaderboard = Boolean(currentResult?.mlLeaderboard);
                          const hasChart = Boolean(currentResult?.chartImage);

                          return (
                            <div
                              key={mode.id}
                              ref={isMenuOpen ? pythonModeExportRef : undefined}
                              style={{ position: "relative", display: "inline-flex", alignItems: "stretch" }}
                            >
                              <button
                                type="button"
                                title={mode.name}
                                aria-label={`${mode.id}: ${mode.name}`}
                                aria-pressed={isActive}
                                onClick={() => changePythonMode(mode.id)}
                                style={{
                                  padding: "4px 8px 4px 9px",
                                  borderRadius: "5px 0 0 5px",
                                  border: isActive ? "1px solid rgba(103, 190, 125, 0.7)" : "1px solid #414742",
                                  borderRight: 0,
                                  background: isActive ? "rgba(67, 145, 85, 0.2)" : "transparent",
                                  color: isActive ? "#a9dfb4" : "#a7afa9",
                                  fontSize: 11,
                                  fontWeight: 650,
                                  lineHeight: 1.2,
                                  cursor: "pointer",
                                }}
                              >
                                {mode.id}
                              </button>
                              <button
                                type="button"
                                title={`Export ${mode.name} files`}
                                aria-label={`Export ${mode.name} files`}
                                aria-haspopup="menu"
                                aria-expanded={isMenuOpen}
                                onClick={() => setOpenPythonModeExport((current) => current === mode.id ? null : mode.id)}
                                style={{
                                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                                  width: 19, padding: 0, borderRadius: "0 5px 5px 0",
                                  border: isActive ? "1px solid rgba(103, 190, 125, 0.7)" : "1px solid #414742",
                                  background: isActive ? "rgba(67, 145, 85, 0.2)" : "transparent",
                                  color: isActive ? "#a9dfb4" : "#a7afa9", cursor: "pointer",
                                }}
                              >
                                <ChevronDown size={11} aria-hidden="true" />
                              </button>
                              {isMenuOpen && (
                                <div
                                  role="menu"
                                  aria-label={`Export ${mode.name} files`}
                                  style={{
                                    position: "absolute", top: "calc(100% + 7px)", right: 0, zIndex: 1200,
                                    display: "flex", flexDirection: "column", gap: 2, minWidth: 218,
                                    padding: 6, border: "1px solid #3b4740", borderRadius: 8,
                                    background: "#202622", boxShadow: "0 12px 30px rgba(0,0,0,.38)",
                                  }}
                                >
                                  <div style={{ padding: "5px 8px 7px", color: "#8e9b92", fontSize: 9, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase" }}>
                                    {mode.name} exports
                                  </div>
                                  {/* Copy actions are grouped first for quick access. */}
                                  <button type="button" role="menuitem" onClick={() => void copyPythonModeScript()} style={pythonExportMenuItemStyle}>
                                    <Copy size={13} /> Copy Python script
                                  </button>
                                  <button type="button" role="menuitem" disabled={!hasDataset} onClick={() => void copyPythonModeDataset("csv")} style={pythonExportMenuItemStyle}>
                                    <Copy size={13} /> Copy dataset as CSV
                                  </button>
                                  <button type="button" role="menuitem" disabled={!hasDataset} onClick={() => void copyPythonModeDataset("json")} style={pythonExportMenuItemStyle}>
                                    <Copy size={13} /> Copy dataset as JSON
                                  </button>
                                  <button type="button" role="menuitem" disabled={!hasOutput} onClick={() => void copyPythonModeOutput()} style={pythonExportMenuItemStyle}>
                                    <Copy size={13} /> Copy execution output
                                  </button>
                                  {hasLeaderboard && (
                                    <>
                                      <button type="button" role="menuitem" onClick={() => void copyPythonModeLeaderboard("csv")} style={pythonExportMenuItemStyle}>
                                        <Copy size={13} /> Copy leaderboard as CSV
                                      </button>
                                      <button type="button" role="menuitem" onClick={() => void copyPythonModeLeaderboard("json")} style={pythonExportMenuItemStyle}>
                                        <Copy size={13} /> Copy leaderboard as JSON
                                      </button>
                                    </>
                                  )}
                                  {hasChart && (
                                    <button type="button" role="menuitem" onClick={() => void copyPythonModeChart()} style={pythonExportMenuItemStyle}>
                                      <Copy size={13} /> Copy chart image
                                    </button>
                                  )}

                                  <div style={{ height: 1, margin: "6px 5px", background: "#526057" }} />
                                  <div style={{ padding: "3px 8px 5px", color: "#8e9b92", fontSize: 9, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase" }}>
                                    Download files
                                  </div>
                                  <button type="button" role="menuitem" onClick={() => exportPythonModeScript(mode.id)} style={pythonExportMenuItemStyle}>
                                    <FileCode2 size={13} /> Export Python script (.py)
                                  </button>
                                  <button type="button" role="menuitem" disabled={!hasDataset} onClick={() => exportPythonModeDataset("csv")} style={pythonExportMenuItemStyle}>
                                    <Download size={13} /> Dataset as CSV
                                  </button>
                                  <button type="button" role="menuitem" disabled={!hasDataset} onClick={() => exportPythonModeDataset("xlsx")} style={pythonExportMenuItemStyle}>
                                    <Download size={13} /> Dataset as Excel (.xlsx)
                                  </button>
                                  <button type="button" role="menuitem" disabled={!hasDataset} onClick={() => exportPythonModeDataset("json")} style={pythonExportMenuItemStyle}>
                                    <Download size={13} /> Dataset as JSON
                                  </button>
                                  <button type="button" role="menuitem" disabled={!hasOutput} onClick={() => exportPythonModeOutput(mode.id)} style={pythonExportMenuItemStyle}>
                                    <Download size={13} /> Execution output (.txt)
                                  </button>
                                  {hasLeaderboard && (
                                    <>
                                      <button type="button" role="menuitem" onClick={() => exportPythonModeLeaderboard("csv")} style={pythonExportMenuItemStyle}>
                                        <Download size={13} /> Model leaderboard (.csv)
                                      </button>
                                      <button type="button" role="menuitem" onClick={() => exportPythonModeLeaderboard("json")} style={pythonExportMenuItemStyle}>
                                        <Download size={13} /> Model leaderboard (.json)
                                      </button>
                                    </>
                                  )}
                                  {hasChart && (
                                    <button type="button" role="menuitem" onClick={() => exportPythonModeChart(mode.id)} style={pythonExportMenuItemStyle}>
                                      <Download size={13} /> Python chart (.png)
                                    </button>
                                  )}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {activeTab.kind === "python" && activePythonMode === "EDA" && (
                      <div
                        role="group"
                        aria-label="EDA workspace view"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 3,
                          marginLeft: 9,
                          padding: 2,
                          border: "1px solid #414742",
                          borderRadius: 6,
                          flexShrink: 0,
                        }}
                      >
                        <button
                          type="button"
                          aria-pressed={edaDashboardByTab[activeTab.id] !== true}
                          onClick={() => {
                            setEdaDashboardByTab((current) => ({
                              ...current,
                              [activeTab.id]: false,
                            }));
                            onActiveEditorChange?.("python-editor");
                          }}
                          style={{
                            padding: "4px 8px",
                            border: 0,
                            borderRadius: 4,
                            background: edaDashboardByTab[activeTab.id] !== true
                              ? "rgba(67, 145, 85, 0.2)"
                              : "transparent",
                            color: edaDashboardByTab[activeTab.id] !== true
                              ? "#a9dfb4"
                              : "#a7afa9",
                            fontSize: 10,
                            fontWeight: 650,
                            cursor: "pointer",
                          }}
                        >
                          Python editor
                        </button>
                        <button
                          type="button"
                          aria-pressed={edaDashboardByTab[activeTab.id] === true}
                          onClick={() => {
                            setEdaDashboardByTab((current) => ({
                              ...current,
                              [activeTab.id]: true,
                            }));
                            onActiveEditorChange?.("eda");
                          }}
                          style={{
                            padding: "4px 8px",
                            border: 0,
                            borderRadius: 4,
                            background: edaDashboardByTab[activeTab.id] === true
                              ? "rgba(67, 145, 85, 0.2)"
                              : "transparent",
                            color: edaDashboardByTab[activeTab.id] === true
                              ? "#a9dfb4"
                              : "#a7afa9",
                            fontSize: 10,
                            fontWeight: 650,
                            cursor: "pointer",
                          }}
                        >
                          Dashboard
                        </button>
                      </div>
                    )}
                    {activeTab.kind === "python" &&
                      activePythonMode === "EDA" &&
                      edaDashboardByTab[activeTab.id] !== true && (
                        <select
                          aria-label="Insert EDA analysis"
                          defaultValue=""
                          onChange={(event) => {
                            const analysis = event.target.value;
                            if (analysis) insertEdaAnalysis(analysis);
                            event.target.value = "";
                          }}
                          title="Insert an analysis block at the editor cursor"
                          style={{
                            marginLeft: 8,
                            minHeight: 26,
                            width: 145,
                            maxWidth: 145,
                            minWidth: 125,
                            padding: "3px 6px",
                            border: "1px solid #414742",
                            borderRadius: 5,
                            background: "#202622",
                            color: "#cbd6ce",
                            fontSize: 10,
                            cursor: "pointer",
                          }}
                        >
                          <option value="">+ Add analysis</option>
                          <option value="overview">Dataset overview</option>
                          <option value="missing">Missing values</option>
                          <option value="statistics">Descriptive statistics</option>
                          <option value="duplicates">Duplicate rows</option>
                          <option value="outliers">Outlier analysis</option>
                          <option value="correlation">Correlation matrix + heatmap</option>
                          <option value="distributions">Distribution plots</option>
                        </select>
                      )}

                  </div>

                  <div
                    className={styles.editorTools}
                    style={{ flex: "0 0 auto", marginLeft: 10, whiteSpace: "nowrap", justifyContent: "flex-end" }}
                  >
                    {activeTab.kind === "python" && edaDashboardByTab[activeTab.id] !== true && (
                      <>
                        <button
                          type="button"
                          onClick={() => void formatPythonEditor()}
                          disabled={isFormatting || isRunning}
                          title="Format Python with Black · Shift + Alt + F"
                          aria-label="Format Python code"
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 5,
                            padding: "4px 8px",
                            border: "1px solid #414742",
                            borderRadius: 5,
                            background: isFormatting ? "rgba(67, 145, 85, 0.12)" : "#202622",
                            color: isFormatting ? "#a9dfb4" : "#cbd6ce",
                            fontSize: 10,
                            cursor: isFormatting || isRunning ? "not-allowed" : "pointer",
                            opacity: isFormatting || isRunning ? 0.65 : 1,
                          }}
                        >
                          {isFormatting ? "Formatting…" : "Format"}
                        </button>
                        {formatStatus && (
                          <span
                            role="status"
                            title={formatStatus}
                            style={{
                              maxWidth: 220,
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              color: formatStatus.startsWith("Formatting failed") ? "#e59a9a" : "#8fae96",
                              fontSize: 9,
                            }}
                          >
                            {formatStatus}
                          </span>
                        )}
                      </>
                    )}
                    <span>{lineCount} lines</span>
                    <span>{activeTab.kind === "python" ? "Python" : "SQL"}</span>
                  </div>

                </div>

                <div className={styles.editorArea}>
                  {activeTab.kind === "python" &&
                  activePythonMode === "EDA" &&
                  edaDashboardByTab[activeTab.id] === true ? (
                    <div style={{ width: "100%", height: "100%", minHeight: 0, overflow: "auto" }}>
                      <EDAWorkspace
                        datasetName={
                          tabDataset
                            ? datasetDisplayNames.get(tabDataset.id) ?? tabDataset.name
                            : "Selected dataset"
                        }
                        rows={
                          tabDataset?.id
                            ? datasetRegistry.getRows(tabDataset.id) ?? []
                            : []
                        }
                        columns={
                          tabDataset
                            ? tabDataset.columns.map((column) =>
                                typeof column === "string" ? column : column.name
                              )
                            : undefined
                        }
                        onRefresh={refreshDataset}
                      />
                    </div>
                  ) : (
                    <CodeMirror
                      className={styles.codeEditor}
                      value={editorValue}
                      height="100%"
                      theme="dark"
                      extensions={[
                        activeTab.kind === "python"
                          ? [python(), pythonDatasetCompletion]
                          : [sql({ schema: sqlAutocompleteSchema }), sqlDatasetCompletion],
                        // basicSetup disables its built-in autocomplete extension
                        // to avoid duplicate completion sources. Register the
                        // completion keyboard commands explicitly so Ctrl+Space,
                        // Enter, and arrow-key selection remain available.
                        keymap.of([
                          ...completionKeymap,
                          {
                            key: "Shift-Alt-f",
                            run: () => {
                              if (activeTab?.kind !== "python") return false;
                              void formatPythonEditor();
                              return true;
                            },
                          },
                        ]),
                        dockEditorTheme,
                        sqlErrorLineField,
                      ]}
                      onChange={onEditorChange}
                      onCreateEditor={(view) => {
                        editorViewRef.current = view;
                      }}
                      basicSetup={{
                        lineNumbers: true,
                        foldGutter: true,
                        highlightActiveLine: true,
                        highlightActiveLineGutter: true,
                        bracketMatching: true,
                        closeBrackets: true,
                        // The explicit SQL completion extension above owns SQL
                        // suggestions; avoid registering a second default source.
                        autocompletion: false,
                        rectangularSelection: true,
                        crosshairCursor: false,
                        searchKeymap: true,
                      }}
                      aria-label={`${activeTab.kind} code editor`}
                      onKeyDown={(event) => {
                        // Preserve the existing run shortcuts from the textarea editor.
                        if (event.key === "Enter" && (event.shiftKey || event.ctrlKey || event.metaKey)) {
                          event.preventDefault();
                          runActiveEditor();
                        }
                      }}
                    />
                  )}
                </div>

              </>

            )}

            {activeTab?.kind === "dataset" && (

              <div className={styles.panelContent}>

                <div className={styles.sectionTitle}>
                  <div><h2>{tabDataset ? (datasetDisplayNames.get(tabDataset.id) ?? tabDataset.name) : "Dataset"}</h2></div>
                </div>
                {datasetViewTab === "preview" && (
                  <DatasetPreview
                    key={`${tabDataset?.id ?? "no-dataset"}-${previewVersion}`}
                    preview={tabPreview}
                    rows={tabDataset?.id ? datasetRegistry.getRows(tabDataset.id) ?? [] : []}
                    isLoading={false}
                  />
                )}
                {datasetViewTab === "schema" && (
                  <SchemaPanel
                    key={`${tabDataset?.id ?? "no-dataset"}-${previewVersion}`}
                    dataset={tabDataset}
                  />
                )}
                {datasetViewTab === "quality" && (
                  <DataQualityPanel
                    key={`${tabDataset?.id ?? "no-dataset"}-${previewVersion}`}
                    dataset={tabDataset}
                    onNavigateToTool={openTool}
                  />
                )}
                {datasetViewTab === "smart-clean" && tabDataset && (
                  <SmartCleaningWorkbench
                    datasetId={tabDataset.id}
                    columns={tabDataset.columns.map((column) =>
                      typeof column === "string" ? column : column.name
                    )}
                    rows={datasetRegistry.getRows(tabDataset.id) ?? []}
                    onRowsChange={(nextRows) =>
                      handleDatasetRowsChanged(tabDataset.id, nextRows)
                    }
                  />
                )}

              </div>

            )}

            {activeTab?.kind === "quality" && (

              <div className={styles.panelContent}>

                <div className={styles.sectionTitle}>

                  <div>

                    <h2>Data quality</h2>

                    <p>Inspect quality issues in the selected dataset.</p>

                  </div>

                </div>

                <DataQualityPanel
                  key={`${tabDataset?.id ?? "no-dataset"}-${previewVersion}`}
                  dataset={tabDataset}
                  onNavigateToTool={openTool}
                />

              </div>

            )}

            {activeTab?.kind === "clean" && (

              <div className={styles.panelContent}>

                {activeTab.tool === "missing-values" ? (

                  <MissingValuesPanel dataset={tabDataset} onDatasetChanged={refreshDataset} />

                ) : (

                  <DuplicateRowsPanel dataset={tabDataset} onDatasetChanged={refreshDataset} />

                )}

              </div>

            )}

            {activeTab?.kind === "pipeline" && (

              <div className={styles.panelContent}>

                <TransformationPipelinePanel dataset={tabDataset} onDatasetChanged={refreshDataset} />

              </div>

            )}

            {activeTab?.kind === "schema" && (

              <div className={styles.panelContent}>

                <SchemaPanel
                  key={`${tabDataset?.id ?? "no-dataset"}-${previewVersion}`}
                  dataset={tabDataset}
                />

              </div>

            )}

            {activeTab?.kind !== "sql" &&

              activeTab?.kind !== "python" &&

              activeTab?.kind !== "dataset" &&

              activeTab?.kind !== "quality" &&

              activeTab?.kind !== "clean" &&

              activeTab?.kind !== "pipeline" &&

              activeTab?.kind !== "schema" && (

                <div className={styles.emptyResults}>

                  <strong>Select a workspace</strong>

                  <span>Open a dataset, SQL query, or Python notebook to begin.</span>

                </div>

              )}

            {(activeTab?.kind === "sql" || activeTab?.kind === "python") && (

            <section
              ref={resultsPanelRef}
              className={styles.results}
              style={{ flexBasis: `${resultsHeight}%` }}
            >
              <div
                className={styles.resultsResizeHandle}
                onPointerDown={startResultsResize}
                role="separator"
                aria-label="Resize results panel"
                aria-orientation="horizontal"
                aria-valuemin={12}
                aria-valuemax={88}
                aria-valuenow={Math.round(resultsHeight)}
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "ArrowUp") {
                    event.preventDefault();
                    setResultsHeight((height) => Math.min(88, height + 3));
                  } else if (event.key === "ArrowDown") {
                    event.preventDefault();
                    setResultsHeight((height) => Math.max(12, height - 3));
                  }
                }}
                title="Drag to resize results panel; use arrow keys when focused"
              >
                <span />
              </div>

              <div className={styles.resultsHeader}>

                <div className={styles.resultTabs}>

                  <button

                    className={resultMode === "table" && resultView !== "chart" ? styles.resultTabActive : styles.resultTab}

                    onClick={() => { setResultMode("table"); setResultView("table"); }}

                    type="button"

                  >

                    Results

                  </button>

                  <button

                    className={resultMode === "output" ? styles.resultTabActive : styles.resultTab}

                    onClick={() => setResultMode("output")}

                    type="button"

                  >

                    Output

                  </button>

                  {activeTab?.kind === "python" && workspaceResults[activeTabId]?.mlLeaderboard && (
                    <button
                      className={resultMode === "ml" ? styles.resultTabActive : styles.resultTab}
                      onClick={() => setResultMode("ml")}
                      type="button"
                    >
                      ML Models
                    </button>
                  )}

                  <button

                    className={resultMode !== "output" && resultView === "chart" ? styles.resultTabActive : styles.resultTab}

                    onClick={() => { setResultMode("table"); setResultView("chart"); }}

                    type="button"

                  >

                    Chart

                  </button>

                </div>

                <div className={styles.resultActions}>

                  {resultMode === "table" && resultView !== "chart" && (
                    <span className={styles.resultSummary}>
                      {resultRows.length.toLocaleString()} rows
                      {elapsedMs !== null ? ` \u00b7 ${elapsedMs.toLocaleString()} ms` : " \u00b7 Not run"}
                    </span>
                  )}
                  {resultMode === "output" && elapsedMs !== null && (
                    <span className={styles.resultSummary}>{elapsedMs.toLocaleString()} ms</span>
                  )}
                  {resultMode === "table" && resultView === "chart" && (
                    <span className={styles.resultSummary}>
                      {resultRows.length.toLocaleString()} rows
                      {elapsedMs !== null ? ` \u00b7 ${elapsedMs.toLocaleString()} ms` : " \u00b7 Not run"}
                    </span>
                  )}

                  <button
                    ref={resultExportTriggerRef}
                    type="button"
                    title="Export the current query results"
                    aria-haspopup="menu"
                    aria-expanded={isResultExportOpen}
                    onClick={() => {
                      setIsResultExportOpen((open) => !open);
                      setIsMoreExportOpen(false);
                    }}
                    style={{
                      display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 7,
                      minHeight: 28, padding: "0 10px", border: "1px solid var(--border, #3a4540)",
                      borderRadius: 6, color: "var(--text, #e8eee9)", background: "var(--surface, #252b27)",
                      fontSize: 11, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap",
                    }}
                  >
                    Export <ChevronDown size={13} aria-hidden="true" />
                  </button>

                  {isResultExportOpen && typeof document !== "undefined" && createPortal(
                    <div
                      ref={resultExportMenuRef}
                      className="resultExportMenuPortal"
                      role="menu"
                      aria-label="Export query results"
                      style={{
                        position: "fixed", top: resultExportPosition.top, left: resultExportPosition.left,
                        zIndex: 2147483000, display: "flex", flexDirection: "column",
                        width: 284, maxWidth: "calc(100vw - 16px)", maxHeight: resultExportPosition.maxHeight, overflowY: "auto",
                        overflowX: "hidden", overscrollBehavior: "contain", scrollbarWidth: "thin",
                        scrollbarColor: "#59645d #252b27", scrollbarGutter: "stable",
                        boxSizing: "border-box", padding: 8, border: "1px solid var(--border, #39433d)",
                        borderRadius: 10, background: "var(--panel-raised, #252b27)",
                        boxShadow: "0 16px 38px rgba(0,0,0,.48)",
                      }}
                    >
                      <style>{`
                        .resultExportMenuPortal::-webkit-scrollbar { width: 7px; }
                        .resultExportMenuPortal::-webkit-scrollbar-track { background: #252b27; border-radius: 8px; }
                        .resultExportMenuPortal::-webkit-scrollbar-thumb { background: #59645d; border: 2px solid #252b27; border-radius: 8px; }
                        .resultExportMenuPortal::-webkit-scrollbar-thumb:hover { background: #758078; }
                      `}</style>
                      <div style={{
                        display: "flex", alignItems: "center", gap: 8, padding: "3px 8px 7px",
                        color: "var(--muted, #9aa59e)", fontSize: 9, fontWeight: 700,
                        letterSpacing: ".09em", textTransform: "uppercase",
                      }}><Copy size={11} aria-hidden="true" /> Copy results</div>
                      {[
                        { label: "Copy as Markdown", shortcut: "Ctrl M", icon: Copy, action: () => copyResultToClipboard(resultToMarkdown()) },
                        { label: "Copy as JSON", shortcut: "Ctrl J", icon: Copy, action: () => copyResultToClipboard(JSON.stringify(resultRows, null, 2)) },
                        { label: "Copy as CSV", shortcut: "Ctrl C", icon: Copy, action: () => copyResultToClipboard(resultToCsv()) },
                      ].map((item) => {
                        const ItemIcon = item.icon;
                        return (
                          <button
                            key={item.label}
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              item.action();
                              setIsResultExportOpen(false);
                              setIsMoreExportOpen(false);
                            }}
                            style={{
                              display: "flex", alignItems: "center", gap: 10, width: "100%", minHeight: 34,
                              flex: "0 0 auto", padding: "0 9px", border: 0, borderRadius: 6,
                              color: "var(--text, #d9dfdb)", background: "transparent",
                              textAlign: "left", font: "inherit", fontSize: 11.5, cursor: "pointer",
                              whiteSpace: "nowrap",
                            }}
                            onMouseEnter={(event) => { event.currentTarget.style.background = "var(--panel-hover, #303833)"; }}
                            onMouseLeave={(event) => { event.currentTarget.style.background = "transparent"; }}
                          >
                            <ItemIcon size={14} strokeWidth={1.7} aria-hidden="true" />
                            <span style={{ flex: 1, minWidth: 0, whiteSpace: "nowrap" }}>{item.label}</span>
                            <span style={{
                              flex: "0 0 auto", padding: "3px 6px", border: "1px solid var(--border, #3a423e)",
                              borderRadius: 5, color: "var(--muted, #a0aaa3)", fontSize: 9, lineHeight: 1.1,
                              background: "rgba(255,255,255,.025)", whiteSpace: "nowrap",
                            }}>{item.shortcut}</span>
                          </button>
                        );
                      })}

                      <div style={{ height: 1, flex: "0 0 auto", margin: "8px 3px 8px", background: "var(--border, #39433d)" }} />
                      <div style={{
                        display: "flex", alignItems: "center", gap: 8, padding: "2px 8px 7px",
                        color: "var(--muted, #9aa59e)", fontSize: 9, fontWeight: 700,
                        letterSpacing: ".09em", textTransform: "uppercase",
                      }}><Download size={11} aria-hidden="true" /> Download files</div>
                      {[
                        { label: "Download CSV", shortcut: "Ctrl D", action: exportResultsCsv },
                        { label: "Download Excel (.xlsx)", shortcut: "Ctrl Shift E", action: exportResultsExcel },
                        { label: "Download JSON (.json)", shortcut: "Ctrl Shift J", action: exportResultsJson },
                        { label: "Download Markdown (.md)", shortcut: "Ctrl Shift M", action: exportResultsMarkdown },
                        { label: "Download TSV (.tsv)", shortcut: "Ctrl Shift T", action: exportResultsTsv },
                        { label: "Download SQL INSERT (.sql)", shortcut: "Ctrl Shift S", action: exportResultsSql },
                      ].map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            item.action();
                            setIsResultExportOpen(false);
                            setIsMoreExportOpen(false);
                          }}
                          style={{
                            display: "flex", alignItems: "center", gap: 10, width: "100%", minHeight: 34,
                            flex: "0 0 auto", padding: "0 9px", border: 0, borderRadius: 6,
                            color: "var(--text, #d9dfdb)", background: "transparent",
                            textAlign: "left", font: "inherit", fontSize: 11.5, cursor: "pointer",
                            whiteSpace: "nowrap",
                          }}
                          onMouseEnter={(event) => { event.currentTarget.style.background = "var(--panel-hover, #303833)"; }}
                          onMouseLeave={(event) => { event.currentTarget.style.background = "transparent"; }}
                        >
                          <Download size={14} strokeWidth={1.7} aria-hidden="true" />
                          <span style={{ flex: 1, minWidth: 0, whiteSpace: "nowrap" }}>{item.label}</span>
                          <span style={{
                            flex: "0 0 auto", padding: "3px 6px", border: "1px solid var(--border, #3a423e)",
                            borderRadius: 5, color: "var(--muted, #a0aaa3)", fontSize: 9, lineHeight: 1.1,
                            background: "rgba(255,255,255,.025)", whiteSpace: "nowrap",
                          }}>{item.shortcut}</span>
                        </button>
                      ))}
                    </div>,
                    document.body,
                  )}

                  <button

                    className={styles.resultViewButton}

                    onClick={() => {

                      setResultRows([]);

                      setResultColumns([]);

                      setResultTotalRows(0);

                      setResultSort(null);

                      setOutput("");

                      setEngineError("");

                      setElapsedMs(null);

                      saveWorkspaceResult(activeTabId, {

                        ...EMPTY_WORKSPACE_RESULT,

                      });

                    }}

                    type="button"

                  >

                    Clear

                  </button>

                </div>

              </div>

              {engineError && (

                <div className={styles.errorOutput}>

                  <pre>{engineError}</pre>

                  {sqlErrorDetails && (
                    <details style={{ marginTop: 8, color: "var(--dock-text-muted, #aebbb2)", fontSize: 11 }}>
                      <summary style={{ cursor: "pointer", userSelect: "none" }}>Technical details</summary>
                      <pre style={{ marginTop: 6, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{sqlErrorDetails}</pre>
                    </details>
                  )}

                  <button onClick={() => { setEngineError(""); setSqlErrorDetails(""); editorViewRef.current?.dispatch({ effects: setSqlErrorLineEffect.of(null) }); }} type="button" aria-label="Dismiss error">

                    <X size={14} aria-hidden="true" />

                  </button>

                </div>

              )}

              <pre className={styles.consoleOutput} hidden={resultMode !== "output"}>
                {output || "No output yet. Run your code to see output here."}
              </pre>

              {resultMode === "ml" && workspaceResults[activeTabId]?.mlLeaderboard && (() => {
                const leaderboard = workspaceResults[activeTabId].mlLeaderboard!;
                const metricColumns = leaderboard.task === "classification"
                  ? [
                      { key: "accuracy", label: "Accuracy" },
                      { key: "precision", label: "Precision" },
                      { key: "recall", label: "Recall" },
                      { key: "f1", label: "F1 score" },
                    ]
                  : [
                      { key: "mae", label: "MAE" },
                      { key: "rmse", label: "RMSE" },
                      { key: "r2", label: "R²" },
                    ];
                const successfulRows = leaderboard.rows.filter((row) => row.status === "Success");
                const bestMetric = leaderboard.task === "classification" ? "f1" : "r2";
                const bestRow = successfulRows.find((row) => typeof row[bestMetric] === "number");
                const formatMetric = (value: unknown) => {
                  if (typeof value !== "number" || !Number.isFinite(value)) return "—";
                  return value.toLocaleString(undefined, { maximumFractionDigits: 4 });
                };
                return (
                  <div style={{ padding: "14px 16px", overflow: "auto", color: "var(--text, #e6eee8)" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 12, flexWrap: "wrap" }}>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 700 }}>Model leaderboard</div>
                        <div style={{ marginTop: 3, fontSize: 10, color: "var(--muted, #9aa59e)" }}>
                          {leaderboard.task === "classification" ? "Classification · ranked by F1 score" : "Regression · ranked by R²"}
                        </div>
                      </div>
                      <span style={{ fontSize: 10, color: "#8ed5aa", border: "1px solid rgba(41,183,122,.35)", borderRadius: 5, padding: "4px 7px" }}>
                        {successfulRows.length} successful · {leaderboard.rows.length - successfulRows.length} failed
                      </span>
                    </div>
                    {bestRow && (
                      <div style={{ display: "flex", alignItems: "center", gap: 9, padding: "10px 12px", marginBottom: 12, border: "1px solid rgba(41,183,122,.35)", borderRadius: 7, background: "rgba(41,183,122,.08)" }}>
                        <span style={{ color: "#8ed5aa", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em" }}>Best model</span>
                        <strong style={{ fontSize: 12 }}>{String(bestRow.model ?? "Unnamed model")}</strong>
                        <span style={{ marginLeft: "auto", fontSize: 11, fontVariantNumeric: "tabular-nums" }}>{formatMetric(bestRow[bestMetric])} {bestMetric.toUpperCase()}</span>
                      </div>
                    )}
                    <div style={{ minWidth: 520, overflowX: "auto", border: "1px solid var(--border, #39433d)", borderRadius: 7 }}>
                      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11, textAlign: "left" }}>
                        <thead>
                          <tr style={{ background: "var(--surface, #252b27)", color: "var(--muted, #aab4ad)" }}>
                            <th style={{ padding: "9px 10px", fontWeight: 650 }}>Rank / Model</th>
                            {metricColumns.map((metric) => <th key={metric.key} style={{ padding: "9px 10px", fontWeight: 650 }}>{metric.label}</th>)}
                            <th style={{ padding: "9px 10px", fontWeight: 650 }}>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {leaderboard.rows.map((row, index) => {
                            const isBest = bestRow === row;
                            const failed = row.status !== "Success";
                            return (
                              <tr key={`${String(row.model ?? "model")}-${index}`} style={{ borderTop: "1px solid var(--border, #343d37)", background: isBest ? "rgba(41,183,122,.07)" : "transparent" }}>
                                <td style={{ padding: "10px", fontWeight: 600, whiteSpace: "nowrap" }}>
                                  <span style={{ color: isBest ? "#8ed5aa" : "var(--muted, #9aa59e)", marginRight: 7 }}>#{index + 1}</span>
                                  {String(row.model ?? "Unnamed model")}
                                  {isBest && <span style={{ marginLeft: 7, color: "#8ed5aa", fontSize: 9 }}>BEST</span>}
                                  {failed && typeof row.error === "string" && <div style={{ marginTop: 4, maxWidth: 260, color: "#d99a8f", fontSize: 10, whiteSpace: "normal" }}>{row.error}</div>}
                                </td>
                                {metricColumns.map((metric) => <td key={metric.key} style={{ padding: "10px", fontVariantNumeric: "tabular-nums", color: failed ? "var(--muted, #77827a)" : "var(--text, #e6eee8)" }}>{formatMetric(row[metric.key])}</td>)}
                                <td style={{ padding: "10px", color: failed ? "#d99a8f" : "#8ed5aa" }}>{String(row.status ?? "Unknown")}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                    {Object.keys(leaderboard.errors).length > 0 && (
                      <details style={{ marginTop: 12, fontSize: 10, color: "var(--muted, #9aa59e)" }}>
                        <summary style={{ cursor: "pointer" }}>View model training errors ({Object.keys(leaderboard.errors).length})</summary>
                        {Object.entries(leaderboard.errors).map(([name, message]) => (
                          <div key={name} style={{ marginTop: 7 }}><strong>{name}:</strong> {message}</div>
                        ))}
                      </details>
                    )}
                  </div>
                );
              })()}

                {activeTab?.kind === "python" && resultMode === "output" && (
                  <div className={styles.pythonChartsViewport}>
                    {(workspaceResults[activeTabId]?.chartImages ??
                      (workspaceResults[activeTabId]?.chartImage
                        ? [workspaceResults[activeTabId]!.chartImage!]
                        : [])).map((chartImage, index, charts) => (
                      <article
                        className={styles.pythonChartCard}
                        key={`${activeTabId}-python-chart-${index}`}
                      >
                        {charts.length > 1 && (
                          <div className={styles.pythonChartLabel}>
                            Chart {index + 1} of {charts.length}
                          </div>
                        )}
                        <img
                          className={styles.pythonChartImage}
                          src={`data:image/png;base64,${chartImage}`}
                          alt={`Python-generated Matplotlib chart ${index + 1}`}
                        />
                      </article>
                    ))}
                  </div>
                )}

                <div className={styles.chartPanel} hidden={resultMode === "output" || resultView !== "chart"}>
                  <div className={styles.chartControls}>
                    <label>Category
                      <select value={chartColumn} onChange={(event) => setChartColumn(event.target.value)}>
                        <option value="">Select a column</option>
                        {columns.map((column) => <option key={column} value={column}>{column}</option>)}
                      </select>
                    </label>
                    <label>Value
                      <select value={chartValueColumn} onChange={(event) => {
                        const value = event.target.value;
                        setChartValueColumn(value);
                        setChartAggregation(value ? "average" : "count");
                      }}>
                        <option value="">Count rows (no numeric value)</option>
                        {numericColumns.map((column) => <option key={column} value={column}>{column}</option>)}
                      </select>
                    </label>
                    <label>Aggregation
                      <select value={chartAggregation} onChange={(event) => setChartAggregation(event.target.value as typeof chartAggregation)}>
                        <option value="sum" disabled={!chartValueColumn}>Sum</option><option value="average" disabled={!chartValueColumn}>Average</option>
                        <option value="count">Count</option><option value="min" disabled={!chartValueColumn}>Min</option>
                        <option value="max" disabled={!chartValueColumn}>Max</option><option value="median" disabled={!chartValueColumn}>Median</option>
                      </select>
                    </label>
                    <label>Chart type
                      <select value={chartType} onChange={(event) => setChartType(event.target.value as typeof chartType)}>
                        <option value="bar">Horizontal bars</option><option value="column">Vertical bars</option>
                        <option value="line">Line</option><option value="pie">Pie</option>
                      </select>
                    </label>
                    <label>Sort
                      <select value={chartSort} onChange={(event) => setChartSort(event.target.value as typeof chartSort)}>
                        <option value="value-desc">Value: high to low</option><option value="value-asc">Value: low to high</option>
                        <option value="label-asc">Label: A to Z</option><option value="label-desc">Label: Z to A</option>
                      </select>
                    </label>
                    <label>Top N
                      <select value={chartTopN} onChange={(event) => setChartTopN(event.target.value)}>
                        <option value="5">5 + Other</option><option value="10">10 + Other</option>
                        <option value="20">20 + Other</option><option value="30">30 + Other</option><option value="100">All (up to 100)</option>
                      </select>
                    </label>
                    <button className={styles.chartExportButton} type="button" onClick={exportChartPng} disabled={!chartData.length}>Export PNG</button>
                  </div>
                  {chartColumn && chartData.length ? (
                    chartType === "pie" ? (
                      <div className={styles.pieLayout}>
                        <div className={styles.pieChart} style={{ background: `conic-gradient(${chartData.map((item, index) => {
                          const total = chartData.reduce((sum, entry) => sum + Math.max(0, entry.value), 0) || 1;
                          const start = chartData.slice(0, index).reduce((sum, entry) => sum + Math.max(0, entry.value), 0) / total * 100;
                          const end = start + Math.max(0, item.value) / total * 100;
                          const colors = ["#29b77a", "#4da3ff", "#d6a85f", "#b78cff", "#e879a9", "#61c4c7", "#f08060", "#a3c96b"];
                          return `${colors[index % colors.length]} ${start}% ${end}%`;
                        }).join(", ")})` }} />
                        <div className={styles.pieLegend}>
                          {chartData.map((item, index) => <div className={styles.pieLegendItem} key={`${item.label}-${index}`} title={`${chartColumn}: ${item.label} \u00b7 ${chartAggregation}: ${formatChartValue(item.value, chartAggregation)}`}>
                            <i style={{ background: ["#29b77a", "#4da3ff", "#d6a85f", "#b78cff", "#e879a9", "#61c4c7", "#f08060", "#a3c96b"][index % 8] }} />
                            <span title={item.label}>{item.label}</span><b>{formatChartValue(item.value, chartAggregation)}</b>
                          </div>)}
                        </div>
                      </div>
                    ) : chartType === "column" ? (
                      <div className={styles.chartPlot} role="img" aria-label={`${chartAggregation} ${chartValueColumn || "rows"} by ${chartColumn}`}>
                        <div className={styles.chartYAxisTitle}>{chartAggregation === "average" ? "Average" : chartAggregation[0].toUpperCase() + chartAggregation.slice(1)} {chartValueColumn || "rows"}</div>
                        <div className={styles.chartYAxisTicks} aria-hidden="true">
                          {[5, 4, 3, 2, 1, 0].map((tick) => <span key={tick}>{formatChartValue(Math.max(1, ...chartData.map((item) => item.value)) * tick / 5, chartAggregation)}</span>)}
                        </div>
                        <div className={styles.chartPlotMain}>
                          <div className={styles.chartGrid} aria-hidden="true">{[0,1,2,3,4,5].map((tick) => <i key={tick} />)}</div>
                          <div className={styles.columnChart}>
                            {chartData.map((item, index) => {
                              const max = Math.max(1, ...chartData.map((entry) => entry.value));
                              const height = Math.max(item.value > 0 ? 1 : 0, item.value / max * 100);
                              return <div className={styles.columnChartItem} key={`${item.label}-${index}`} title={`${chartColumn}: ${item.label}
${chartAggregation} ${chartValueColumn || "rows"}: ${formatChartValue(item.value, chartAggregation)}
Rows: ${item.count}`}>
                                <b>{formatChartValue(item.value, chartAggregation)}</b><div className={styles.columnChartTrack}><i style={{ height: `${height}%` }} /></div>
                                <span title={item.label}>{item.label}</span>
                              </div>;
                            })}
                          </div>
                        </div>
                        <div className={styles.chartXAxisTitle}>{chartColumn}</div>
                      </div>
                    ) : chartType === "line" ? (
                      <div className={styles.lineChartWrap}>
                        <svg className={styles.lineChart} viewBox="0 0 800 260" role="img" aria-label={`Line chart of ${chartValueColumn || "row count"} by ${chartColumn}`} preserveAspectRatio="none">
                          {[0, 1, 2, 3, 4, 5].map((tick) => <g key={tick}><line x1="58" x2="785" y1={20 + tick * 40} y2={20 + tick * 40} className={styles.chartGridLine} /><text x="50" y={24 + tick * 40} textAnchor="end" className={styles.chartAxisText}>{formatChartValue(Math.max(1, ...chartData.map((entry) => entry.value)) * (5-tick) / 5, chartAggregation)}</text></g>)}
                          <polyline className={styles.chartLine} points={chartData.map((item, index) => {
                            const max = Math.max(1, ...chartData.map((entry) => entry.value));
                            const x = chartData.length <= 1 ? 420 : 62 + index * (720 / (chartData.length - 1));
                            return `${x},${220 - item.value / max * 190}`;
                          }).join(" ")} />
                          {chartData.map((item, index) => {
                            const max = Math.max(1, ...chartData.map((entry) => entry.value));
                            const x = chartData.length <= 1 ? 420 : 62 + index * (720 / (chartData.length - 1));
                            return <circle key={`${item.label}-${index}`} cx={x} cy={220 - item.value / max * 190} r="4" className={styles.chartPoint}><title>{`${chartColumn}: ${item.label}; ${chartAggregation}: ${formatChartValue(item.value, chartAggregation)}`}</title></circle>;
                          })}
                        </svg>
                        <div className={styles.lineLabels}>{chartData.map((item, index) => <span key={`${item.label}-${index}`} title={item.label}>{item.label}</span>)}</div>
                        <div className={styles.chartXAxisTitle}>{chartColumn}</div>
                      </div>
                    ) : (
                      <div className={styles.chartBars}>
                        {chartData.map((item, index) => {
                          const max = Math.max(1, ...chartData.map((entry) => Math.abs(entry.value)));
                          const width = Math.max(0, Math.abs(item.value) / max * 100);
                          return <div className={styles.chartBarRow} key={`${item.label}-${index}`} title={`${chartColumn}: ${item.label}; ${chartAggregation} ${chartValueColumn || "rows"}: ${formatChartValue(item.value, chartAggregation)}; Rows: ${item.count}`}>
                            <span title={item.label}>{item.label}</span><div><i style={{ width: `${width}%` }} /></div><b>{formatChartValue(item.value, chartAggregation)}</b>
                          </div>;
                        })}
                      </div>
                    )
                  ) : <div className={styles.chartEmpty}>Run a query with rows, then choose a category to build a chart.</div>}
                </div>

                <div className={styles.tableViewport} hidden={resultMode === "output" || resultView === "chart"}>
                  {resultTotalRows > resultRows.length && (
                    <div style={{ position: "sticky", left: 0, display: "flex", alignItems: "center", gap: 6, minHeight: 26, padding: "0 10px", color: "#c7d3ca", background: "#252d28", borderBottom: "1px solid #39463d", fontSize: 10.5 }}>
                      <span>Showing {resultRows.length.toLocaleString()} of {resultTotalRows.toLocaleString()} rows</span>
                      <span style={{ color: "#a8b6ab" }}>Â· Increase the Rows limit to view more results.</span>
                    </div>
                  )}
                  <table className={styles.resultTable} style={{ tableLayout: "fixed" }}>
                    <colgroup>
                      <col style={{ width: 30 }} />
                      {columns.map((column) => <col key={column} style={{ width: resultColumnWidths[column] ? `${resultColumnWidths[column]}px` : "180px" }} />)}
                    </colgroup>
                    <thead>
                      <tr>
                        <th aria-label="Row actions" style={{ position: "sticky", top: 0, width: 30, minWidth: 30, maxWidth: 30, padding: 0 }} />
                        {columns.map((column) => (
                          <th key={column} aria-sort={resultSort?.column === column ? (resultSort.direction === "asc" ? "ascending" : "descending") : "none"} style={{ position: "sticky", top: 0, width: resultColumnWidths[column] ?? 180, minWidth: 80, maxWidth: 720, paddingRight: 18 }}>
                            <button type="button" onClick={() => setResultSort((current) => current?.column === column ? { column, direction: current.direction === "asc" ? "desc" : "asc" } : { column, direction: "asc" })} title={`Sort by ${column}`} style={{ display: "inline-flex", alignItems: "center", gap: 5, maxWidth: "100%", padding: 0, border: 0, color: "inherit", background: "transparent", font: "inherit", cursor: "pointer", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                              <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{column}</span>
                              <span aria-hidden="true" style={{ color: resultSort?.column === column ? "#8bcf9b" : "#77827a", fontSize: 9 }}>{resultSort?.column === column ? (resultSort.direction === "asc" ? "â–²" : "â–¼") : "â†•"}</span>
                            </button>
                            <span role="separator" aria-orientation="vertical" aria-label={`Resize ${column} column`} title="Drag to resize column" onMouseDown={(event) => beginResultColumnResize(event, column)} onKeyDown={(event) => { if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); setResultColumnWidths((current) => ({ ...current, [column]: Math.max(80, Math.min(720, (current[column] ?? 180) + (event.key === "ArrowRight" ? 12 : -12))) })); } }} tabIndex={0} style={{ position: "absolute", top: 0, right: 0, width: 7, height: "100%", cursor: "col-resize", touchAction: "none" }} />
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sortedResultRows.map((row, index) => (
                        <tr key={index}>
                          <td style={{ width: 30, minWidth: 30, maxWidth: 30, padding: "0 5px", textAlign: "center" }}>
                            <button type="button" aria-label={`Copy row ${index + 1}`} title="Copy entire row (tab-separated)" onClick={() => copyResultRow(row)} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 18, height: 18, padding: 0, border: "1px solid #46534a", borderRadius: 4, color: "#c8d7cc", background: "#29332c", opacity: 0.55, cursor: "pointer" }} onMouseEnter={(event) => { event.currentTarget.style.opacity = "1"; }} onMouseLeave={(event) => { event.currentTarget.style.opacity = "0.55"; }}><Copy size={10} aria-hidden="true" /></button>
                          </td>
                          {columns.map((column) => (
                            <td key={column} title={`${displayValue(row[column])} Â· Click copy to copy cell`} style={{ position: "relative", width: resultColumnWidths[column] ?? 180, maxWidth: resultColumnWidths[column] ?? 180, paddingRight: 30 }}>
                              <span style={{ display: "block", overflow: "hidden", textOverflow: "ellipsis" }}>{displayValue(row[column])}</span>
                              <button type="button" aria-label={`Copy ${column} value from row ${index + 1}`} title="Copy cell" onClick={() => void copyResultText(displayValue(row[column]))} style={{ position: "absolute", top: 2, right: 4, display: "inline-flex", alignItems: "center", justifyContent: "center", width: 18, height: 18, padding: 0, border: "1px solid #46534a", borderRadius: 4, color: "#c8d7cc", background: "#29332c", opacity: 0.55, cursor: "pointer" }} onMouseEnter={(event) => { event.currentTarget.style.opacity = "1"; }} onMouseLeave={(event) => { event.currentTarget.style.opacity = "0.55"; }}><Copy size={10} aria-hidden="true" /></button>
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className={styles.emptyResults} hidden={resultMode === "output" || resultView === "chart" || resultRows.length > 0}>

                  <strong>No results yet</strong>

                  <span>Run a SQL query or Python notebook to display results.</span>

                </div>

            </section>

            )}

          </div>

        </section>

      </div>

      {datasetContextMenu && typeof document !== "undefined" && createPortal(
        (() => {
          const contextDataset = datasets.find((dataset) => dataset.id === datasetContextMenu.datasetId);
          if (!contextDataset) return null;

          const menuItemStyle: React.CSSProperties = {
            display: "flex",
            alignItems: "center",
            gap: 9,
            width: "100%",
            minHeight: 36,
            padding: "7px 11px",
            border: 0,
            borderRadius: 5,
            background: "transparent",
            color: "#d9e2dc",
            font: "inherit",
            fontSize: 12,
            textAlign: "left",
            cursor: "pointer",
          };

          return (
            <div
              ref={datasetContextMenuRef}
              role="menu"
              aria-label={`Actions for ${datasetDisplayNames.get(contextDataset.id) ?? contextDataset.name}`}
              onContextMenu={(event) => event.preventDefault()}
              style={{
                position: "fixed",
                top: datasetContextMenu.y,
                left: datasetContextMenu.x,
                zIndex: 10000,
                width: 220,
                padding: 5,
                border: "1px solid #39483e",
                borderRadius: 8,
                background: "#202722",
                boxShadow: "0 12px 32px rgba(0, 0, 0, 0.38)",
                color: "#d9e2dc",
              }}
            >
              <div style={{ padding: "7px 10px 8px", color: "#91a297", fontSize: 10, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {datasetDisplayNames.get(contextDataset.id) ?? contextDataset.name}
              </div>
              <div style={{ height: 1, margin: "0 5px 5px", background: "#354239" }} />
              <button
                type="button"
                role="menuitem"
                style={menuItemStyle}
                onClick={() => {
                  openDataset(contextDataset);
                  setDatasetContextMenu(null);
                }}
                onMouseEnter={(event) => { event.currentTarget.style.background = "#2c3930"; }}
                onMouseLeave={(event) => { event.currentTarget.style.background = "transparent"; }}
              >
                <Eye size={14} aria-hidden="true" /> Open dataset
              </button>
              <button
                type="button"
                role="menuitem"
                style={menuItemStyle}
                onClick={() => {
                  openDatasetQuery(contextDataset);
                  setDatasetContextMenu(null);
                }}
                onMouseEnter={(event) => { event.currentTarget.style.background = "#2c3930"; }}
                onMouseLeave={(event) => { event.currentTarget.style.background = "transparent"; }}
              >
                <Columns3 size={14} aria-hidden="true" /> Open SQL query
              </button>
              <button
                type="button"
                role="menuitem"
                style={menuItemStyle}
                onClick={() => {
                  renameDataset(contextDataset);
                  setDatasetContextMenu(null);
                }}
                onMouseEnter={(event) => { event.currentTarget.style.background = "#2c3930"; }}
                onMouseLeave={(event) => { event.currentTarget.style.background = "transparent"; }}
              >
                <Pencil size={14} aria-hidden="true" /> Rename
              </button>
              <button
                type="button"
                role="menuitem"
                style={menuItemStyle}
                onClick={() => {
                  setDatasetContextMenu(null);
                  removeDatasetFromExplorer(contextDataset);
                }}
                onMouseEnter={(event) => { event.currentTarget.style.background = "#3b2b2b"; }}
                onMouseLeave={(event) => { event.currentTarget.style.background = "transparent"; }}
              >
                <X size={14} aria-hidden="true" /> Remove
              </button>
              <div style={{ height: 1, margin: "5px 5px", background: "#354239" }} />
              <button
                type="button"
                role="menuitem"
                style={menuItemStyle}
                onClick={() => { void copyDatasetTableName(contextDataset); }}
                onMouseEnter={(event) => { event.currentTarget.style.background = "#2c3930"; }}
                onMouseLeave={(event) => { event.currentTarget.style.background = "transparent"; }}
              >
                <Copy size={14} aria-hidden="true" /> Copy table name
              </button>
            </div>
          );
        })(),
        document.body,
      )}

      <footer className={styles.statusbar}>
        <div className={styles.statusLeft}>
          <span className={styles.statusDot} />
          <span>{isRunning ? "Executing" : "Ready"}</span>
          <div className={styles.statusEngineGroup} aria-label="Execution engine status">
            <div className={`${styles.engineStatus} ${sqlEngineError ? styles.error : isEngineReady ? styles.ready : ""}`} title={sqlEngineError || (isEngineReady ? "SQL engine ready" : "SQL engine is loading")}>
              <span />
              <span className={styles.engineStatusLabel}>SQL {sqlEngineError ? "error" : isEngineReady ? "ready" : "loading"}</span>
            </div>
            <span className={styles.statusEngineSeparator}>&middot;</span>
            <div className={`${styles.engineStatus} ${pythonEngineError ? styles.error : pythonReady ? styles.ready : ""}`} title={pythonEngineError || (pythonReady ? "Python engine ready" : "Python loads when you first run a notebook")}>
              <span />
              <span className={styles.engineStatusLabel}>Python {pythonEngineError ? "error" : pythonReady ? "ready" : "on demand"}</span>
            </div>
          </div>
        </div>
        <div className={styles.statusRight}>
          <span>Dataset {allRows.length.toLocaleString()} &times; {(selectedDataset?.columns.length ?? 0).toLocaleString()}</span>
          <span>Result {resultRows.length.toLocaleString()} rows</span>
        </div>
      </footer>

    </main>

  );

}













