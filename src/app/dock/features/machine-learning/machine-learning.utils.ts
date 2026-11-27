import type {

  MLClassificationMetrics,

  MLCrossValidationFold,

  MLCrossValidationSummary,

  MLDataRow,

  MLFeature,

  MLFeatureImportance,

  MLModel,

  MLModelComparisonResult,

  MLModelComparisonSummary,

  MLPrediction,

  MLRegressionMetrics,
  MLROCAnalysis,
  MLPrecisionRecallAnalysis,
  MLOneVsRestROCAnalysis,

  MLTask,

  MLTrainingResult,

} from "./machine-learning.types";

function numericValue(value: unknown): number | null {

  if (typeof value === "number" && Number.isFinite(value)) return value;

  if (typeof value === "string" && value.trim() !== "") {

    const parsed = Number(value.trim());

    return Number.isFinite(parsed) ? parsed : null;

  }

  return null;

}

function normalizeClassificationTarget(value: unknown): string {
  if (typeof value === "boolean") return value ? "Yes" : "No";

  const label = String(value).trim();
  const normalized = label.toLowerCase();

  if (["yes", "y", "true", "1"].includes(normalized)) return "Yes";
  if (["no", "n", "false", "0"].includes(normalized)) return "No";

  // Preserve other categorical labels while removing accidental outer spaces.
  return label;
}

function isMissing(value: unknown): boolean {

  return (

    value === null ||

    value === undefined ||

    (typeof value === "string" && value.trim() === "")

  );

}

export function inspectFeatures(

  rows: MLDataRow[],

  columns: string[],

  targetColumn: string,

): MLFeature[] {

  return columns

    .filter((column) => column !== targetColumn)

    .map((name) => {

      const values = rows.map((row) => row[name]);

      const usableRows = values.filter((value) => numericValue(value) !== null).length;

      return {

        name,

        usableRows,

        missingRows: values.length - usableRows,

        uniqueValues: new Set(

          values.filter((value) => !isMissing(value)).map(String),

        ).size,

      };

    });

}

function shuffleIndices(length: number, initialSeed = 42): number[] {

  const indices = Array.from({ length }, (_, index) => index);

  let seed = initialSeed;

  for (let index = indices.length - 1; index > 0; index -= 1) {

    seed = (seed * 9301 + 49297) % 233280;

    const target = Math.floor((seed / 233280) * (index + 1));

    [indices[index], indices[target]] = [indices[target], indices[index]];

  }

  return indices;

}

interface PreparedRow {

  features: number[];

  target: number | string;

}

function prepareRows(

  rows: MLDataRow[],

  featureColumns: string[],

  targetColumn: string,

  task: MLTask,

): PreparedRow[] {

  return rows.flatMap<PreparedRow>((row) => {

    const target = row[targetColumn];

    if (isMissing(target)) return [];

    const features = featureColumns.map((column) => numericValue(row[column]));

    if (features.some((value) => value === null)) return [];

    if (task === "regression") {

      const numericTarget = numericValue(target);

      if (numericTarget === null) return [];

      return [{ features: features as number[], target: numericTarget }];

    }

    return [{ features: features as number[], target: normalizeClassificationTarget(target) }];

  });

}

/** Returns the number of rows accepted by the training pipeline. */
export function countUsableRows(

  rows: MLDataRow[],

  featureColumns: string[],

  targetColumn: string,

  task: MLTask,

): number {

  if (!targetColumn || featureColumns.length === 0) return 0;

  return prepareRows(rows, featureColumns, targetColumn, task).length;

}



function splitRows<T>(
  rows: T[],
  testSize: number,
  stratifyBy?: (row: T) => string,
): { train: T[]; test: T[] } {
  if (rows.length < 2) throw new Error("At least two complete rows are required.");

  const requestedTestSize = Number.isFinite(testSize) ? testSize : 0.2;
  const safeTestSize = Math.max(0.1, Math.min(0.5, requestedTestSize));
  const testCount = Math.max(1, Math.min(rows.length - 1, Math.round(rows.length * safeTestSize)));
  const testIndices = new Set<number>();

  // Regression keeps the original shuffled split. Classification uses a
  // deterministic stratified split. Classes with at least three rows are
  // represented in both partitions while retaining two training rows per
  // class for cross-validation. Smaller classes remain in training.
  if (!stratifyBy) {
    const indices = shuffleIndices(rows.length);
    indices.slice(0, testCount).forEach((index) => testIndices.add(index));
  } else {
    const groups = new Map<string, number[]>();
    rows.forEach((row, index) => {
      const key = stratifyBy(row);
      const group = groups.get(key) ?? [];
      group.push(index);
      groups.set(key, group);
    });

    const allocations = [...groups.entries()].map(([label, indices]) => {
      const exact = indices.length * safeTestSize;
      // Keep at least two examples from every class in the training partition.
      // This allows stratified cross-validation to run on training data only.
      const canSplit = indices.length >= 3;
      return {
        label,
        indices,
        allocation: canSplit
          ? Math.min(indices.length - 2, Math.max(1, Math.floor(exact)))
          : 0,
        remainder: exact - Math.floor(exact),
        capacity: canSplit ? indices.length - 2 : 0,
      };
    });

    let allocated = allocations.reduce((sum, group) => sum + group.allocation, 0);

    // Distribute remaining test slots by largest fractional remainder while
    // always retaining at least one training example from each class.
    while (allocated < testCount) {
      const candidates = allocations
        .filter((group) => group.allocation < group.capacity)
        .sort((a, b) => b.remainder - a.remainder || a.label.localeCompare(b.label));
      if (candidates.length === 0) break;
      const selected = candidates[0];
      selected.allocation += 1;
      selected.remainder = 0;
      allocated += 1;
    }

    // If minimum-per-class allocations exceed the requested test count,
    // remove slots from the least deserving groups while preserving at least
    // two training examples in each class.
    while (allocated > testCount) {
      const candidates = allocations
        .filter((group) => group.allocation > (group.indices.length >= 3 ? 1 : 0))
        .sort((a, b) => a.remainder - b.remainder || b.label.localeCompare(a.label));
      if (candidates.length === 0) break;
      candidates[0].allocation -= 1;
      allocated -= 1;
    }

    allocations.forEach((group, groupIndex) => {
      const shuffled = shuffleIndices(group.indices.length, 42 + groupIndex * 104729);
      shuffled.slice(0, group.allocation).forEach((localIndex) => {
        testIndices.add(group.indices[localIndex]);
      });
    });
  }

  return {
    train: rows.filter((_, index) => !testIndices.has(index)),
    test: rows.filter((_, index) => testIndices.has(index)),
  };
}

