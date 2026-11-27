"use client";

import { useMemo, useState } from "react";

import {

  Activity,

  BarChart3,

  CheckCircle2,

  ChevronDown,

  Database,

  Hash,

  Layers3,

  RefreshCw,

  Search,

  Table2,

  TrendingUp,

  AlertCircle,

} from "lucide-react";

type DataRow = Record<string, unknown>;

interface EDAWorkspaceProps {

  datasetName: string;

  rows: DataRow[];

  columns?: string[];

  onRefresh?: () => void;

}

type ColumnProfile = {

  name: string;

  type: "Numeric" | "Categorical" | "Date" | "Boolean" | "Empty";

  total: number;

  missing: number;

  present: number;

  unique: number;

  completeness: number;

  numericValues: number[];

  topValues: Array<{ value: string; count: number; percentage: number }>;

  mean: number | null;

  median: number | null;

  std: number | null;

  min: number | null;

  max: number | null;

  q1: number | null;

  q3: number | null;

};

const COLORS = {

  background: "#171c19",

  surface: "#1d2420",

  surfaceAlt: "#222b25",

  border: "#344139",

  text: "#e6eee8",

  muted: "#94a198",

  accent: "#72c58b",

  accentSoft: "rgba(114,197,139,0.12)",

  warning: "#e2b66f",

  danger: "#df8c83",

};

const panelStyle: React.CSSProperties = {

  background: COLORS.surface,

  border: `1px solid ${COLORS.border}`,

  borderRadius: 9,

  minWidth: 0,

};

const headingStyle: React.CSSProperties = {

  color: COLORS.text,

  fontSize: 12,

  fontWeight: 700,

  margin: 0,

};

const mutedStyle: React.CSSProperties = {

  color: COLORS.muted,

  fontSize: 10,

};

function isMissing(value: unknown): boolean {

  return (

    value === null ||

    value === undefined ||

    (typeof value === "number" && !Number.isFinite(value)) ||

    (typeof value === "string" && value.trim() === "")

  );

}

function isNumericValue(value: unknown): value is number {

  return typeof value === "number" && Number.isFinite(value);

}

function median(values: number[]): number | null {

  if (!values.length) return null;

  const sorted = [...values].sort((a, b) => a - b);

  const middle = Math.floor(sorted.length / 2);

  return sorted.length % 2 === 0

    ? (sorted[middle - 1] + sorted[middle]) / 2

    : sorted[middle];

}

function percentile(values: number[], fraction: number): number | null {

  if (!values.length) return null;

  const sorted = [...values].sort((a, b) => a - b);

  const position = (sorted.length - 1) * fraction;

  const lower = Math.floor(position);

  const upper = Math.ceil(position);

  if (lower === upper) return sorted[lower];

  return (

    sorted[lower] * (upper - position) +

    sorted[upper] * (position - lower)

  );

}

function average(values: number[]): number | null {

  if (!values.length) return null;

  return values.reduce((sum, value) => sum + value, 0) / values.length;

}

function standardDeviation(values: number[]): number | null {

  if (values.length < 2) return null;

  const mean = average(values);

  if (mean === null) return null;

  const variance =

    values.reduce((sum, value) => sum + (value - mean) ** 2, 0) /

    (values.length - 1);

  return Math.sqrt(variance);

}

function formatNumber(value: number | null, digits = 2): string {

  if (value === null || !Number.isFinite(value)) return "—";

  return value.toLocaleString(undefined, {

    maximumFractionDigits: digits,

  });

}

function displayValue(value: unknown): string {

  if (isMissing(value)) return "Missing";

  if (typeof value === "object") {

    try {

      return JSON.stringify(value);

    } catch {

      return String(value);

    }

  }

  return String(value);

}

function getColumnType(values: unknown[]): ColumnProfile["type"] {

  const present = values.filter((value) => !isMissing(value));

  if (!present.length) return "Empty";

  if (present.every((value) => typeof value === "boolean")) {

    return "Boolean";

  }

  if (present.every(isNumericValue)) {

    return "Numeric";

  }

  const dateCount = present.filter((value) => {

    if (typeof value !== "string") return false;

    const looksLikeDate =

      /^\d{4}[-/]\d{1,2}[-/]\d{1,2}/.test(value) ||

      /^\d{1,2}[-/]\d{1,2}[-/]\d{2,4}/.test(value);

    return looksLikeDate && !Number.isNaN(Date.parse(value));

  }).length;

  if (dateCount === present.length) return "Date";

  return "Categorical";

}

