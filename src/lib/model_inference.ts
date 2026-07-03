export interface Scaler {
  mean: number[];
  scale: number[];
  var: number[];
}

export interface LogisticRegressionParams {
  coef: number[];
  intercept: number;
}

export interface TreeNode {
  is_leaf: boolean;
  value?: number[]; // probabilities for [class 0, class 1]
  feature_idx?: number;
  threshold?: number;
  left?: TreeNode;
  right?: TreeNode;
}

export interface RandomForestParams {
  estimators: TreeNode[];
}

export interface SVMParams {
  coef: number[];
  intercept: number;
}

export interface NaiveBayesParams {
  class_prior: number[];
  theta: number[][];
  var: number[][];
}

export interface KNNParams {
  n_neighbors: number;
  X_train: number[][];
  y_train: number[];
}

export interface ModelParameters {
  scaler: Scaler;
  feature_names: string[];
  logistic_regression: LogisticRegressionParams;
  decision_tree: TreeNode;
  random_forest: RandomForestParams;
  svm_linear: SVMParams;
  naive_bayes: NaiveBayesParams;
  knn: KNNParams;
}

/**
 * Scale raw features using StandardScaler parameters
 */
export function scaleFeatures(features: number[], scaler: Scaler): number[] {
  return features.map((x, i) => (x - scaler.mean[i]) / scaler.scale[i]);
}

/**
 * Logistic Regression Prediction
 */
export function predictLogisticRegression(scaled: number[], params: LogisticRegressionParams) {
  let z = params.intercept;
  for (let i = 0; i < scaled.length; i++) {
    z += scaled[i] * params.coef[i];
  }
  const probability = 1.0 / (1.0 + Math.exp(-z));
  const prediction = probability >= 0.5 ? 1 : 0;
  return { prediction, probability };
}

/**
 * Decision Tree Prediction
 */
export function predictDecisionTree(scaled: number[], root: TreeNode) {
  function traverse(node: TreeNode): number[] {
    if (node.is_leaf) {
      return node.value!;
    }
    const val = scaled[node.feature_idx!];
    if (val <= node.threshold!) {
      return traverse(node.left!);
    } else {
      return traverse(node.right!);
    }
  }
  const value = traverse(root);
  const probability = value[1];
  const prediction = probability >= 0.5 ? 1 : 0;
  return { prediction, probability };
}

/**
 * Random Forest Prediction
 */
export function predictRandomForest(scaled: number[], params: RandomForestParams) {
  let sumP1 = 0;
  for (const tree of params.estimators) {
    function traverse(node: TreeNode): number[] {
      if (node.is_leaf) {
        return node.value!;
      }
      const val = scaled[node.feature_idx!];
      if (val <= node.threshold!) {
        return traverse(node.left!);
      } else {
        return traverse(node.right!);
      }
    }
    const val = traverse(tree);
    sumP1 += val[1];
  }
  const probability = sumP1 / params.estimators.length;
  const prediction = probability >= 0.5 ? 1 : 0;
  return { prediction, probability };
}

/**
 * Support Vector Machine (Linear) Prediction
 */
export function predictSVM(scaled: number[], params: SVMParams) {
  let df = params.intercept;
  for (let i = 0; i < scaled.length; i++) {
    df += scaled[i] * params.coef[i];
  }
  const prediction = df >= 0.0 ? 1 : 0;
  // Map linear decision function margin roughly to a probability for presentation
  const probability = 1.0 / (1.0 + Math.exp(-df));
  return { prediction, probability, decisionValue: df };
}

/**
 * Gaussian Naive Bayes Prediction
 */
export function predictNaiveBayes(scaled: number[], params: NaiveBayesParams) {
  const logLikelihoods: number[] = [];
  for (let c = 0; c < 2; c++) {
    let logProb = Math.log(params.class_prior[c]);
    for (let j = 0; j < scaled.length; j++) {
      const mean = params.theta[c][j];
      const variance = params.var[c][j];
      logProb -= 0.5 * (Math.log(2.0 * Math.PI * variance) + Math.pow(scaled[j] - mean, 2) / variance);
    }
    logLikelihoods.push(logProb);
  }
  
  // Convert log likelihoods to probability via softmax-like normalization for display
  const maxLog = Math.max(...logLikelihoods);
  const exps = logLikelihoods.map(l => Math.exp(l - maxLog));
  const sumExps = exps.reduce((a, b) => a + b, 0);
  const probability = exps[1] / sumExps;
  const prediction = logLikelihoods[1] >= logLikelihoods[0] ? 1 : 0;
  return { prediction, probability };
}

/**
 * K-Nearest Neighbors Prediction
 */
export function predictKNN(scaled: number[], params: KNNParams) {
  const distances: { dist: number; label: number }[] = [];
  const X_train = params.X_train;
  const y_train = params.y_train;
  
  for (let i = 0; i < X_train.length; i++) {
    let sumSq = 0;
    const row = X_train[i];
    for (let j = 0; j < scaled.length; j++) {
      sumSq += Math.pow(row[j] - scaled[j], 2);
    }
    distances.push({ dist: Math.sqrt(sumSq), label: y_train[i] });
  }
  
  // Sort ascending by Euclidean distance
  distances.sort((a, b) => a.dist - b.dist);
  
  // Majority vote among n_neighbors
  let count1 = 0;
  for (let i = 0; i < params.n_neighbors; i++) {
    if (distances[i].label === 1) {
      count1++;
    }
  }
  
  const probability = count1 / params.n_neighbors;
  const prediction = probability >= 0.5 ? 1 : 0;
  return { prediction, probability };
}