function normalizeFeatures(

  train: PreparedRow[],

  test: PreparedRow[],

): { train: number[][]; test: number[][] } {

  const featureCount = train[0].features.length;

  const means = Array.from({ length: featureCount }, (_, column) =>

    train.reduce((sum, row) => sum + row.features[column], 0) / train.length,

  );

  const deviations = means.map((mean, column) => {

    const variance = train.reduce(

      (sum, row) => sum + (row.features[column] - mean) ** 2,

      0,

    ) / train.length;

    return Math.sqrt(variance) || 1;

  });

  const normalize = (rows: PreparedRow[]) =>

    rows.map((row) => row.features.map((value, column) =>

      (value - means[column]) / deviations[column],

    ));

  return { train: normalize(train), test: normalize(test) };

}

function solveLinearSystem(matrix: number[][], vector: number[]): number[] {

  const size = vector.length;

  const augmented = matrix.map((row, index) => [...row, vector[index]]);

  for (let column = 0; column < size; column += 1) {

    let pivot = column;

    for (let row = column + 1; row < size; row += 1) {

      if (Math.abs(augmented[row][column]) > Math.abs(augmented[pivot][column])) pivot = row;

    }

    [augmented[column], augmented[pivot]] = [augmented[pivot], augmented[column]];

    if (Math.abs(augmented[column][column]) < 1e-10) {

      augmented[column][column] += 1e-8;

    }

    const divisor = augmented[column][column];

    for (let cell = column; cell <= size; cell += 1) augmented[column][cell] /= divisor;

    for (let row = 0; row < size; row += 1) {

      if (row === column) continue;

      const factor = augmented[row][column];

      for (let cell = column; cell <= size; cell += 1) {

        augmented[row][cell] -= factor * augmented[column][cell];

      }

    }

  }

  return augmented.map((row) => row[size]);

}

function trainLinearRegression(

  features: number[][],

  targets: number[],

  ridgeLambda = 0,

): number[] {

  const width = features[0].length + 1;

  const matrix = Array.from({ length: width }, () => Array(width).fill(0));

  const vector = Array(width).fill(0);

  for (let row = 0; row < features.length; row += 1) {

    const values = [1, ...features[row]];

    for (let first = 0; first < width; first += 1) {

      vector[first] += values[first] * targets[row];

      for (let second = 0; second < width; second += 1) {

        matrix[first][second] += values[first] * values[second];

      }

    }

  }

  for (let index = 1; index < width; index += 1) matrix[index][index] += ridgeLambda;

  return solveLinearSystem(matrix, vector);

}

function predictLinearRegression(coefficients: number[], features: number[][]): number[] {

  return features.map((row) => coefficients[0] + row.reduce(

    (sum, value, index) => sum + value * coefficients[index + 1],

    0,

  ));

}

function trainKNN(

  features: number[][],

  targets: string[],

  testFeatures: number[][],

  neighbors: number,

): string[] {

  return testFeatures.map((testRow) => {

    const nearest = features

      .map((row, index) => ({

        target: targets[index],

        distance: Math.sqrt(row.reduce(

          (sum, value, column) => sum + (value - testRow[column]) ** 2,

          0,

        )),

      }))

      .sort((a, b) => a.distance - b.distance)

      .slice(0, Math.max(1, Math.min(Math.floor(neighbors) || 1, features.length)));

    const votes = new Map<string, number>();

    nearest.forEach(({ target }) => votes.set(target, (votes.get(target) ?? 0) + 1));

    return [...votes.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0][0];

  });

}

interface TreeNode {
  prediction: number | string;
  feature?: number;
  threshold?: number;
  left?: TreeNode;
  right?: TreeNode;
  gain?: number;

  /** Class distribution stored at each classification leaf for probability output. */
  classProbabilities?: Record<string, number>;
}

function mean(values: number[]): number {

  return values.reduce((sum, value) => sum + value, 0) / values.length;

}

function regressionLoss(rows: PreparedRow[]): number {

  const values = rows.map((row) => Number(row.target));

  const center = mean(values);

  return values.reduce((sum, value) => sum + (value - center) ** 2, 0);

}

function classificationLoss(rows: PreparedRow[]): number {

  const counts = new Map<string, number>();

  rows.forEach((row) => {

    const label = String(row.target);

    counts.set(label, (counts.get(label) ?? 0) + 1);

  });

  const total = rows.length;

  return total - [...counts.values()].reduce((sum, count) => sum + count * count / total, 0);

}

function majorityLabel(rows: PreparedRow[]): string {

  const counts = new Map<string, number>();

  rows.forEach((row) => {

    const label = String(row.target);

    counts.set(label, (counts.get(label) ?? 0) + 1);

  });

  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0][0];

}

function buildDecisionTree(

  rows: PreparedRow[],

  task: MLTask,

  depth = 0,

  maxDepth = 5,

): TreeNode {

  const prediction = task === "regression"

    ? mean(rows.map((row) => Number(row.target)))

    : majorityLabel(rows);

  const classProbabilities = task === "classification"
    ? rows.reduce<Record<string, number>>((distribution, row) => {
        const label = String(row.target);
        distribution[label] = (distribution[label] ?? 0) + 1;
        return distribution;
      }, {})
    : undefined;
  if (classProbabilities) {
    Object.keys(classProbabilities).forEach((label) => {
      classProbabilities[label] /= rows.length;
    });
  }
  const leaf: TreeNode = { prediction, classProbabilities };

  if (depth >= maxDepth || rows.length < 6) return leaf;

  const parentLoss = task === "regression" ? regressionLoss(rows) : classificationLoss(rows);

  let bestGain = 0;

  let bestFeature = -1;

  let bestThreshold = 0;

  let bestLeft: PreparedRow[] = [];

  let bestRight: PreparedRow[] = [];

  for (let feature = 0; feature < rows[0].features.length; feature += 1) {

    const values = [...new Set(rows.map((row) => row.features[feature]))].sort((a, b) => a - b);

    if (values.length < 2) continue;

    const candidates = values.length > 20

      ? Array.from({ length: 19 }, (_, index) => values[Math.floor((index + 1) * (values.length - 1) / 20)])

      : values.slice(0, -1).map((value, index) => (value + values[index + 1]) / 2);

    for (const threshold of candidates) {

      const left = rows.filter((row) => row.features[feature] <= threshold);

      const right = rows.filter((row) => row.features[feature] > threshold);

      if (left.length < 2 || right.length < 2) continue;

      const leftLoss = task === "regression" ? regressionLoss(left) : classificationLoss(left);

      const rightLoss = task === "regression" ? regressionLoss(right) : classificationLoss(right);

      const gain = parentLoss - leftLoss - rightLoss;

      if (gain > bestGain) {

        bestGain = gain;

        bestFeature = feature;

        bestThreshold = threshold;

        bestLeft = left;

        bestRight = right;

      }

    }

  }

  if (bestFeature < 0) return leaf;

  return {

    prediction,

    feature: bestFeature,

    threshold: bestThreshold,

    left: buildDecisionTree(bestLeft, task, depth + 1, maxDepth),

    right: buildDecisionTree(bestRight, task, depth + 1, maxDepth),

    gain: bestGain,

  };

}