function buildProfile(

  name: string,

  rows: DataRow[],

): ColumnProfile {

  const values = rows.map((row) => row[name]);

  const presentValues = values.filter((value) => !isMissing(value));

  const missing = values.length - presentValues.length;

  const type = getColumnType(values);

  const counts = new Map<string, number>();

  for (const value of presentValues) {

    const key = displayValue(value);

    counts.set(key, (counts.get(key) ?? 0) + 1);

  }

  const topValues = [...counts.entries()]

    .map(([value, count]) => ({

      value,

      count,

      percentage: presentValues.length

        ? (count / presentValues.length) * 100

        : 0,

    }))

    .sort((a, b) => b.count - a.count)

    .slice(0, 8);

  const numericValues =

    type === "Numeric"

      ? presentValues.filter(isNumericValue)

      : [];

  const sorted = [...numericValues].sort((a, b) => a - b);

  return {

    name,

    type,

    total: values.length,

    missing,

    present: presentValues.length,

    unique: counts.size,

    completeness: values.length

      ? (presentValues.length / values.length) * 100

      : 0,

    numericValues,

    topValues,

    mean: average(numericValues),

    median: median(numericValues),

    std: standardDeviation(numericValues),

    min: sorted.length ? sorted[0] : null,

    max: sorted.length ? sorted[sorted.length - 1] : null,

    q1: percentile(numericValues, 0.25),

    q3: percentile(numericValues, 0.75),

  };

}

function calculateCorrelation(

  left: number[],

  right: number[],

): number | null {

  const pairs: Array<[number, number]> = [];

  for (let index = 0; index < Math.min(left.length, right.length); index++) {

    if (

      Number.isFinite(left[index]) &&

      Number.isFinite(right[index])

    ) {

      pairs.push([left[index], right[index]]);

    }

  }

  if (pairs.length < 2) return null;

  const xMean =

    pairs.reduce((sum, pair) => sum + pair[0], 0) / pairs.length;

  const yMean =

    pairs.reduce((sum, pair) => sum + pair[1], 0) / pairs.length;

  let numerator = 0;

  let xDenominator = 0;

  let yDenominator = 0;

  for (const [x, y] of pairs) {

    const dx = x - xMean;

    const dy = y - yMean;

    numerator += dx * dy;

    xDenominator += dx * dx;

    yDenominator += dy * dy;

  }

  const denominator = Math.sqrt(xDenominator * yDenominator);

  if (!denominator) return null;

  return numerator / denominator;

}

function correlationColor(value: number | null): string {

  if (value === null) return "#303a33";

  const intensity = Math.abs(value);

  if (value >= 0) {

    return `rgba(75, 174, 112, ${0.12 + intensity * 0.65})`;

  }

  return `rgba(205, 113, 101, ${0.12 + intensity * 0.65})`;

}

function StatCard({

  label,

  value,

  detail,

  icon,

}: {

  label: string;

  value: string;

  detail: string;

  icon: React.ReactNode;

}) {

  return (

    <div

      style={{

        ...panelStyle,

        padding: "13px 14px",

        display: "flex",

        flexDirection: "column",

        gap: 10,

      }}

    >

      <div

        style={{

          display: "flex",

          alignItems: "center",

          justifyContent: "space-between",

          gap: 8,

        }}

      >

        <span style={mutedStyle}>{label}</span>

        <span style={{ color: COLORS.accent }}>{icon}</span>

      </div>

      <strong

        style={{

          color: COLORS.text,

          fontSize: 22,

          fontWeight: 700,

          lineHeight: 1.1,

          fontVariantNumeric: "tabular-nums",

        }}

      >

        {value}

      </strong>

      <span style={{ ...mutedStyle, fontSize: 9 }}>{detail}</span>

    </div>

  );

}

