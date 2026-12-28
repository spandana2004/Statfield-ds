import type { QuizQuestion } from '../types/study';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // Foundations
  {
    id: 'q-01',
    topicId: 'ml-paradigms',
    chapterId: 'foundations',
    difficulty: 'Foundational',
    prompt: 'Which model family learns P(y|x) directly without estimating the full input distribution P(x)?',
    options: [
      'Generative models (e.g., Naive Bayes)',
      'Discriminative models (e.g., Logistic Regression)',
      'Density estimators (e.g., Gaussian Mixture Models)',
      'Agglomerative clustering models',
    ],
    correctIndex: 1,
    explanation:
      'Discriminative classifiers model the conditional boundary P(y|x) directly, saving model capacity when the end goal is prediction rather than generating new samples.',
  },
  {
    id: 'q-02',
    topicId: 'bias-variance',
    chapterId: 'foundations',
    difficulty: 'Foundational',
    prompt: 'Your regression model achieves RMSE = 1.2 on training data and RMSE = 9.8 on validation data. Which change is LEAST likely to help?',
    options: [
      'Collecting substantially more labeled training rows',
      'Applying stronger L2 (Ridge) regularization',
      'Increasing polynomial degree from 3 to 10',
      'Using bagging or pruning tree depth',
    ],
    correctIndex: 2,
    explanation:
      'A huge train–validation gap indicates high variance (overfitting). Raising polynomial degree increases capacity and variance further, worsening overfitting.',
  },
  {
    id: 'q-03',
    topicId: 'bias-variance',
    chapterId: 'foundations',
    difficulty: 'Intermediate',
    prompt: 'In the expected squared-error decomposition Bias² + Variance + σ², what does σ² represent?',
    options: [
      'Variance of model weights across cross-validation folds',
      'Irreducible noise inherent to unobserved factors and measurement error',
      'Optimization error from stopping gradient descent early',
      'Regularization penalty strength λ',
    ],
    correctIndex: 1,
    explanation:
      'Irreducible error σ² is the Bayes error floor intrinsic to the data-generating process itself—no model architecture can reduce it below σ².',
  },
  {
    id: 'q-04',
    topicId: 'overfitting-regularization',
    chapterId: 'foundations',
    difficulty: 'Foundational',
    prompt: 'A learning curve shows both training error and validation error flattening together at a high error value as n increases. What should you try first?',
    options: [
      'Double the training dataset size',
      'Increase regularization penalty strength',
      'Add informative nonlinear features or increase model capacity',
      'Add dropout to hidden layers',
    ],
    correctIndex: 2,
    explanation:
      'High converging train and validation curves signal underfitting (high bias). More data alone will not move the plateau—the model needs richer signal or capacity.',
  },

  // Data Prep
  {
    id: 'q-05',
    topicId: 'eda-diagnostics',
    chapterId: 'data-prep',
    difficulty: 'Intermediate',
    prompt: 'Two variables exhibit a crisp U-shaped relationship y = x² centered symmetrically at 0. What will Pearson correlation roughly equal?',
    options: ['+1.0', '-1.0', 'Approximately 0', 'Undefined'],
    correctIndex: 2,
    explanation:
      'Pearson correlation captures only linear association. Symmetric quadratic patterns cancel positive and negative covariance, producing near-zero Pearson r.',
  },
  {
    id: 'q-06',
    topicId: 'feature-scaling',
    chapterId: 'data-prep',
    difficulty: 'Foundational',
    prompt: 'For which algorithm is feature scaling generally unnecessary?',
    options: ['K-Nearest Neighbors', 'XGBoost', 'RBF-Kernel SVM', 'Principal Component Analysis'],
    correctIndex: 1,
    explanation:
      'Tree ensembles split on rank-order thresholds, making them invariant to monotonic feature rescaling. Distance, kernel, PCA, and regularized linear models all depend on scale.',
  },
  {
    id: 'q-07',
    topicId: 'feature-scaling',
    chapterId: 'data-prep',
    difficulty: 'Intermediate',
    prompt: 'Why does fitting StandardScaler on the full dataset before train_test_split cause trouble?',
    options: [
      'It doubles memory consumption',
      'It leaks test distribution mean and variance into training',
      'It converts numeric columns into categorical strings',
      'It forces tree models to fail convergence',
    ],
    correctIndex: 1,
    explanation:
      'Estimating μ and σ from the full dataset contaminates training with held-out test statistics (data leakage), artificially biasing evaluation upward.',
  },
  {
    id: 'q-08',
    topicId: 'categorical-encoding',
    chapterId: 'data-prep',
    difficulty: 'Intermediate',
    prompt: 'You have an unordered ZIP code column with 4,000 unique values for a logistic regression model. What is the strongest encoding approach?',
    options: [
      'Assign arbitrary integers 1 to 4,000',
      'Out-of-fold smoothed target encoding',
      'Global in-sample target encoding using the full dataset',
      'One-hot encode without regularization and keep all 4,000 columns',
    ],
    correctIndex: 1,
    explanation:
      'Out-of-fold smoothed target encoding shrinks rare ZIP codes toward the global mean while avoiding target leakage and massive sparse dimensionality.',
  },
  {
    id: 'q-09',
    topicId: 'feature-selection',
    chapterId: 'data-prep',
    difficulty: 'Intermediate',
    prompt: 'Why is permutation importance often preferred over default Gini impurity importance?',
    options: [
      'It runs without needing a validation set',
      'It avoids inflating importance for high-cardinality features and measures real score drops',
      'It automatically removes correlated columns',
      'It guarantees causal interpretation',
    ],
    correctIndex: 1,
    explanation:
      'Impurity-based importance favors continuous and high-cardinality predictors with many candidate splits; permutation importance tests real out-of-sample degradation.',
  },
  {
    id: 'q-10',
    topicId: 'cleaning-imbalance',
    chapterId: 'data-prep',
    difficulty: 'Intermediate',
    prompt: 'High-income survey respondents systematically decline to report salary. Which missingness type is this?',
    options: ['MCAR', 'MAR', 'MNAR', 'Deterministic truncation'],
    correctIndex: 2,
    explanation:
      'Because missingness depends on the unobserved value itself (salary magnitude), it is Missing Not At Random (MNAR). Adding an explicit indicator flag preserves that signal.',
  },
  {
    id: 'q-11',
    topicId: 'cleaning-imbalance',
    chapterId: 'data-prep',
    difficulty: 'Foundational',
    prompt: 'When applying SMOTE to a 2% fraud dataset, where should synthetic samples be generated?',
    options: [
      'Across the entire dataset before splitting',
      'Only inside the training fold, never in validation or test sets',
      'Only in the test set to balance accuracy',
      'Only after dropping all negative rows',
    ],
    correctIndex: 1,
    explanation:
      'Synthesizing minority points before splitting leaks near-duplicate examples into evaluation. Validation and test sets must preserve true real-world class prevalence.',
  },

  // Classical ML
  {
    id: 'q-12',
    topicId: 'linear-regularized',
    chapterId: 'classical-ml',
    difficulty: 'Foundational',
    prompt: 'Which penalty produces sparse linear models by driving weak feature weights to exact zero?',
    options: ['OLS (no penalty)', 'Ridge (L2)', 'Lasso (L1)', 'Log-loss scaling'],
    correctIndex: 2,
    explanation:
      'Lasso’s L1 diamond constraint meets elliptical MSE contours at coordinate-axis corners, setting irrelevant coefficients identically to zero.',
  },
  {
    id: 'q-13',
    topicId: 'linear-regularized',
    chapterId: 'classical-ml',
    difficulty: 'Intermediate',
    prompt: 'Which assumption is required specifically for valid small-sample t-tests/p-values in OLS (not for unbiased coefficients)?',
    options: [
      'Features X must each follow a Gaussian distribution',
      'Residuals/errors are approximately normally distributed',
      'Target y must be strictly positive',
      'All features must lie in [0, 1]',
    ],
    correctIndex: 1,
    explanation:
      'OLS assumes errors/residuals—not raw input predictors X—are normally distributed for exact small-sample inference.',
  },
  {
    id: 'q-14',
    topicId: 'logistic-naive-bayes',
    chapterId: 'classical-ml',
    difficulty: 'Foundational',
    prompt: 'In logistic regression, a coefficient of w₁ = +0.693 on a binary indicator means holding other features fixed:',
    options: [
      'Probability increases by 0.693',
      'Odds of the positive class approximately double (e^0.693 ≈ 2)',
      'Target mean rises by 69.3%',
      'Decision threshold shifts to 0.693',
    ],
    correctIndex: 1,
    explanation:
      'Logistic regression is linear in log-odds. A +1 unit change in x₁ multiplies the odds ratio by exp(w₁) ≈ 2.',
  },
  {
    id: 'q-15',
    topicId: 'logistic-naive-bayes',
    chapterId: 'classical-ml',
    difficulty: 'Intermediate',
    prompt: 'Why is unregularized logistic regression unable to converge cleanly on perfectly linearly separable data?',
    options: [
      'The Hessian becomes negative definite',
      'Weights drift toward ±∞ chasing probabilities of exact 0 and 1',
      'Sigmoid cannot output values above 0.5',
      'Log-loss becomes non-convex',
    ],
    correctIndex: 1,
    explanation:
      'Log-loss keeps decreasing infinitesimally as margins grow, driving weights to infinity unless an L1/L2 penalty bounds them.',
  },
  {
    id: 'q-16',
    topicId: 'knn-svm',
    chapterId: 'classical-ml',
    difficulty: 'Intermediate',
    prompt: 'In a soft-margin RBF SVM, what happens when you dramatically increase C and γ together?',
    options: [
      'Wider margin, higher bias, smoother boundary',
      'Tighter margin, localized islands around points, higher overfitting risk',
      'Exact equivalence to linear regression',
      'Lower training accuracy on separable data',
    ],
    correctIndex: 1,
    explanation:
      'Large C penalizes training mistakes heavily (narrow margin) and large γ shrinks RBF width, memorizing tight pockets around individual training points.',
  },
  {
    id: 'q-17',
    topicId: 'trees-ensembles',
    chapterId: 'classical-ml',
    difficulty: 'Intermediate',
    prompt: 'Why does Random Forest randomly restrict candidate features at each split instead of only bootstrapping rows?',
    options: [
      'To save GPU VRAM',
      'To decorrelate trees so dominant predictors do not force identical root splits',
      'To increase bias deliberately for interpretability',
      'To extrapolate smoothly outside training target ranges',
    ],
    correctIndex: 1,
    explanation:
      'Averaging strongly correlated trees hits a high variance floor; random feature subsets force diverse splits and unlock larger variance reduction.',
  },
  {
    id: 'q-18',
    topicId: 'trees-ensembles',
    chapterId: 'classical-ml',
    difficulty: 'Foundational',
    prompt: 'A regression Random Forest was trained on house prices between $100k and $900k. What can it predict for a mansion twice as large as any training home?',
    options: [
      'Smoothly around $1.8M via linear trend',
      'At most approximately $900k (bounded by training leaves)',
      'Negative price due to variance explosion',
      'Exact extrapolation determined by Gini gain',
    ],
    correctIndex: 1,
    explanation:
      'Decision trees and their averages output combinations of training leaf means—they cannot extrapolate beyond the observed target range.',
  },
  {
    id: 'q-19',
    topicId: 'clustering-algorithms',
    chapterId: 'classical-ml',
    difficulty: 'Foundational',
    prompt: 'Which clustering algorithm discovers crescent-shaped clusters naturally and explicitly tags sparse outliers as noise?',
    options: ['K-Means', 'K-Means++', 'DBSCAN', 'Single-feature quantile binning'],
    correctIndex: 2,
    explanation:
      'DBSCAN connects density-reachable core points within radius ε, discovering non-convex shapes and flagging isolated points as noise (−1).',
  },
  {
    id: 'q-20',
    topicId: 'clustering-algorithms',
    chapterId: 'classical-ml',
    difficulty: 'Intermediate',
    prompt: 'Why can you not pick K in K-Means simply by choosing the K with the lowest inertia?',
    options: [
      'Inertia is undefined for K > 5',
      'Inertia monotonically decreases to 0 as K approaches n',
      'Inertia ignores distance scaling',
      'Inertia rises with more centroids',
    ],
    correctIndex: 1,
    explanation:
      'Every extra centroid splits a cluster and shrinks or preserves sum of squared distances, hitting zero at K = n where each point is its own cluster.',
  },
  {
    id: 'q-21',
    topicId: 'dimensionality-reduction',
    chapterId: 'classical-ml',
    difficulty: 'Intermediate',
    prompt: 'For a 4-class classification dataset with 50 features, what is the maximum number of LDA components?',
    options: ['50', '4', '3', '2'],
    correctIndex: 2,
    explanation:
      'The between-class scatter matrix has rank at most C − 1, so Linear Discriminant Analysis yields at most 4 − 1 = 3 projection axes.',
  },
  {
    id: 'q-22',
    topicId: 'dimensionality-reduction',
    chapterId: 'classical-ml',
    difficulty: 'Advanced',
    prompt: 'Keeping the top PCA components explaining 95% of feature variance still drops accuracy sharply. Why?',
    options: [
      'PCA flips target labels randomly',
      'The discriminative signal may live primarily inside the low-variance 5% directions',
      'SVD cannot operate on centered data',
      'PCA always increases variance',
    ],
    correctIndex: 1,
    explanation:
      'Because PCA is unsupervised, it preserves input variance without consulting y—sometimes discarding subtle low-variance axes most predictive of class separation.',
  },

  // Evaluation
  {
    id: 'q-23',
    topicId: 'validation-strategies',
    chapterId: 'evaluation',
    difficulty: 'Foundational',
    prompt: 'You are predicting next-week store sales using 3 years of daily records. Which validation strategy avoids future leakage?',
    options: [
      'Shuffled 5-fold cross-validation',
      'TimeSeriesSplit (rolling or expanding forward window)',
      'Leave-one-out random holdout',
      'Bootstrap resampling over all dates',
    ],
    correctIndex: 1,
    explanation:
      'TimeSeriesSplit strictly trains on past observations and validates on future periods, mirroring real production forecasting.',
  },
  {
    id: 'q-24',
    topicId: 'classification-metrics',
    chapterId: 'evaluation',
    difficulty: 'Foundational',
    prompt: 'An email spam filter aggressively blocks legitimate job offers. Which metric specifically penalizes those false positives?',
    options: ['Recall', 'Sensitivity', 'Precision', 'True Negative Rate only'],
    correctIndex: 2,
    explanation:
      'Precision = TP / (TP + FP). Every legitimate email flagged as spam is a False Positive, lowering precision directly.',
  },
  {
    id: 'q-25',
    topicId: 'classification-metrics',
    chapterId: 'evaluation',
    difficulty: 'Intermediate',
    prompt: 'On a 0.2% rare-disease screening dataset, two models tie at ROC-AUC = 0.96. Which curve best exposes false-alarm burden?',
    options: ['Precision-Recall (PR) curve', 'Learning curve', 'Elbow curve', 'Normal Q-Q plot'],
    correctIndex: 0,
    explanation:
      'Precision ignores the huge TN denominator that makes FPR look artificially tiny in ROC space, immediately highlighting false-positive volume.',
  },
  {
    id: 'q-26',
    topicId: 'regression-metrics-loss',
    chapterId: 'evaluation',
    difficulty: 'Intermediate',
    prompt: 'To predict a target distribution with heavy right skew such that optimal forecasts equal the conditional median, train using:',
    options: ['MSE (L2 loss)', 'MAE (L1 loss)', 'R² maximization', 'Cross-entropy'],
    correctIndex: 1,
    explanation:
      'MAE penalizes absolute residuals linearly, whose Bayes-optimal constant minimizing expected loss is the median rather than the mean.',
  },
  {
    id: 'q-27',
    topicId: 'regression-metrics-loss',
    chapterId: 'evaluation',
    difficulty: 'Foundational',
    prompt: 'Your linear model scores R² = −0.18 on the held-out test set. What does this mean?',
    options: [
      'A sign bug inverted the target column',
      'Predictions perform worse than simply predicting the constant mean baseline',
      'R² is mathematically impossible to be negative',
      'Variance Inflation Factor equals 0.18',
    ],
    correctIndex: 1,
    explanation:
      'R² = 1 − SSE/SST. On unseen data, a badly overfitted model can produce SSE > SST, driving R² below zero.',
  },
  {
    id: 'q-28',
    topicId: 'hyperparameter-tuning',
    chapterId: 'evaluation',
    difficulty: 'Intermediate',
    prompt: 'When evaluating 30 hyperparameter trials on a deep model with limited budget, which sampling scale is correct for learning rate?',
    options: [
      'Uniform linear range [0.0001, 0.1]',
      'Log-uniform range [1e-4, 1e-1]',
      'Discrete integers [1, 30]',
      'Constant default without tuning',
    ],
    correctIndex: 1,
    explanation:
      'Linear sampling spends 90% of trials between 0.01 and 0.1, starving the critical orders of magnitude between 1e-4 and 1e-2.',
  },

  // Deep Learning & Interpretability
  {
    id: 'q-29',
    topicId: 'neural-foundations',
    chapterId: 'deep-learning',
    difficulty: 'Foundational',
    prompt: 'Why is Sigmoid discouraged inside hidden layers of deep neural networks?',
    options: [
      'It is not differentiable at zero',
      'Its maximum derivative is 0.25 and it saturates at tails, causing vanishing gradients',
      'It outputs unbounded positive numbers',
      'It prevents binary classification outputs',
    ],
    correctIndex: 1,
    explanation:
      'Repeatedly multiplying gradients ≤ 0.25 across layers rapidly shrinks updates toward zero in early layers.',
  },
  {
    id: 'q-30',
    topicId: 'optimization-training',
    chapterId: 'deep-learning',
    difficulty: 'Intermediate',
    prompt: 'What is the main advantage of AdamW over standard Adam with L2 loss regularization?',
    options: [
      'AdamW removes momentum entirely',
      'AdamW decouples weight decay from adaptive gradient scaling',
      'AdamW uses closed-form matrix inversion',
      'AdamW eliminates the need for learning rate schedules',
    ],
    correctIndex: 1,
    explanation:
      'In vanilla Adam, L2 penalty gradients get rescaled by 1/√v_t, weakening decay on large-gradient weights. AdamW applies weight decay directly to weights.',
  },
  {
    id: 'q-31',
    topicId: 'dl-regularization',
    chapterId: 'deep-learning',
    difficulty: 'Intermediate',
    prompt: 'During PyTorch evaluation you forget model.eval(). Which two layers behave incorrectly?',
    options: [
      'Linear and ReLU',
      'Dropout and BatchNorm',
      'Embedding and Softmax',
      'CrossEntropyLoss and Flatten',
    ],
    correctIndex: 1,
    explanation:
      'Without model.eval(), Dropout keeps dropping activations stochastically and BatchNorm normalizes using noisy mini-batch stats instead of running population averages.',
  },
  {
    id: 'q-32',
    topicId: 'interpretability-xai',
    chapterId: 'deep-learning',
    difficulty: 'Intermediate',
    prompt: 'Which mathematical property guarantees that a single prediction’s SHAP values sum exactly to f(x) − E[f(x)]?',
    options: ['Sparsity', 'Local accuracy (efficiency)', 'Homoscedasticity', 'Orthogonality'],
    correctIndex: 1,
    explanation:
      'Shapley attributions satisfy local accuracy, missingness, and consistency—decomposing the difference between baseline expectation and prediction additively.',
  },

  // Stats & Prob
  {
    id: 'q-33',
    topicId: 'clt-hypothesis',
    chapterId: 'stats-prob',
    difficulty: 'Foundational',
    prompt: 'An A/B test yields p = 0.04. Which interpretation is statistically accurate?',
    options: [
      'There is a 96% chance the new variant beats control',
      'There is a 4% chance the null hypothesis is true',
      'If the null hypothesis were true, results this extreme or more would occur 4% of the time',
      'Conversion rate increased by 4%',
    ],
    correctIndex: 2,
    explanation:
      'A p-value always conditions on H₀ being true; it never directly equals the posterior probability that H₀ or H₁ is true.',
  },
  {
    id: 'q-34',
    topicId: 'clt-hypothesis',
    chapterId: 'stats-prob',
    difficulty: 'Intermediate',
    prompt: 'To halve the width of your 95% confidence interval for a sample mean, how must sample size n change?',
    options: ['Double (2n)', 'Quadruple (4n)', 'Increase by √2', 'Keep n equal and raise α'],
    correctIndex: 1,
    explanation:
      'Confidence interval margin scales with σ / √n, so cutting error in half requires multiplying n by 2² = 4.',
  },
  {
    id: 'q-35',
    topicId: 'bayes-ab-testing',
    chapterId: 'stats-prob',
    difficulty: 'Intermediate',
    prompt: 'A fraud detector has 99% sensitivity and 99% specificity, while real fraud rate is 0.1%. Roughly what fraction of flagged transactions are actually fraudulent?',
    options: ['99%', '50%', 'About 9%', '0.1%'],
    correctIndex: 2,
    explanation:
      'Per 100,000 transactions: 100 are fraud (99 flagged); 99,900 are legitimate (999 falsely flagged). Precision = 99 / (99 + 999) ≈ 9.0%.',
  },
  {
    id: 'q-36',
    topicId: 'bayes-ab-testing',
    chapterId: 'stats-prob',
    difficulty: 'Foundational',
    prompt: 'A 50/50 split A/B test logs 502,100 users in Control and 497,900 in Treatment (SRM p < 0.0001). What should you do?',
    options: [
      'Proceed to analyze conversion lift normally',
      'Stop and debug randomization/logging imbalance before trusting any metric',
      'Switch to a one-sided t-test',
      'Drop 4,200 random control users manually',
    ],
    correctIndex: 1,
    explanation:
      'A severe Sample Ratio Mismatch indicates systematic assignment, crash, or telemetry bias—making downstream comparisons invalid until root-caused.',
  },

  // NLP, Transformers & MLOps
  {
    id: 'q-37',
    topicId: 'nlp-embeddings',
    chapterId: 'nlp-mlops',
    difficulty: 'Foundational',
    prompt: 'In TF-IDF, why multiply term frequency by log(N / df)?',
    options: [
      'To turn vectors into unit-length probabilities',
      'To downweight common corpus-wide words while highlighting rare discriminative terms',
      'To preserve exact word ordering across sentences',
      'To guarantee Gaussian residuals',
    ],
    correctIndex: 1,
    explanation:
      'Inverse Document Frequency dampens ubiquitous terms like “the” or “is” that appear in nearly every document.',
  },
  {
    id: 'q-38',
    topicId: 'transformers-attention',
    chapterId: 'nlp-mlops',
    difficulty: 'Intermediate',
    prompt: 'Why does scaled dot-product attention divide QKᵀ by √d_k?',
    options: [
      'To convert matrix multiplication into linear complexity',
      'To keep dot-product variance near 1 so Softmax avoids gradient-killing saturation',
      'To enforce causal future-token masking',
      'To compress vocabulary size',
    ],
    correctIndex: 1,
    explanation:
      'When Q and K have unit variance, dot products have variance d_k. Dividing by √d_k prevents large logits from saturating Softmax tails.',
  },
  {
    id: 'q-39',
    topicId: 'transformers-attention',
    chapterId: 'nlp-mlops',
    difficulty: 'Foundational',
    prompt: 'How does standard self-attention compute/memory scale with sequence length n?',
    options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(1)'],
    correctIndex: 2,
    explanation:
      'Every token attends to every other token, forming an n×n attention score matrix scaling quadratically in sequence length.',
  },
  {
    id: 'q-40',
    topicId: 'mlops-drift',
    chapterId: 'nlp-mlops',
    difficulty: 'Intermediate',
    prompt: 'Your credit default model receives identical applicant feature distributions P(X), yet actual defaults spike after an interest-rate shock. What occurred?',
    options: [
      'Pure covariate/data drift',
      'Concept drift (P(Y|X) changed)',
      'Dummy variable trap',
      'Vanishing gradient',
    ],
    correctIndex: 1,
    explanation:
      'When the statistical relationship between unchanged inputs X and target Y shifts due to macro conditions, that is concept drift.',
  },
  {
    id: 'q-41',
    topicId: 'mlops-drift',
    chapterId: 'nlp-mlops',
    difficulty: 'Intermediate',
    prompt: 'A production feature’s Population Stability Index (PSI) jumps from 0.04 to 0.34 overnight. What is the best immediate action?',
    options: [
      'Ignore until quarterly retraining',
      'Audit upstream ETL pipelines/schema changes for broken data before retraining',
      'Increase decision threshold randomly',
      'Switch from XGBoost to KNN immediately',
    ],
    correctIndex: 1,
    explanation:
      'PSI > 0.25 signals severe shift. Sudden overnight spikes are frequently pipeline bugs, unit changes, or missing-value defaults—retraining on corrupted data amplifies failure.',
  },
  {
    id: 'q-42',
    topicId: 'ml-paradigms',
    chapterId: 'foundations',
    difficulty: 'Foundational',
    prompt: 'Predicting whether a customer subscribes (yes/no) using past clicks and tenure is which task?',
    options: [
      'Unsupervised dimensionality reduction',
      'Supervised binary classification',
      'Supervised continuous regression',
      'Density-based clustering',
    ],
    correctIndex: 1,
    explanation:
      'Labeled historical outcomes with two discrete classes define a supervised binary classification problem.',
  },
  {
    id: 'q-43',
    topicId: 'trees-ensembles',
    chapterId: 'classical-ml',
    difficulty: 'Intermediate',
    prompt: 'In Gradient Boosting, what does each newly added regression tree fit directly?',
    options: [
      'Random bootstrap target labels independently',
      'The negative gradient of the loss function with respect to current ensemble predictions',
      'Principal components of the residuals',
      'Raw unscaled feature means',
    ],
    correctIndex: 1,
    explanation:
      'Functional gradient descent fits each sequential weak tree to pseudo-residuals (−∂L/∂ŷ), which simplify to plain residuals (y − ŷ) for squared error.',
  },
  {
    id: 'q-44',
    topicId: 'classification-metrics',
    chapterId: 'evaluation',
    difficulty: 'Intermediate',
    prompt: 'If you raise a binary classifier’s decision threshold τ from 0.3 to 0.8 (keeping probabilities fixed), what generally happens?',
    options: [
      'Recall rises and Precision falls',
      'Precision tends to rise while Recall falls',
      'Both Precision and Recall must fall to 0',
      'ROC-AUC increases',
    ],
    correctIndex: 1,
    explanation:
      'A stricter threshold flags fewer positives—reducing false positives (raising precision) while missing more true positives (lowering recall). Threshold choice never changes ROC-AUC.',
  },
  {
    id: 'q-45',
    topicId: 'transformers-attention',
    chapterId: 'nlp-mlops',
    difficulty: 'Foundational',
    prompt: 'Why must Transformers add positional encodings to token embeddings?',
    options: [
      'To stabilize Adam momentum',
      'Because self-attention is otherwise permutation-equivariant and blind to token order',
      'To eliminate Softmax computation',
      'To turn encoders into decision trees',
    ],
    correctIndex: 1,
    explanation:
      'Without positional signals, swapping two words in a sequence produces the exact same attention interactions.',
  },
  {
    id: 'q-46',
    topicId: 'categorical-encoding',
    chapterId: 'data-prep',
    difficulty: 'Foundational',
    prompt: 'Why does the dummy variable trap not cause singularity errors in Ridge regression?',
    options: [
      'Ridge automatically deletes text columns',
      'Adding λI to XᵀX makes the matrix strictly positive-definite and invertible',
      'Ridge uses decision splits instead of matrix math',
      'Ridge restricts targets to binary values',
    ],
    correctIndex: 1,
    explanation:
      'The L2 penalty λI shifts every eigenvalue upward by λ > 0, guaranteeing invertibility even under exact collinearity.',
  },
  {
    id: 'q-47',
    topicId: 'optimization-training',
    chapterId: 'deep-learning',
    difficulty: 'Intermediate',
    prompt: 'Training loss oscillates wildly back and forth and diverges to NaN within 2 epochs. What is the first fix?',
    options: [
      'Increase batch size to 1',
      'Lower the learning rate and add gradient norm clipping if needed',
      'Remove all validation data',
      'Replace ReLU with Sigmoid',
    ],
    correctIndex: 1,
    explanation:
      'An oversized learning rate overshoots valley walls on each update, amplifying loss exponentially. Cutting η and clipping exploding gradients stabilizes training immediately.',
  },
  {
    id: 'q-48',
    topicId: 'bayes-ab-testing',
    chapterId: 'stats-prob',
    difficulty: 'Intermediate',
    prompt: 'Why should an e-commerce checkout experiment typically run for at least 1–2 full calendar weeks?',
    options: [
      'Because p-values cannot be calculated under 7 days',
      'To average out day-of-week seasonality and dampen initial novelty effects',
      'To guarantee 100% statistical power regardless of traffic',
      'Because Chi-square tests require 14 groups',
    ],
    correctIndex: 1,
    explanation:
      'User intent and conversion differ markedly between weekdays and weekends, and novelty/primacy bias skews early reads.',
  },
];
