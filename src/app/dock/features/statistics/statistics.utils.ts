import type {
  CategorySummary,
  ColumnProfile,
  CorrelationRow,
  DataRow,
  HistogramBin,
  NumericSummary,
} from "./statistics.types";

export function isMissing(value: unknown): boolean {
  return (
    value === null ||
    value === undefined ||
    (typeof value === "string" && value.trim() === "") ||
    (typeof value === "number" && !Number.isFinite(value))
  );
}

export function toNumeric(value: unknown): number | null {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : null;
  }

  if (typeof value !== "string" || value.trim() === "") {
    return null;
  }

  const normalized = value.trim().replace(/,/g, "");
  const parsed = Number(normalized);

  return Number.isFinite(parsed) ? parsed : null;
}

export function quantile(
  sorted: number[],
  probability: number,
): number {
  if (sorted.length === 0) return 0;
  if (sorted.length === 1) return sorted[0];

  const position = (sorted.length - 1) * probability;
  const lower = Math.floor(position);
  const upper = Math.ceil(position);

  if (lower === upper) return sorted[lower];

  const weight = position - lower;

  return (
    sorted[lower] * (1 - weight) +
    sorted[upper] * weight
  );
}

export function calculateNumericSummary(
  column: string,
  rows: DataRow[],
): NumericSummary | null {
  const values: number[] = [];
  let missing = 0;

  for (const row of rows) {
    const rawValue = row[column];

    if (isMissing(rawValue)) {
      missing += 1;
      continue;
    }

    const value = toNumeric(rawValue);

    if (value === null) {
      missing += 1;
      continue;
    }

    values.push(value);
  }

  if (values.length === 0) return null;

  const sorted = [...values].sort((a, b) => a - b);
  const count = sorted.length;

  const mean =
    sorted.reduce((total, value) => total + value, 0) / count;

  const squaredDifferences = sorted.map(
    (value) => (value - mean) ** 2,
  );

  const variance =
    count > 1
      ? squaredDifferences.reduce(
          (total, value) => total + value,
          0,
        ) / (count - 1)
      : 0;

  const frequencies = new Map<number, number>();

  for (const value of values) {
    frequencies.set(
      value,
      (frequencies.get(value) ?? 0) + 1,
    );
  }

  const highestFrequency = Math.max(...frequencies.values());

  const modes = Array.from(frequencies.entries())
    .filter(([, occurrences]) => occurrences === highestFrequency)
    .map(([value]) => value);

  const q1 = quantile(sorted, 0.25);
  const q3 = quantile(sorted, 0.75);

  return {
    column,
    count,
    missing,
    mean,
    median: quantile(sorted, 0.5),
    mode: modes.length === 1 ? modes[0] : null,
    min: sorted[0],
    max: sorted[count - 1],
    range: sorted[count - 1] - sorted[0],
    variance,
    standardDeviation: Math.sqrt(variance),
    q1,
    q3,
    iqr: q3 - q1,
  };
}

export function calculateCategorySummary(
  column: string,
  rows: DataRow[],
): CategorySummary {
  const frequencies = new Map<string, number>();
  let missing = 0;
  let count = 0;

  for (const row of rows) {
    const rawValue = row[column];

    if (isMissing(rawValue)) {
      missing += 1;
      continue;
    }

    const value = String(rawValue);
    count += 1;

    frequencies.set(
      value,
      (frequencies.get(value) ?? 0) + 1,
    );
  }

  const sortedFrequencies = Array.from(frequencies.entries())
    .map(([value, occurrences]) => ({
      value,
      count: occurrences,
      percentage:
        count > 0 ? (occurrences / count) * 100 : 0,
    }))
    .sort(
      (a, b) =>
        b.count - a.count ||
        a.value.localeCompare(b.value),
    );

  return {
    column,
    count,
    missing,
    unique: frequencies.size,
    frequencies: sortedFrequencies.slice(0, 10),
  };
}

export function calculateCorrelation(
  firstColumn: string,
  secondColumn: string,
  rows: DataRow[],
): number | null {
  const pairs: Array<[number, number]> = [];

  for (const row of rows) {
    const first = toNumeric(row[firstColumn]);
    const second = toNumeric(row[secondColumn]);

    if (first === null || second === null) continue;

    pairs.push([first, second]);
  }

  if (pairs.length < 2) return null;

  const firstMean =
    pairs.reduce((total, pair) => total + pair[0], 0) /
    pairs.length;

  const secondMean =
    pairs.reduce((total, pair) => total + pair[1], 0) /
    pairs.length;

  let covariance = 0;
  let firstVariance = 0;
  let secondVariance = 0;

  for (const [first, second] of pairs) {
    const firstDifference = first - firstMean;
    const secondDifference = second - secondMean;

    covariance += firstDifference * secondDifference;
    firstVariance += firstDifference ** 2;
    secondVariance += secondDifference ** 2;
  }

  const denominator = Math.sqrt(
    firstVariance * secondVariance,
  );

  if (denominator === 0) return null;

  return covariance / denominator;
}

export function createHistogram(
  values: number[],
  requestedBins = 10,
): HistogramBin[] {
  if (values.length === 0) return [];

  const minimum = Math.min(...values);
  const maximum = Math.max(...values);

  if (minimum === maximum) {
    return [{
      start: minimum,
      end: maximum,
      count: values.length,
    }];
  }

  const binCount = Math.min(
    requestedBins,
    Math.max(1, Math.ceil(Math.sqrt(values.length))),
  );

  const width = (maximum - minimum) / binCount;

  const bins: HistogramBin[] = Array.from(
    { length: binCount },
    (_, index) => ({
      start: minimum + index * width,
      end:
        index === binCount - 1
          ? maximum
          : minimum + (index + 1) * width,
      count: 0,
    }),
  );

  for (const value of values) {
    const index = Math.min(
      binCount - 1,
      Math.floor((value - minimum) / width),
    );

    bins[index].count += 1;
  }

  return bins;
}

export function getColumnProfiles(
  rows: DataRow[],
  columns: string[],
): ColumnProfile[] {
  return columns.map((name) => {
    const values = rows
      .map((row) => row[name])
      .filter((value) => !isMissing(value));

    const numericValues = values.filter(
      (value) => toNumeric(value) !== null,
    );

    const isNumeric =
      values.length > 0 &&
      numericValues.length / values.length >= 0.8;

    return {
      name,
      type: isNumeric ? "numeric" : "categorical",
      count: values.length,
      missing: rows.length - values.length,
      unique: new Set(
        values.map((value) => String(value)),
      ).size,
    };
  });
}

export function calculateCorrelationMatrix(
  columns: string[],
  rows: DataRow[],
): CorrelationRow[] {
  return columns.map((firstColumn) => ({
    column: firstColumn,
    values: columns.map((secondColumn) => ({
      column: secondColumn,
      value: calculateCorrelation(
        firstColumn,
        secondColumn,
        rows,
      ),
    })),
  }));
}

export function formatNumber(
  value: number | null | undefined,
): string {
  if (
    value === null ||
    value === undefined ||
    !Number.isFinite(value)
  ) {
    return "—";
  }

  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 4,
  }).format(value);
}