function collectTreeImportance(

  node: TreeNode,

  featureCount: number,

): number[] {

  const importance = Array.from({ length: featureCount }, () => 0);

  const visit = (current: TreeNode) => {

    if (current.feature !== undefined) {

      importance[current.feature] += Math.max(0, current.gain ?? 0);

    }

    if (current.left) visit(current.left);

    if (current.right) visit(current.right);

  };

  visit(node);

  return importance;

}



function toFeatureImportances(

  names: string[],

  scores: number[],

): MLFeatureImportance[] {

  const total = scores.reduce((sum, score) => sum + Math.max(0, score), 0);

  return names

    .map((name, index) => ({

      name,

      importance: total > 0 ? Math.max(0, scores[index] ?? 0) / total : 0,

    }))

    .sort((a, b) => b.importance - a.importance);

}



function predictTree(node: TreeNode, row: number[]): number | string {

  if (node.feature === undefined || node.threshold === undefined || !node.left || !node.right) {

    return node.prediction;

  }

  return predictTree(row[node.feature] <= node.threshold ? node.left : node.right, row);

}

function sigmoid(value: number): number {

  if (value >= 0) return 1 / (1 + Math.exp(-Math.min(value, 35)));

  const exp = Math.exp(Math.max(value, -35));

  return exp / (1 + exp);

}

interface LogisticModel {

  labels: string[];

  weights: number[][];

}



function trainLogisticRegression(

  features: number[][],

  targets: string[],

): LogisticModel {

  const labels = [...new Set(targets)].sort();

  const weights = labels.map(() => Array(features[0].length + 1).fill(0));

  const learningRate = 0.08;

  const iterations = 900;

  for (let iteration = 0; iteration < iterations; iteration += 1) {

    const gradients = weights.map(() => Array(features[0].length + 1).fill(0));

    for (let row = 0; row < features.length; row += 1) {

      const values = [1, ...features[row]];

      const scores = weights.map((weight) => weight.reduce((sum, value, index) => sum + value * values[index], 0));

      const maxScore = Math.max(...scores);

      const exps = scores.map((score) => Math.exp(score - maxScore));

      const denominator = exps.reduce((sum, value) => sum + value, 0) || 1;

      labels.forEach((label, classIndex) => {

        const probability = exps[classIndex] / denominator;

        const error = probability - (targets[row] === label ? 1 : 0);

        values.forEach((value, index) => { gradients[classIndex][index] += error * value; });

      });

    }

    labels.forEach((_, classIndex) => {

      weights[classIndex] = weights[classIndex].map((weight, index) =>

        weight - learningRate * (gradients[classIndex][index] / features.length + (index === 0 ? 0 : 0.001 * weight)),

      );

    });

  }

  return { labels, weights };

}



function predictLogisticRegression(model: LogisticModel, features: number[][]): string[] {

  return features.map((row) => {

    const values = [1, ...row];

    let bestIndex = 0;

    let bestScore = Number.NEGATIVE_INFINITY;

    model.weights.forEach((weight, index) => {

      const score = weight.reduce((sum, value, column) => sum + value * values[column], 0);

      if (score > bestScore) { bestScore = score; bestIndex = index; }

    });

    return model.labels[bestIndex];

  });

}



function predictLogisticClassProbabilities(
  model: LogisticModel,
  features: number[][],
): Record<string, number>[] {
  return features.map((row) => {
    const values = [1, ...row];
    const scores = model.weights.map((weight) =>
      weight.reduce((sum, value, index) => sum + value * values[index], 0),
    );
    const maxScore = Math.max(...scores);
    const exps = scores.map((score) => Math.exp(score - maxScore));
    const total = exps.reduce((sum, value) => sum + value, 0) || 1;
    return Object.fromEntries(model.labels.map((label, index) => [label, exps[index] / total]));
  });
}

function predictLogisticProbabilities(model: LogisticModel, features: number[][], positiveLabel: string): number[] {
  const positiveIndex = model.labels.indexOf(positiveLabel);
  return features.map((row) => {
    const values = [1, ...row];
    const scores = model.weights.map((weight) => weight.reduce((sum, value, index) => sum + value * values[index], 0));
    const maxScore = Math.max(...scores);
    const exps = scores.map((score) => Math.exp(score - maxScore));
    const total = exps.reduce((sum, value) => sum + value, 0) || 1;
    return positiveIndex >= 0 ? exps[positiveIndex] / total : 0;
  });
}

interface GaussianNBClassModel {

  label: string;

  prior: number;

  means: number[];

  variances: number[];

}



function trainGaussianNaiveBayes(

  features: number[][],

  targets: string[],

): GaussianNBClassModel[] {

  const labels = [...new Set(targets)].sort();

  return labels.map((label) => {

    const classRows = features.filter((_, index) => targets[index] === label);

    const means = features[0].map((_, column) => mean(classRows.map((row) => row[column])));

    const variances = features[0].map((_, column) => {

      const variance = mean(classRows.map((row) => (row[column] - means[column]) ** 2));

      return Math.max(variance, 1e-6);

    });

    return { label, prior: classRows.length / features.length, means, variances };

  });

}



function predictGaussianNaiveBayes(

  models: GaussianNBClassModel[],

  features: number[][],

): string[] {

  return features.map((row) => {

    let bestLabel = models[0].label;

    let bestScore = Number.NEGATIVE_INFINITY;

    models.forEach((model) => {

      let score = Math.log(model.prior || 1e-12);

      row.forEach((value, column) => {

        const variance = model.variances[column];

        score += -0.5 * Math.log(2 * Math.PI * variance) - ((value - model.means[column]) ** 2) / (2 * variance);

      });

      if (score > bestScore) { bestScore = score; bestLabel = model.label; }

    });

    return bestLabel;

  });

}