export default function EDAWorkspace({

  datasetName,

  rows,

  columns: suppliedColumns,

  onRefresh,

}: EDAWorkspaceProps) {

  const [selectedColumn, setSelectedColumn] = useState("");

  const [search, setSearch] = useState("");

  const [activeSection, setActiveSection] = useState<

    "profile" | "statistics" | "correlation"

  >("profile");

  const safeRows = Array.isArray(rows) ? rows : [];

  const columns = useMemo(() => {

    if (suppliedColumns?.length) return suppliedColumns;

    const discovered = new Set<string>();

    for (const row of safeRows) {

      if (row && typeof row === "object") {

        Object.keys(row).forEach((key) => discovered.add(key));

      }

    }

    return [...discovered];

  }, [safeRows, suppliedColumns]);

  const profiles = useMemo(

    () => columns.map((column) => buildProfile(column, safeRows)),

    [columns, safeRows],

  );

  const numericProfiles = profiles.filter(

    (profile) => profile.type === "Numeric",

  );

  const categoricalProfiles = profiles.filter(

    (profile) =>

      profile.type === "Categorical" ||

      profile.type === "Boolean",

  );

  const totalMissing = profiles.reduce(

    (sum, profile) => sum + profile.missing,

    0,

  );

  const totalCells = safeRows.length * columns.length;

  const overallCompleteness = totalCells

    ? ((totalCells - totalMissing) / totalCells) * 100

    : 0;

  // Dataset-level profiling metrics. Duplicate detection compares complete
  // rows in the displayed column order and does not mutate the source data.
  const duplicateRowCount = useMemo(() => {
    const seen = new Set<string>();
    let duplicates = 0;

    for (const row of safeRows) {
      const fingerprint = JSON.stringify(
        columns.map((column) => {
          const value = row?.[column];
          return isMissing(value) ? null : value;
        }),
      );

      if (seen.has(fingerprint)) duplicates += 1;
      else seen.add(fingerprint);
    }

    return duplicates;
  }, [safeRows, columns]);

  const columnsWithMissing = profiles.filter((profile) => profile.missing > 0);
  const constantColumns = profiles.filter(
    (profile) => profile.present > 0 && profile.unique <= 1,
  );
  const emptyColumns = profiles.filter((profile) => profile.type === "Empty");
  const dateProfiles = profiles.filter((profile) => profile.type === "Date");
  const booleanProfiles = profiles.filter((profile) => profile.type === "Boolean");
  const healthyColumnCount = profiles.filter(
    (profile) => profile.missing === 0 && profile.unique > 1 && profile.type !== "Empty",
  ).length;
  const datasetHealth = totalCells === 0
    ? "No data"
    : overallCompleteness >= 98 && duplicateRowCount === 0 && emptyColumns.length === 0
      ? "Healthy"
      : overallCompleteness >= 90
        ? "Needs review"
        : "Attention required";

  const selectedProfile =

    profiles.find((profile) => profile.name === selectedColumn) ??

    profiles[0] ??

    null;

  const visibleProfiles = profiles.filter((profile) =>

    profile.name.toLowerCase().includes(search.toLowerCase()),

  );

  const correlationProfiles = numericProfiles.slice(0, 8);

  const correlations = useMemo(() => {

    const result: Record<string, Record<string, number | null>> = {};

    for (const left of correlationProfiles) {

      result[left.name] = {};

      for (const right of correlationProfiles) {

        result[left.name][right.name] =

          left.name === right.name

            ? 1

            : calculateCorrelation(

                safeRows.map((row) => {
                  const value = row[left.name];
                  return isNumericValue(value) ? value : Number.NaN;
                }),
                safeRows.map((row) => {
                  const value = row[right.name];
                  return isNumericValue(value) ? value : Number.NaN;
                }),

              );

      }

    }

    return result;

  }, [correlationProfiles, safeRows]);

  const sectionButtonStyle = (active: boolean): React.CSSProperties => ({

    padding: "8px 11px",

    border: `1px solid ${active ? "rgba(114,197,139,.45)" : COLORS.border}`,

    borderRadius: 6,

    background: active ? COLORS.accentSoft : "transparent",

    color: active ? COLORS.accent : COLORS.muted,

    fontSize: 10,

    fontWeight: 650,

    cursor: "pointer",

    display: "inline-flex",

    alignItems: "center",

    gap: 6,

  });

  if (!safeRows.length || !columns.length) {

    return (

      <div

        style={{

          ...panelStyle,

          padding: 32,

          textAlign: "center",

          display: "flex",

          flexDirection: "column",

          alignItems: "center",

          gap: 10,

        }}

      >

        <Database size={28} color={COLORS.muted} />

        <strong style={{ color: COLORS.text, fontSize: 13 }}>

          No dataset available for analysis

        </strong>

        <span style={mutedStyle}>

          Select a dataset containing rows and columns to begin exploratory

          data analysis.

        </span>

        {onRefresh && (

          <button

            type="button"

            onClick={onRefresh}

            style={sectionButtonStyle(false)}

          >

            <RefreshCw size={12} />

            Refresh dataset

          </button>

        )}

      </div>

    );

  }

  return (

    <div

      style={{

        display: "flex",

        flexDirection: "column",

        gap: 14,

        minWidth: 0,

        width: "100%",

        color: COLORS.text,

        padding: 14,

      }}

    >

      {/* Header */}

      <div

        style={{

          display: "flex",

          alignItems: "flex-start",

          justifyContent: "space-between",

          flexWrap: "wrap",

          gap: 12,

        }}

      >

        <div>

          <div

            style={{

              display: "flex",

              alignItems: "center",

              gap: 7,

              color: COLORS.accent,

              fontSize: 9,

              fontWeight: 750,

              letterSpacing: ".09em",

              textTransform: "uppercase",

              marginBottom: 6,

            }}

          >

            <Activity size={12} />

            Exploratory data analysis

          </div>

          <h2

            style={{

              margin: 0,

              fontSize: 17,

              fontWeight: 700,

              color: COLORS.text,

            }}

          >

            {datasetName || "Selected dataset"}

          </h2>

          <p style={{ ...mutedStyle, margin: "5px 0 0" }}>

            Understand the structure, quality and statistical characteristics

            of your data.

          </p>

        </div>

        {onRefresh && (

          <button

            type="button"

            onClick={onRefresh}

            style={sectionButtonStyle(false)}

          >

            <RefreshCw size={12} />

            Refresh

          </button>

        )}

      </div>

      {/* Overview cards */}

      <div

        style={{

          display: "grid",

          gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))",

          gap: 9,

        }}

      >

        <StatCard

          label="Total rows"

          value={safeRows.length.toLocaleString()}

          detail="Records in the selected dataset"

          icon={<Table2 size={15} />}

        />

        <StatCard

          label="Total columns"

          value={columns.length.toLocaleString()}

          detail="Available dataset features"

          icon={<Layers3 size={15} />}

        />

        <StatCard

          label="Numeric columns"

          value={numericProfiles.length.toString()}

          detail="Columns containing numeric values"

          icon={<Hash size={15} />}

        />

        <StatCard

          label="Data completeness"

          value={`${overallCompleteness.toFixed(1)}%`}

          detail={`${totalMissing.toLocaleString()} missing cells`}

          icon={<CheckCircle2 size={15} />}

        />

      </div>

      {/* Dataset composition */}

      <div

        style={{

          ...panelStyle,

          padding: 14,

        }}

      >

        <div

          style={{

            display: "flex",

            alignItems: "center",

            justifyContent: "space-between",

            flexWrap: "wrap",

            gap: 8,

            marginBottom: 13,

          }}

        >

          <div>

            <h3 style={headingStyle}>Dataset composition</h3>

            <p style={{ ...mutedStyle, margin: "4px 0 0" }}>

              Distribution of detected column types

            </p>

          </div>

          <span style={{ ...mutedStyle, fontVariantNumeric: "tabular-nums" }}>

            {columns.length} columns

          </span>

        </div>

        <div

          style={{

            height: 9,

            display: "flex",

            overflow: "hidden",

            borderRadius: 10,

            background: "#303a33",

          }}

        >

          {profiles.map((profile, index) => {

            const count = profiles.filter(

              (item) => item.type === profile.type,

            ).length;

            if (

              profiles.findIndex((item) => item.type === profile.type) !==

              index

            ) {

              return null;

            }

            const colors: Record<string, string> = {

              Numeric: "#70c48b",

              Categorical: "#6da8d8",

              Date: "#c59be5",

              Boolean: "#dfb46f",

              Empty: "#d17d76",

            };

            return (

              <div

                key={profile.type}

                title={`${profile.type}: ${count}`}

                style={{

                  width: `${(count / columns.length) * 100}%`,

                  background: colors[profile.type],

                }}

              />

            );

          })}

        </div>

        <div

          style={{

            display: "flex",

            flexWrap: "wrap",

            gap: "12px 18px",

            marginTop: 12,

          }}

        >

          {(

            [

              ["Numeric", "#70c48b", numericProfiles.length],

              ["Categorical", "#6da8d8", categoricalProfiles.length],

              [

                "Date",

                "#c59be5",

                profiles.filter((profile) => profile.type === "Date").length,

              ],

              [

                "Empty",

                "#d17d76",

                profiles.filter((profile) => profile.type === "Empty").length,

              ],

            ] as const

          ).map(([label, color, count]) => (

            <div

              key={label}

              style={{

                display: "flex",

                alignItems: "center",

                gap: 6,

                fontSize: 10,

                color: COLORS.muted,

              }}

            >

              <span

                style={{

                  width: 7,

                  height: 7,

                  borderRadius: 2,

                  background: color,

                }}

              />

              {label}

              <strong style={{ color: COLORS.text }}>{count}</strong>

            </div>

          ))}

        </div>

      </div>

      {/* Dataset profile summary */}
      <div style={{ ...panelStyle, padding: 14 }}>
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 10,
            marginBottom: 13,
          }}
        >
          <div>
            <h3 style={headingStyle}>Dataset profile summary</h3>
            <p style={{ ...mutedStyle, margin: "4px 0 0" }}>
              Structural and quality checks across the complete dataset
            </p>
          </div>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "5px 9px",
              borderRadius: 5,
              border: `1px solid ${datasetHealth === "Healthy" ? "rgba(114,197,139,.4)" : datasetHealth === "Needs review" ? "rgba(226,182,111,.4)" : "rgba(223,140,131,.4)"}`,
              color: datasetHealth === "Healthy" ? COLORS.accent : datasetHealth === "Needs review" ? COLORS.warning : COLORS.danger,
              background: datasetHealth === "Healthy" ? COLORS.accentSoft : "transparent",
              fontSize: 9,
              fontWeight: 700,
            }}
          >
            <Activity size={11} />
            {datasetHealth}
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(125px, 1fr))",
            gap: 8,
            marginBottom: 14,
          }}
        >
          {[
            { label: "Duplicate rows", value: duplicateRowCount, detail: "Repeated complete records", tone: duplicateRowCount ? COLORS.warning : COLORS.accent },
            { label: "Columns with missing data", value: columnsWithMissing.length, detail: "Columns requiring review", tone: columnsWithMissing.length ? COLORS.warning : COLORS.accent },
            { label: "Constant columns", value: constantColumns.length, detail: "One distinct present value", tone: constantColumns.length ? COLORS.warning : COLORS.accent },
            { label: "Fully empty columns", value: emptyColumns.length, detail: "No present values", tone: emptyColumns.length ? COLORS.danger : COLORS.accent },
            { label: "Healthy columns", value: healthyColumnCount, detail: "Complete with variation", tone: COLORS.accent },
          ].map((metric) => (
            <div
              key={metric.label}
              style={{
                padding: "10px 11px",
                borderRadius: 6,
                background: COLORS.surfaceAlt,
                border: `1px solid ${COLORS.border}`,
                minWidth: 0,
              }}
            >
              <div style={{ ...mutedStyle, minHeight: 25 }}>{metric.label}</div>
              <strong
                style={{
                  display: "block",
                  marginTop: 4,
                  color: metric.tone,
                  fontSize: 17,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {metric.value.toLocaleString()}
              </strong>
              <div style={{ ...mutedStyle, fontSize: 9, marginTop: 3 }}>{metric.detail}</div>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "7px 16px",
            padding: "9px 10px",
            borderRadius: 6,
            background: COLORS.background,
            marginBottom: 13,
          }}
        >
          <span style={mutedStyle}>Detected types:</span>
          <span style={{ ...mutedStyle, color: COLORS.accent }}>Numeric {numericProfiles.length}</span>
          <span style={{ ...mutedStyle, color: "#6da8d8" }}>Categorical {categoricalProfiles.filter((profile) => profile.type === "Categorical").length}</span>
          <span style={{ ...mutedStyle, color: "#dfb46f" }}>Boolean {booleanProfiles.length}</span>
          <span style={{ ...mutedStyle, color: "#c59be5" }}>Date {dateProfiles.length}</span>
          <span style={{ ...mutedStyle, color: COLORS.danger }}>Empty {emptyColumns.length}</span>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              minWidth: 620,
              borderCollapse: "collapse",
              fontSize: 10,
              textAlign: "left",
            }}
          >
            <thead>
              <tr style={{ color: COLORS.muted }}>
                {["Column", "Detected type", "Present", "Missing", "Unique", "Completeness", "Profile status"].map((label) => (
                  <th
                    key={label}
                    style={{
                      padding: "9px 8px",
                      borderBottom: `1px solid ${COLORS.border}`,
                      fontWeight: 650,
                      whiteSpace: "nowrap",
                      textAlign: label === "Column" || label === "Detected type" || label === "Profile status" ? "left" : "right",
                    }}
                  >
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...profiles]
                .sort((left, right) => right.missing - left.missing || left.name.localeCompare(right.name))
                .map((profile) => {
                  const status = profile.type === "Empty"
                    ? "Empty"
                    : profile.missing > 0
                      ? "Missing values"
                      : profile.unique <= 1
                        ? "Constant"
                        : "Complete";
                  const statusColor = status === "Complete" ? COLORS.accent : status === "Constant" ? COLORS.warning : COLORS.danger;

                  return (
                    <tr key={profile.name}>
                      <td style={{ padding: "9px 8px", color: COLORS.text, fontWeight: 650, borderBottom: `1px solid ${COLORS.border}` }}>{profile.name}</td>
                      <td style={{ padding: "9px 8px", color: COLORS.muted, borderBottom: `1px solid ${COLORS.border}` }}>{profile.type}</td>
                      {[profile.present, profile.missing, profile.unique].map((value, index) => (
                        <td key={index} style={{ padding: "9px 8px", color: COLORS.muted, textAlign: "right", fontVariantNumeric: "tabular-nums", borderBottom: `1px solid ${COLORS.border}` }}>{value.toLocaleString()}</td>
                      ))}
                      <td style={{ padding: "9px 8px", color: COLORS.text, textAlign: "right", fontVariantNumeric: "tabular-nums", borderBottom: `1px solid ${COLORS.border}` }}>{profile.completeness.toFixed(1)}%</td>
                      <td style={{ padding: "9px 8px", color: statusColor, fontWeight: 650, borderBottom: `1px solid ${COLORS.border}`, whiteSpace: "nowrap" }}>{status}</td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Analysis navigation */}

      <div

        style={{

          display: "flex",

          flexWrap: "wrap",

          gap: 7,

        }}

      >

        <button

          type="button"

          onClick={() => setActiveSection("profile")}

          style={sectionButtonStyle(activeSection === "profile")}

        >

          <Database size={12} />

          Column profiling

        </button>

        <button

          type="button"

          onClick={() => setActiveSection("statistics")}

          style={sectionButtonStyle(activeSection === "statistics")}

        >

          <BarChart3 size={12} />

          Descriptive statistics

        </button>

        <button

          type="button"

          onClick={() => setActiveSection("correlation")}

          style={sectionButtonStyle(activeSection === "correlation")}

        >

          <TrendingUp size={12} />

          Correlation analysis

        </button>

      </div>

      {/* Column profiling */}

      {activeSection === "profile" && (

        <div

          style={{

            display: "grid",

            gridTemplateColumns: "minmax(220px, 0.85fr) minmax(0, 1.6fr)",

            gap: 10,

          }}

        >

          <div style={{ ...panelStyle, padding: 12 }}>

            <div

              style={{

                display: "flex",

                alignItems: "center",

                justifyContent: "space-between",

                gap: 8,

                marginBottom: 10,

              }}

            >

              <h3 style={headingStyle}>Columns</h3>

              <span style={mutedStyle}>{columns.length}</span>

            </div>

            <div

              style={{

                display: "flex",

                alignItems: "center",

                gap: 7,

                padding: "7px 9px",

                border: `1px solid ${COLORS.border}`,

                borderRadius: 6,

                marginBottom: 9,

              }}

            >

              <Search size={12} color={COLORS.muted} />

              <input

                value={search}

                onChange={(event) => setSearch(event.target.value)}

                placeholder="Search columns..."

                aria-label="Search columns"

                style={{

                  width: "100%",

                  minWidth: 0,

                  border: 0,

                  outline: 0,

                  background: "transparent",

                  color: COLORS.text,

                  fontSize: 10,

                }}

              />

            </div>

            <div

              style={{

                display: "flex",

                flexDirection: "column",

                gap: 4,

                maxHeight: 370,

                overflowY: "auto",

              }}

            >

              {visibleProfiles.map((profile) => {

                const active = selectedProfile?.name === profile.name;

                return (

                  <button

                    key={profile.name}

                    type="button"

                    onClick={() => setSelectedColumn(profile.name)}

                    style={{

                      width: "100%",

                      padding: "9px 9px",

                      border: `1px solid ${

                        active ? "rgba(114,197,139,.4)" : "transparent"

                      }`,

                      borderRadius: 6,

                      background: active ? COLORS.accentSoft : "transparent",

                      color: active ? COLORS.text : COLORS.muted,

                      display: "flex",

                      alignItems: "center",

                      justifyContent: "space-between",

                      gap: 8,

                      textAlign: "left",

                      cursor: "pointer",

                    }}

                  >

                    <span

                      style={{

                        fontSize: 10,

                        fontWeight: active ? 700 : 500,

                        overflow: "hidden",

                        textOverflow: "ellipsis",

                        whiteSpace: "nowrap",

                      }}

                    >

                      {profile.name}

                    </span>

                    <span

                      style={{

                        fontSize: 8,

                        flexShrink: 0,

                        color:

                          profile.type === "Numeric"

                            ? COLORS.accent

                            : COLORS.muted,

                      }}

                    >

                      {profile.type}

                    </span>

                  </button>

                );

              })}

              {!visibleProfiles.length && (

                <span style={{ ...mutedStyle, padding: 9 }}>

                  No matching columns.

                </span>

              )}

            </div>

          </div>

          <div style={{ ...panelStyle, padding: 14, minWidth: 0 }}>

            {selectedProfile ? (

              <>

                <div

                  style={{

                    display: "flex",

                    justifyContent: "space-between",

                    alignItems: "flex-start",

                    flexWrap: "wrap",

                    gap: 10,

                    marginBottom: 15,

                  }}

                >

                  <div>

                    <h3

                      style={{

                        ...headingStyle,

                        fontSize: 14,

                        overflowWrap: "anywhere",

                      }}

                    >

                      {selectedProfile.name}

                    </h3>

                    <p style={{ ...mutedStyle, margin: "5px 0 0" }}>

                      {selectedProfile.type} column

                    </p>

                  </div>

                  <span

                    style={{

                      padding: "4px 8px",

                      border: `1px solid ${COLORS.border}`,

                      borderRadius: 5,

                      fontSize: 9,

                      color: COLORS.accent,

                    }}

                  >

                    {selectedProfile.unique.toLocaleString()} unique values

                  </span>

                </div>

                <div

                  style={{

                    display: "grid",

                    gridTemplateColumns: "repeat(auto-fit, minmax(105px, 1fr))",

                    gap: 8,

                    marginBottom: 16,

                  }}

                >

                  {[

                    ["Present", selectedProfile.present],

                    ["Missing", selectedProfile.missing],

                    ["Unique", selectedProfile.unique],

                    ["Total", selectedProfile.total],

                  ].map(([label, value]) => (

                    <div

                      key={String(label)}

                      style={{

                        padding: 10,

                        background: COLORS.surfaceAlt,

                        borderRadius: 6,

                      }}

                    >

                      <div style={mutedStyle}>{label}</div>

                      <strong

                        style={{

                          display: "block",

                          marginTop: 5,

                          fontSize: 16,

                          color: COLORS.text,

                          fontVariantNumeric: "tabular-nums",

                        }}

                      >

                        {Number(value).toLocaleString()}

                      </strong>

                    </div>

                  ))}

                </div>

                <div style={{ marginBottom: 17 }}>

                  <div

                    style={{

                      display: "flex",

                      justifyContent: "space-between",

                      marginBottom: 7,

                    }}

                  >

                    <span style={mutedStyle}>Completeness</span>

                    <strong style={{ fontSize: 10, color: COLORS.text }}>

                      {selectedProfile.completeness.toFixed(1)}%

                    </strong>

                  </div>

                  <div

                    style={{

                      height: 7,

                      borderRadius: 8,

                      background: "#303a33",

                      overflow: "hidden",

                    }}

                  >

                    <div

                      style={{

                        width: `${selectedProfile.completeness}%`,

                        height: "100%",

                        background: COLORS.accent,

                        borderRadius: 8,

                      }}

                    />

                  </div>

                </div>

                {selectedProfile.type === "Numeric" ? (

                  <div>

                    <h4

                      style={{

                        ...headingStyle,

                        marginBottom: 10,

                      }}

                    >

                      Numeric distribution

                    </h4>

                    <div

                      style={{

                        display: "grid",

                        gridTemplateColumns:

                          "repeat(auto-fit, minmax(125px, 1fr))",

                        gap: 8,

                      }}

                    >

                      {[

                        ["Mean", selectedProfile.mean],

                        ["Median", selectedProfile.median],

                        ["Std. deviation", selectedProfile.std],

                        ["Minimum", selectedProfile.min],

                        ["Maximum", selectedProfile.max],

                        ["25th percentile", selectedProfile.q1],

                        ["75th percentile", selectedProfile.q3],

                      ].map(([label, value]) => (

                        <div

                          key={String(label)}

                          style={{

                            padding: "9px 10px",

                            background: COLORS.surfaceAlt,

                            borderRadius: 6,

                          }}

                        >

                          <div style={mutedStyle}>{label}</div>

                          <strong

                            style={{

                              display: "block",

                              marginTop: 5,

                              fontSize: 12,

                              color: COLORS.text,

                            }}

                          >

                            {formatNumber(value as number | null)}

                          </strong>

                        </div>

                      ))}

                    </div>

                  </div>

                ) : (

                  <div>

                    <h4 style={{ ...headingStyle, marginBottom: 10 }}>

                      Most frequent values

                    </h4>

                    {selectedProfile.topValues.length ? (

                      <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>

                        {selectedProfile.topValues.map((item) => (

                          <div key={item.value}>

                            <div

                              style={{

                                display: "flex",

                                justifyContent: "space-between",

                                gap: 10,

                                marginBottom: 4,

                                fontSize: 10,

                              }}

                            >

                              <span

                                style={{

                                  color: COLORS.text,

                                  overflow: "hidden",

                                  textOverflow: "ellipsis",

                                  whiteSpace: "nowrap",

                                }}

                                title={item.value}

                              >

                                {item.value}

                              </span>

                              <span

                                style={{

                                  color: COLORS.muted,

                                  flexShrink: 0,

                                  fontVariantNumeric: "tabular-nums",

                                }}

                              >

                                {item.count} · {item.percentage.toFixed(1)}%

                              </span>

                            </div>

                            <div

                              style={{

                                height: 6,

                                background: "#303a33",

                                borderRadius: 8,

                                overflow: "hidden",

                              }}

                            >

                              <div

                                style={{

                                  width: `${item.percentage}%`,

                                  height: "100%",

                                  background: "#6da8d8",

                                  borderRadius: 8,

                                }}

                              />

                            </div>

                          </div>

                        ))}

                      </div>

                    ) : (

                      <span style={mutedStyle}>No values available.</span>

                    )}

                  </div>

                )}

              </>

            ) : (

              <span style={mutedStyle}>Select a column to inspect it.</span>

            )}

          </div>

        </div>

      )}

      {/* Descriptive statistics */}

      {activeSection === "statistics" && (

        <div style={{ ...panelStyle, padding: 14, overflowX: "auto" }}>

          <div style={{ marginBottom: 12 }}>

            <h3 style={headingStyle}>Descriptive statistics</h3>

            <p style={{ ...mutedStyle, margin: "5px 0 0" }}>

              Statistical summary of numeric columns

            </p>

          </div>

          {numericProfiles.length ? (

            <table

              style={{

                width: "100%",

                minWidth: 690,

                borderCollapse: "collapse",

                fontSize: 10,

                textAlign: "right",

              }}

            >

              <thead>

                <tr style={{ color: COLORS.muted }}>

                  {[

                    "Column",

                    "Count",

                    "Mean",

                    "Std",

                    "Min",

                    "25%",

                    "Median",

                    "75%",

                    "Max",

                  ].map((label) => (

                    <th

                      key={label}

                      style={{

                        padding: "10px 8px",

                        borderBottom: `1px solid ${COLORS.border}`,

                        fontWeight: 650,

                        textAlign: label === "Column" ? "left" : "right",

                      }}

                    >

                      {label}

                    </th>

                  ))}

                </tr>

              </thead>

              <tbody>

                {numericProfiles.map((profile) => (

                  <tr key={profile.name}>

                    <td

                      style={{

                        padding: "10px 8px",

                        textAlign: "left",

                        color: COLORS.text,

                        fontWeight: 650,

                        borderBottom: `1px solid ${COLORS.border}`,

                      }}

                    >

                      {profile.name}

                    </td>

                    {[

                      profile.present,

                      profile.mean,

                      profile.std,

                      profile.min,

                      profile.q1,

                      profile.median,

                      profile.q3,

                      profile.max,

                    ].map((value, index) => (

                      <td

                        key={index}

                        style={{

                          padding: "10px 8px",

                          color: COLORS.muted,

                          fontVariantNumeric: "tabular-nums",

                          borderBottom: `1px solid ${COLORS.border}`,

                        }}

                      >

                        {index === 0

                          ? Number(value).toLocaleString()

                          : formatNumber(value as number | null)}

                      </td>

                    ))}

                  </tr>

                ))}

              </tbody>

            </table>

          ) : (

            <div

              style={{

                padding: 25,

                textAlign: "center",

                color: COLORS.muted,

                fontSize: 10,

              }}

            >

              No numeric columns were detected in this dataset.

            </div>

          )}

        </div>

      )}

      {/* Correlation analysis */}

      {activeSection === "correlation" && (

        <div style={{ ...panelStyle, padding: 14, overflowX: "auto" }}>

          <div style={{ marginBottom: 12 }}>

            <h3 style={headingStyle}>Correlation matrix</h3>

            <p style={{ ...mutedStyle, margin: "5px 0 0" }}>

              Pearson correlation between numeric columns. Values range from

              -1 to +1.

            </p>

          </div>

          {correlationProfiles.length >= 2 ? (

            <>

              <div style={{ minWidth: 460 }}>

                <table

                  style={{

                    width: "100%",

                    borderCollapse: "separate",

                    borderSpacing: 3,

                    fontSize: 9,

                    textAlign: "center",

                  }}

                >

                  <thead>

                    <tr>

                      <th />

                      {correlationProfiles.map((profile) => (

                        <th

                          key={profile.name}

                          title={profile.name}

                          style={{

                            padding: 7,

                            color: COLORS.muted,

                            fontWeight: 600,

                            maxWidth: 95,

                            overflow: "hidden",

                            textOverflow: "ellipsis",

                          }}

                        >

                          {profile.name}

                        </th>

                      ))}

                    </tr>

                  </thead>

                  <tbody>

                    {correlationProfiles.map((left) => (

                      <tr key={left.name}>

                        <th

                          title={left.name}

                          style={{

                            padding: 7,

                            textAlign: "left",

                            color: COLORS.muted,

                            fontWeight: 600,

                            maxWidth: 110,

                            overflow: "hidden",

                            textOverflow: "ellipsis",

                          }}

                        >

                          {left.name}

                        </th>

                        {correlationProfiles.map((right) => {

                          const value =

                            correlations[left.name]?.[right.name] ?? null;

                          return (

                            <td

                              key={right.name}

                              title={`${left.name} × ${right.name}: ${formatNumber(value, 3)}`}

                              style={{

                                padding: "11px 5px",

                                borderRadius: 4,

                                background: correlationColor(value),

                                color: COLORS.text,

                                fontWeight: 700,

                                fontVariantNumeric: "tabular-nums",

                              }}

                            >

                              {formatNumber(value, 2)}

                            </td>

                          );

                        })}

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

              <div

                style={{

                  display: "flex",

                  flexWrap: "wrap",

                  gap: 13,

                  marginTop: 14,

                  fontSize: 9,

                  color: COLORS.muted,

                }}

              >

                <span>

                  <i

                    style={{

                      display: "inline-block",

                      width: 8,

                      height: 8,

                      borderRadius: 2,

                      background: "#4caf78",

                      marginRight: 5,

                    }}

                  />

                  Positive correlation

                </span>

                <span>

                  <i

                    style={{

                      display: "inline-block",

                      width: 8,

                      height: 8,

                      borderRadius: 2,

                      background: "#cd7165",

                      marginRight: 5,

                    }}

                  />

                  Negative correlation

                </span>

                <span>

                  <i

                    style={{

                      display: "inline-block",

                      width: 8,

                      height: 8,

                      borderRadius: 2,

                      background: "#303a33",

                      marginRight: 5,

                    }}

                  />

                  No measurable correlation

                </span>

              </div>

              {numericProfiles.length > 8 && (

                <p style={{ ...mutedStyle, marginTop: 12 }}>

                  Showing the first 8 numeric columns. The complete dataset

                  remains available in the Python editor.

                </p>

              )}

            </>

          ) : (

            <div

              style={{

                padding: 25,

                textAlign: "center",

                color: COLORS.muted,

                fontSize: 10,

              }}

            >

              At least two numeric columns are required for correlation

              analysis.

            </div>

          )}

        </div>

      )}

      {/* Data quality notes */}

      <div

        style={{

          ...panelStyle,

          padding: 13,

          display: "flex",

          alignItems: "flex-start",

          gap: 10,

        }}

      >

        {totalMissing > 0 ? (

          <AlertCircle size={15} color={COLORS.warning} />

        ) : (

          <CheckCircle2 size={15} color={COLORS.accent} />

        )}

        <div>

          <strong style={{ fontSize: 10, color: COLORS.text }}>

            {totalMissing > 0

              ? "Missing values detected"

              : "No missing values detected"}

          </strong>

          <p style={{ ...mutedStyle, margin: "4px 0 0", lineHeight: 1.6 }}>

            {totalMissing > 0

              ? `${totalMissing.toLocaleString()} missing cells were found across ${profiles.filter((profile) => profile.missing > 0).length} columns. Review column profiles to identify where values are missing.`

              : "Every inspected cell contains a value. Continue with statistical analysis and distribution checks."}

          </p>

        </div>

      </div>

    </div>

  );

}