function predictGaussianNaiveBayesClassProbabilities(
  models: GaussianNBClassModel[],
  features: number[][],
): Record<string, number>[] {
  return features.map((row) => {
    const scores = models.map((model) => {
      let score = Math.log(model.prior || 1e-12);
      row.forEach((value, column) => {
        const variance = model.variances[column];
        score += -0.5 * Math.log(2 * Math.PI * variance)
          - ((value - model.means[column]) ** 2) / (2 * variance);
      });
      return score;
    });
    const maxScore = Math.max(...scores);
    const exps = scores.map((score) => Math.exp(score - maxScore));
    const total = exps.reduce((sum, value) => sum + value, 0) || 1;
    return Object.fromEntries(models.map((model, index) => [model.label, exps[index] / total]));
  });
}

function predictGaussianNaiveBayesProbabilities(
  models: GaussianNBClassModel[],
  features: number[][],
  positiveLabel: string,
): number[] {
  return features.map((row) => {
    const scores = models.map((model) => {
      let score = Math.log(model.prior || 1e-12);
      row.forEach((value, column) => {
        const variance = model.variances[column];
        score += -0.5 * Math.log(2 * Math.PI * variance)
          - ((value - model.means[column]) ** 2) / (2 * variance);
      });
      return score;
    });
    const maxScore = Math.max(...scores);
    const exps = scores.map((score) => Math.exp(score - maxScore));
    const total = exps.reduce((sum, value) => sum + value, 0) || 1;
    const positiveIndex = models.findIndex((model) => model.label === positiveLabel);
    return positiveIndex >= 0 ? exps[positiveIndex] / total : 0;
  });
}

function predictTreeClassProbabilities(
  node: TreeNode,
  row: number[],
  labels: string[],
): Record<string, number> {
  let current = node;
  while (current.feature !== undefined && current.threshold !== undefined && current.left && current.right) {
    current = row[current.feature] <= current.threshold ? current.left : current.right;
  }
  return Object.fromEntries(labels.map((label) => [
    label,
    current.classProbabilities?.[label] ?? Number(current.prediction === label),
  ]));
}

function predictTreeProbability(node: TreeNode, row: number[], positiveLabel: string): number {
  let current = node;
  while (current.feature !== undefined && current.threshold !== undefined && current.left && current.right) {
    current = row[current.feature] <= current.threshold ? current.left : current.right;
  }
  return current.classProbabilities?.[positiveLabel] ?? Number(current.prediction === positiveLabel);
}

function calculateBinaryROCForLabel(
  actual: string[],
  probabilities: number[],
  positiveLabel: string,
): { auc: number; curve: MLROCAnalysis["curve"] } | null {
  if (actual.length === 0 || probabilities.length !== actual.length) return null;
  const positives = actual.filter((label) => label === positiveLabel).length;
  const negatives = actual.length - positives;
  if (!positives || !negatives || probabilities.some((value) => !Number.isFinite(value) || value < 0 || value > 1)) {
    return null;
  }

  const thresholds = [...new Set([Infinity, ...probabilities])].sort((a, b) => b - a);
  const curve = thresholds.map((threshold) => {
    let truePositive = 0;
    let falsePositive = 0;
    actual.forEach((label, index) => {
      if (probabilities[index] >= threshold) {
        if (label === positiveLabel) truePositive += 1;
        else falsePositive += 1;
      }
    });
    return {
      falsePositiveRate: falsePositive / negatives,
      truePositiveRate: truePositive / positives,
      threshold: Number.isFinite(threshold) ? threshold : 1.000001,
    };
  });

  if (curve[curve.length - 1].falsePositiveRate < 1 || curve[curve.length - 1].truePositiveRate < 1) {
    curve.push({ falsePositiveRate: 1, truePositiveRate: 1, threshold: -0.000001 });
  }

  let auc = 0;
  for (let index = 1; index < curve.length; index += 1) {
    const previous = curve[index - 1];
    const current = curve[index];
    auc += (current.falsePositiveRate - previous.falsePositiveRate)
      * (previous.truePositiveRate + current.truePositiveRate) / 2;
  }
  return { auc: Math.max(0, Math.min(1, auc)), curve };
}

function calculateOneVsRestROC(
  actual: string[],
  classProbabilities: Record<string, number>[],
  labels: string[],
): MLOneVsRestROCAnalysis | null {
  if (labels.length < 3 || actual.length === 0 || classProbabilities.length !== actual.length) {
    return null;
  }

  const classes = labels.flatMap((label) => {
    const probabilities = classProbabilities.map((item) => item[label] ?? 0);
    const result = calculateBinaryROCForLabel(actual, probabilities, label);
    return result ? [{ label, auc: result.auc, curve: result.curve }] : [];
  });

  const supported = classes.filter((item) => actual.includes(item.label));
  const totalSupport = supported.reduce(
    (sum, item) => sum + actual.filter((label) => label === item.label).length,
    0,
  );
  const macroAuc = classes.length === 0
    ? 0
    : classes.reduce((sum, item) => sum + item.auc, 0) / classes.length;
  const weightedAuc = totalSupport === 0
    ? 0
    : supported.reduce(
      (sum, item) => sum + item.auc * actual.filter((label) => label === item.label).length,
      0,
    ) / totalSupport;

  const microActual: string[] = [];
  const microProbabilities: number[] = [];
  actual.forEach((actualLabel, rowIndex) => {
    labels.forEach((label) => {
      microActual.push(actualLabel === label ? "Positive" : "Negative");
      microProbabilities.push(classProbabilities[rowIndex][label] ?? 0);
    });
  });
  const micro = calculateBinaryROCForLabel(microActual, microProbabilities, "Positive");

  return {
    classes,
    macroAuc,
    weightedAuc,
    microAuc: micro?.auc ?? null,
    microCurve: micro?.curve ?? [],
  };
}

function calculateROC(actual: string[], probabilities: number[], labels: string[]): MLROCAnalysis | null {
  if (labels.length !== 2 || actual.length === 0 || probabilities.length !== actual.length) return null;
  const [negativeLabel, positiveLabel] = [...labels].sort((a, b) => a.localeCompare(b));
  const positives = actual.filter((label) => label === positiveLabel).length;
  const negatives = actual.length - positives;
  if (!positives || !negatives || probabilities.some((value) => !Number.isFinite(value))) return null;

  const thresholds = [...new Set([Infinity, ...probabilities])].sort((a, b) => b - a);
  const curve = thresholds.map((threshold) => {
    let tp = 0;
    let fp = 0;
    actual.forEach((label, index) => {
      if (probabilities[index] >= threshold) {
        if (label === positiveLabel) tp += 1;
        else fp += 1;
      }
    });
    return {
      falsePositiveRate: fp / negatives,
      truePositiveRate: tp / positives,
      threshold: Number.isFinite(threshold) ? threshold : 1.000001,
    };
  });
  if (curve[curve.length - 1].falsePositiveRate < 1 || curve[curve.length - 1].truePositiveRate < 1) {
    curve.push({ falsePositiveRate: 1, truePositiveRate: 1, threshold: -0.000001 });
  }
  let auc = 0;
  for (let index = 1; index < curve.length; index += 1) {
    const a = curve[index - 1];
    const b = curve[index];
    auc += (b.falsePositiveRate - a.falsePositiveRate) * (a.truePositiveRate + b.truePositiveRate) / 2;
  }
  return { positiveLabel, negativeLabel, auc: Math.max(0, Math.min(1, auc)), curve };
}


/**
 * Builds a binary precision-recall curve from held-out positive-class
 * probabilities. Average precision uses non-interpolated step-wise
 * integration: sum((recall_n - recall_(n-1)) * precision_n).
 */
function calculatePrecisionRecall(
  actual: string[],
  probabilities: number[],
  labels: string[],
): MLPrecisionRecallAnalysis | null {
  if (labels.length !== 2 || actual.length === 0 || probabilities.length !== actual.length) {
    return null;
  }

  const [, positiveLabel] = [...labels].sort((a, b) => a.localeCompare(b));
  const positives = actual.filter((label) => label === positiveLabel).length;

  if (
    positives === 0 ||
    positives === actual.length ||
    probabilities.some((value) => !Number.isFinite(value) || value < 0 || value > 1)
  ) {
    return null;
  }

  const thresholds = [...new Set([Infinity, ...probabilities])].sort((a, b) => b - a);
  const curve: MLPrecisionRecallAnalysis["curve"] = [
    { precision: 1, recall: 0, threshold: 1.000001 },
  ];

  for (const threshold of thresholds) {
    if (!Number.isFinite(threshold)) continue;

    let truePositive = 0;
    let falsePositive = 0;

    actual.forEach((label, index) => {
      if (probabilities[index] >= threshold) {
        if (label === positiveLabel) truePositive += 1;
        else falsePositive += 1;
      }
    });

    const predictedPositive = truePositive + falsePositive;
    const precision = predictedPositive === 0 ? 1 : truePositive / predictedPositive;
    const recall = truePositive / positives;

    const previous = curve[curve.length - 1];
    if (
      Math.abs(previous.recall - recall) > 1e-12 ||
      Math.abs(previous.precision - precision) > 1e-12
    ) {
      curve.push({ precision, recall, threshold });
    }
  }

  let averagePrecision = 0;
  for (let index = 1; index < curve.length; index += 1) {
    const previous = curve[index - 1];
    const current = curve[index];
    averagePrecision += (current.recall - previous.recall) * current.precision;
  }

  return {
    positiveLabel,
    averagePrecision: Math.max(0, Math.min(1, averagePrecision)),
    curve,
  };
}

function classificationAccuracy(actual: string[], predicted: string[]): number {

  if (actual.length === 0) return 0;

  return actual.reduce((correct, value, index) => correct + Number(value === predicted[index]), 0) / actual.length;

}



/** Model-agnostic permutation importance measured on the held-out test set. */
function calculatePermutationImportance(

  names: string[],

  testFeatures: number[][],

  actual: string[],

  predict: (features: number[][]) => string[],

): MLFeatureImportance[] {

  if (testFeatures.length === 0 || names.length === 0) return [];

  const baseline = classificationAccuracy(actual, predict(testFeatures));

  const repetitions = 8;

  const scores = names.map((_, featureIndex) => {

    let totalDrop = 0;

    for (let repetition = 0; repetition < repetitions; repetition += 1) {

      const permuted = testFeatures.map((row) => [...row]);

      const values = permuted.map((row) => row[featureIndex]);

      let seed = 173 + featureIndex * 997 + repetition * 7919;

      for (let index = values.length - 1; index > 0; index -= 1) {

        seed = (seed * 9301 + 49297) % 233280;

        const swapIndex = Math.floor((seed / 233280) * (index + 1));

        [values[index], values[swapIndex]] = [values[swapIndex], values[index]];

      }

      permuted.forEach((row, index) => { row[featureIndex] = values[index]; });

      totalDrop += baseline - classificationAccuracy(actual, predict(permuted));

    }

    return Math.max(0, totalDrop / repetitions);

  });

  return toFeatureImportances(names, scores);

}



function regressionMetrics(actual: number[], predicted: number[]): MLRegressionMetrics {

  const center = mean(actual);

  const mae = actual.reduce((sum, value, index) => sum + Math.abs(value - predicted[index]), 0) / actual.length;

  const rmse = Math.sqrt(actual.reduce((sum, value, index) => sum + (value - predicted[index]) ** 2, 0) / actual.length);

  const totalVariance = actual.reduce((sum, value) => sum + (value - center) ** 2, 0);

  const residualVariance = actual.reduce((sum, value, index) => sum + (value - predicted[index]) ** 2, 0);

  return { mae, rmse, r2: totalVariance === 0 ? 0 : 1 - residualVariance / totalVariance };

}

function classificationMetrics(actual: string[], predicted: string[]): MLClassificationMetrics {

  const labels = [...new Set([...actual, ...predicted])].sort();

  const confusionMatrix = labels.map(() => labels.map(() => 0));

  let correct = 0;

  actual.forEach((value, index) => {

    const predictedValue = predicted[index];

    if (value === predictedValue) correct += 1;

    const actualIndex = labels.indexOf(value);
    const predictedIndex = labels.indexOf(predictedValue);
    if (actualIndex >= 0 && predictedIndex >= 0) {
      confusionMatrix[actualIndex][predictedIndex] += 1;
    }

  });

  const classes = labels.map((label, index) => {
    const truePositive = confusionMatrix[index][index];
    const falsePositive = confusionMatrix.reduce(
      (sum, row, rowIndex) => sum + (rowIndex === index ? 0 : row[index]),
      0,
    );
    const falseNegative = confusionMatrix[index].reduce(
      (sum, value, columnIndex) => sum + (columnIndex === index ? 0 : value),
      0,
    );
    const support = confusionMatrix[index].reduce((sum, value) => sum + value, 0);
    const predictedCount = truePositive + falsePositive;
    const precision = predictedCount === 0 ? 0 : truePositive / predictedCount;
    const recall = support === 0 ? 0 : truePositive / support;
    const f1Score = precision + recall === 0
      ? 0
      : (2 * precision * recall) / (precision + recall);

    return { label, precision, recall, f1Score, support };
  });

  const totalSupport = classes.reduce((sum, item) => sum + item.support, 0);
  const average = (key: "precision" | "recall" | "f1Score") => ({
    macro: classes.length === 0
      ? 0
      : classes.reduce((sum, item) => sum + item[key], 0) / classes.length,
    weighted: totalSupport === 0
      ? 0
      : classes.reduce((sum, item) => sum + item[key] * item.support, 0) / totalSupport,
  });
  const precisionAverage = average("precision");
  const recallAverage = average("recall");
  const f1Average = average("f1Score");

  return {
    accuracy: actual.length === 0 ? 0 : correct / actual.length,
    correct,
    total: actual.length,
    labels,
    confusionMatrix,
    classificationReport: {
      classes,
      macroAverage: {
        precision: precisionAverage.macro,
        recall: recallAverage.macro,
        f1Score: f1Average.macro,
      },
      weightedAverage: {
        precision: precisionAverage.weighted,
        recall: recallAverage.weighted,
        f1Score: f1Average.weighted,
      },
    },
  };

}

function validateModelTask(task: MLTask, model: MLModel): void {

  const regressionModels: MLModel[] = ["linear-regression", "ridge-regression", "decision-tree-regressor"];

  const classificationModels: MLModel[] = ["knn-classifier", "logistic-regression", "decision-tree-classifier", "naive-bayes-classifier"];

  if (task === "regression" && !regressionModels.includes(model)) {

    throw new Error("Choose a regression model for the regression task.");

  }

  if (task === "classification" && !classificationModels.includes(model)) {

    throw new Error("Choose a classification model for the classification task.");

  }

}

function predictPreparedSplit(
  train: PreparedRow[],
  validation: PreparedRow[],
  task: MLTask,
  model: MLModel,
  neighbors: number,
): MLRegressionMetrics | MLClassificationMetrics {
  const normalized = normalizeFeatures(train, validation);

  if (task === "regression") {
    const actual = validation.map((row) => Number(row.target));
    let predicted: number[];

    if (model === "decision-tree-regressor") {
      const tree = buildDecisionTree(train, task);
      predicted = validation.map((row) => Number(predictTree(tree, row.features)));
    } else {
      const targets = train.map((row) => Number(row.target));
      const coefficients = trainLinearRegression(
        normalized.train,
        targets,
        model === "ridge-regression" ? 1 : 0,
      );
      predicted = predictLinearRegression(coefficients, normalized.test);
    }

    return regressionMetrics(actual, predicted);
  }

  const trainTargets = train.map((row) => String(row.target));
  const actual = validation.map((row) => String(row.target));
  let predict: (features: number[][]) => string[];

  if (model === "knn-classifier") {
    predict = (features) => trainKNN(normalized.train, trainTargets, features, neighbors);
  } else if (model === "logistic-regression") {
    const logisticModel = trainLogisticRegression(normalized.train, trainTargets);
    predict = (features) => predictLogisticRegression(logisticModel, features);
  } else if (model === "decision-tree-classifier") {
    const normalizedTrainRows = train.map((row, index) => ({
      ...row,
      features: normalized.train[index],
    }));
    const tree = buildDecisionTree(normalizedTrainRows, task);
    predict = (features) => features.map((row) => String(predictTree(tree, row)));
  } else {
    const naiveBayesModel = trainGaussianNaiveBayes(normalized.train, trainTargets);
    predict = (features) => predictGaussianNaiveBayes(naiveBayesModel, features);
  }

  return classificationMetrics(actual, predict(normalized.test));
}

function createCrossValidationFolds(
  rows: PreparedRow[],
  task: MLTask,
  requestedFolds = 5,
): PreparedRow[][] {
  let foldCount = Math.min(requestedFolds, rows.length);
  const buckets: PreparedRow[][] = Array.from({ length: foldCount }, () => []);

  if (task === "classification") {
    const groups = new Map<string, PreparedRow[]>();
    rows.forEach((row) => {
      const label = String(row.target);
      const group = groups.get(label) ?? [];
      group.push(row);
      groups.set(label, group);
    });

    const smallestClass = Math.min(...[...groups.values()].map((group) => group.length));
    foldCount = Math.min(foldCount, smallestClass);
    if (foldCount < 2) {
      throw new Error("Cross-validation requires at least two rows in every target class. Add more examples for the smallest class.");
    }

    const stratifiedBuckets: PreparedRow[][] = Array.from({ length: foldCount }, () => []);
    [...groups.entries()].sort(([a], [b]) => a.localeCompare(b)).forEach(([label, group], groupIndex) => {
      const shuffled = shuffleIndices(group.length, 811 + groupIndex * 65537);
      shuffled.forEach((rowIndex, index) => {
        stratifiedBuckets[index % foldCount].push(group[rowIndex]);
      });
    });
    return stratifiedBuckets;
  }

  const shuffled = shuffleIndices(rows.length, 2027);
  shuffled.forEach((rowIndex, index) => buckets[index % foldCount].push(rows[rowIndex]));
  return buckets;
}

function calculateCrossValidationFromFolds(
  rows: PreparedRow[],
  validationFolds: PreparedRow[][],
  task: MLTask,
  model: MLModel,
  neighbors: number,
): MLCrossValidationSummary {
  const allFolds: MLCrossValidationFold[] = validationFolds.map((validationRows, index) => {
    const validationSet = new Set(validationRows);
    const trainRows = rows.filter((row) => !validationSet.has(row));
    if (trainRows.length < 2 || validationRows.length === 0) {
      throw new Error("There are not enough rows to complete cross-validation.");
    }
    return {
      fold: index + 1,
      trainRows: trainRows.length,
      validationRows: validationRows.length,
      metrics: predictPreparedSplit(trainRows, validationRows, task, model, neighbors),
    };
  });

  if (task === "classification") {
    const accuracies = allFolds.map((fold) => (fold.metrics as MLClassificationMetrics).accuracy);
    const meanAccuracy = accuracies.reduce((sum, value) => sum + value, 0) / accuracies.length;
    const variance = accuracies.reduce((sum, value) => sum + (value - meanAccuracy) ** 2, 0) / accuracies.length;
    return {
      folds: allFolds.length,
      task,
      meanAccuracy,
      accuracyStdDev: Math.sqrt(variance),
      meanMae: null,
      meanRmse: null,
      meanR2: null,
      foldsResults: allFolds,
    };
  }

  const regressionResults = allFolds.map((fold) => fold.metrics as MLRegressionMetrics);
  const average = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;
  return {
    folds: allFolds.length,
    task,
    meanAccuracy: null,
    accuracyStdDev: null,
    meanMae: average(regressionResults.map((metrics) => metrics.mae)),
    meanRmse: average(regressionResults.map((metrics) => metrics.rmse)),
    meanR2: average(regressionResults.map((metrics) => metrics.r2)),
    foldsResults: allFolds,
  };
}

function calculateCrossValidation(
  rows: PreparedRow[],
  task: MLTask,
  model: MLModel,
  neighbors: number,
): MLCrossValidationSummary {
  return calculateCrossValidationFromFolds(
    rows,
    createCrossValidationFolds(rows, task, 5),
    task,
    model,
    neighbors,
  );
}

/**
 * Evaluates every compatible algorithm against the same deterministic folds.
 * Classification is ranked by mean accuracy (higher is better); regression is
 * ranked by mean RMSE (lower is better). Ties retain the declared model order.
 */
export function compareModels(options: {
  rows: MLDataRow[];
  targetColumn: string;
  featureColumns: string[];
  task: MLTask;
  testSize: number;
  neighbors: number;
}): MLModelComparisonSummary {
  const { rows, targetColumn, featureColumns, task, testSize, neighbors } = options;
  if (!Array.isArray(rows) || rows.length === 0) {
    throw new Error("The selected dataset has no rows available for training.");
  }

  if (!targetColumn) throw new Error("Choose a target column.");
  if (featureColumns.length === 0) throw new Error("Select at least one feature column.");
  if (new Set(featureColumns).size !== featureColumns.length) throw new Error("Remove duplicate feature columns.");
  if (featureColumns.includes(targetColumn)) throw new Error("The target column cannot also be a feature.");

  const prepared = prepareRows(rows, featureColumns, targetColumn, task);
  if (prepared.length < 5) {
    throw new Error("At least five complete rows are required for model comparison.");
  }

  // Use exactly the same deterministic partition as trainModel. The holdout
  // partition is reserved for final evaluation and is never used to rank models.
  const { train } = splitRows(
    prepared,
    testSize,
    task === "classification" ? (row) => String(row.target) : undefined,
  );
  if (train.length < 5) {
    throw new Error("At least five training rows are required for model comparison. Choose a smaller test split or add more complete rows.");
  }

  const models: MLModel[] = task === "classification"
    ? ["logistic-regression", "decision-tree-classifier", "naive-bayes-classifier", "knn-classifier"]
    : ["linear-regression", "ridge-regression", "decision-tree-regressor"];

  // Every algorithm uses identical folds built exclusively from training rows.
  const folds = createCrossValidationFolds(train, task, 5);
  const results: MLModelComparisonResult[] = models.map((model) => ({
    model,
    crossValidation: calculateCrossValidationFromFolds(train, folds, task, model, neighbors),
  }));

  const ranked = [...results].sort((a, b) => {
    if (task === "classification") {
      return (b.crossValidation.meanAccuracy ?? -Infinity) - (a.crossValidation.meanAccuracy ?? -Infinity);
    }
    return (a.crossValidation.meanRmse ?? Infinity) - (b.crossValidation.meanRmse ?? Infinity);
  });

  return {
    task,
    folds: results[0]?.crossValidation.folds ?? 0,
    results,
    bestModel: ranked[0]?.model ?? null,
  };
}

export function trainModel(options: {
  rows: MLDataRow[];
  targetColumn: string;
  featureColumns: string[];
  task: MLTask;
  model: MLModel;
  testSize: number;
  neighbors: number;
}): MLTrainingResult {
  const { rows, targetColumn, featureColumns, task, model, testSize, neighbors } = options;
  if (!Array.isArray(rows) || rows.length === 0) {
    throw new Error("The selected dataset has no rows available for training.");
  }

  if (!targetColumn) throw new Error("Choose a target column.");
  if (featureColumns.length === 0) throw new Error("Select at least one feature column.");
  if (new Set(featureColumns).size !== featureColumns.length) throw new Error("Remove duplicate feature columns.");
  if (featureColumns.includes(targetColumn)) throw new Error("The target column cannot also be a feature.");
  validateModelTask(task, model);

  const prepared = prepareRows(rows, featureColumns, targetColumn, task);
  if (prepared.length < 5) throw new Error("At least five complete rows are required for training and testing.");
  if (task === "classification" && new Set(prepared.map((row) => String(row.target))).size < 2) {
    throw new Error("Classification requires at least two target classes.");
  }

  // First reserve the final test partition. Classification then takes a
  // validation partition from the remaining development rows. The test rows
  // are not used for threshold selection or feature-importance analysis.
  const initialSplit = splitRows(
    prepared,
    testSize,
    task === "classification" ? (row) => String(row.target) : undefined,
  );
  const { train, validation, test } = task === "classification"
    ? (() => {
        if (initialSplit.train.length < 5) {
          throw new Error("At least five development rows are required before reserving a validation set. Choose a smaller test split or add more complete rows.");
        }
        const validationSplit = splitRows(
          initialSplit.train,
          0.2,
          (row) => String(row.target),
        );
        if (validationSplit.train.length < 2 || validationSplit.test.length === 0) {
          throw new Error("There are not enough development rows to create separate training and validation sets. Add more examples or choose a smaller test split.");
        }
        return {
          train: validationSplit.train,
          validation: validationSplit.test,
          test: initialSplit.test,
        };
      })()
    : { train: initialSplit.train, validation: [] as PreparedRow[], test: initialSplit.test };

  const evaluationRows = [...validation, ...test];
  const normalized = normalizeFeatures(train, evaluationRows);
  const validationFeatures = normalized.test.slice(0, validation.length);
  const testFeatures = normalized.test.slice(validation.length);
  let metrics: MLRegressionMetrics | MLClassificationMetrics;
  let predictions: MLPrediction[];
  let validationPredictions: MLPrediction[] = [];
  let featureImportances: MLFeatureImportance[] = [];

  if (task === "regression") {
    const targets = train.map((row) => Number(row.target));
    let predicted: number[];

    if (model === "decision-tree-regressor") {
      const tree = buildDecisionTree(train, task);
      predicted = test.map((row) => Number(predictTree(tree, row.features)));
      featureImportances = toFeatureImportances(featureColumns, collectTreeImportance(tree, featureColumns.length));
    } else {
      const coefficients = trainLinearRegression(
        normalized.train,
        targets,
        model === "ridge-regression" ? 1 : 0,
      );
      predicted = predictLinearRegression(coefficients, testFeatures);
      featureImportances = toFeatureImportances(featureColumns, coefficients.slice(1).map(Math.abs));
    }

    const actual = test.map((row) => Number(row.target));
    metrics = regressionMetrics(actual, predicted);
    predictions = actual.map((value, index) => ({ actual: value, predicted: predicted[index] }));
  } else {
    const trainTargets = train.map((row) => String(row.target));
    const validationActual = validation.map((row) => String(row.target));
    const actual = test.map((row) => String(row.target));
    let predict: (features: number[][]) => string[];
    let predictClassProbabilities: (features: number[][]) => Record<string, number>[];
    // Model class definitions are learned from training labels only.
    const labels = [...new Set(trainTargets)].sort((a, b) => a.localeCompare(b));
    if (labels.length < 2) {
      throw new Error("The training partition must contain at least two target classes. Add more examples or adjust the split.");
    }
    const positiveLabel = labels.length === 2 ? labels[1] : "";

    if (model === "knn-classifier") {
      const k = Math.max(1, Math.min(Math.floor(neighbors) || 1, normalized.train.length));
      predict = (features) => trainKNN(normalized.train, trainTargets, features, k);
      predictClassProbabilities = (features) => features.map((featureRow) => {
        const nearest = normalized.train.map((row, index) => ({
          label: trainTargets[index],
          distance: Math.sqrt(row.reduce((sum, value, column) => sum + (value - featureRow[column]) ** 2, 0)),
        })).sort((a, b) => a.distance - b.distance).slice(0, k);
        return Object.fromEntries(labels.map((label) => [
          label,
          nearest.filter((item) => item.label === label).length / Math.max(1, nearest.length),
        ]));
      });
    } else if (model === "logistic-regression") {
      const logisticModel = trainLogisticRegression(normalized.train, trainTargets);
      predict = (features) => predictLogisticRegression(logisticModel, features);
      predictClassProbabilities = (features) => predictLogisticClassProbabilities(logisticModel, features);
    } else if (model === "decision-tree-classifier") {
      const normalizedTrainRows = train.map((row, index) => ({ ...row, features: normalized.train[index] }));
      const tree = buildDecisionTree(normalizedTrainRows, task);
      predict = (features) => features.map((row) => String(predictTree(tree, row)));
      predictClassProbabilities = (features) => features.map((row) => predictTreeClassProbabilities(tree, row, labels));
    } else {
      const naiveBayesModel = trainGaussianNaiveBayes(normalized.train, trainTargets);
      predict = (features) => predictGaussianNaiveBayes(naiveBayesModel, features);
      predictClassProbabilities = (features) => predictGaussianNaiveBayesClassProbabilities(naiveBayesModel, features);
    }

    const validationClassProbabilities = predictClassProbabilities(validationFeatures);
    const validationPositiveProbabilities = positiveLabel
      ? validationClassProbabilities.map((item) => item[positiveLabel] ?? 0)
      : [];
    const validationPredicted = predict(validationFeatures);
    validationPredictions = validationActual.map((value, index) => ({
      actual: value,
      predicted: validationPredicted[index],
      correct: value === validationPredicted[index],
      ...(validationPositiveProbabilities.length === validationActual.length
        ? { positiveProbability: validationPositiveProbabilities[index] }
        : {}),
      ...(validationClassProbabilities.length === validationActual.length
        ? { classProbabilities: validationClassProbabilities[index] }
        : {}),
    }));

    // Feature importance is measured on the validation partition, never the
    // final test partition. A later refinement can aggregate this over CV folds.
    featureImportances = calculatePermutationImportance(
      featureColumns,
      validationFeatures,
      validationActual,
      predict,
    );

    const classProbabilities = predictClassProbabilities(testFeatures);
    const positiveProbabilities = positiveLabel
      ? classProbabilities.map((item) => item[positiveLabel] ?? 0)
      : [];
    const predicted = predict(testFeatures);
    const roc = positiveLabel ? calculateROC(actual, positiveProbabilities, labels) : null;
    const precisionRecall = positiveLabel
      ? calculatePrecisionRecall(actual, positiveProbabilities, labels)
      : null;
    const oneVsRestRoc = labels.length > 2
      ? calculateOneVsRestROC(actual, classProbabilities, labels)
      : null;
    metrics = {
      ...classificationMetrics(actual, predicted),
      roc,
      precisionRecall,
      oneVsRestRoc,
    };
    predictions = actual.map((value, index) => ({
      actual: value,
      predicted: predicted[index],
      correct: value === predicted[index],
      ...(positiveProbabilities.length === actual.length ? { positiveProbability: positiveProbabilities[index] } : {}),
      ...(classProbabilities.length === actual.length ? { classProbabilities: classProbabilities[index] } : {}),
    }));
  }

  // Cross-validation is performed only on the training partition. Validation
  // is reserved for threshold selection; the final test partition is untouched.
  const crossValidation = calculateCrossValidation(train, task, model, neighbors);

  return {
    task,
    model,
    trainRows: train.length,
    validationRows: validation.length,
    validationPredictions,
    testRows: test.length,
    featureCount: featureColumns.length,
    metrics,
    predictions,
    featureImportances,
    crossValidation,
    completedAt: new Date().toISOString(),
  };
}

export function formatMetric(value: number, digits = 4): string {

  if (!Number.isFinite(value)) return "—";

  return value.toLocaleString(undefined, { maximumFractionDigits: digits });

}

export function getNumericColumns(rows: MLDataRow[], columns: string[]): string[] {

  return columns.filter((column) => rows.some((row) => numericValue(row[column]) !== null));

}
