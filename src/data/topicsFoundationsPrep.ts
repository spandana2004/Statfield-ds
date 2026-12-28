import type { Topic } from '../types/study';

export const TOPICS_FOUNDATIONS_PREP: Topic[] = [
  {
    id: 'ml-paradigms',
    chapterId: 'foundations',
    order: 1,
    title: 'Supervised, Unsupervised & Reinforcement Learning',
    shortSummary:
      'How problem framing determines your objective function, label requirements, and evaluation criteria.',
    readMinutes: 5,
    difficulty: 'Foundational',
    interviewWeight: 'Essential',
    keyTakeaway:
      'Start every modeling interview by clarifying whether ground-truth labels exist, whether the target is continuous or discrete, and whether decisions affect future data.',
    sections: [
      {
        heading: 'Core Learning Paradigms',
        paragraphs: [
          'Machine learning approaches are organized by the feedback signal available during training. Supervised learning observes paired inputs and labels to learn a direct mapping function, minimizing prediction error against known ground truth.',
          'Unsupervised learning discovers latent structure—clusters, density manifolds, or low-rank factors—strictly from input features without labels. Semi-supervised and self-supervised learning bridge both worlds by learning representations from large unlabeled corpora and fine-tuning on scarce labels.',
          'Reinforcement learning models sequential decision-making where an agent chooses actions in an environment to maximize cumulative discounted reward, balancing exploration of unknown actions against exploitation of known payoff.',
        ],
        formula: {
          latex: '\\hat{f} = \\arg\\min_{f \\in \\mathcal{F}} \\; \\frac{1}{n} \\sum_{i=1}^{n} \\mathcal{L}\\bigl(y_i, f(\\mathbf{x}_i)\\bigr) + \\lambda \\Omega(f)',
          caption: 'Empirical risk minimization with optional complexity penalty Ω(f) governing supervised learning.',
        },
      },
      {
        heading: 'Choosing the Right Framing',
        paragraphs: [
          'Many real-world interview prompts can be framed in more than one way. Customer churn can be binary classification (will they churn in 30 days?), survival analysis (time until churn), or regression (expected remaining lifetime value).',
        ],
        bullets: [
          'Regression predicts continuous quantities (revenue, latency, ETA) under squared, absolute, or quantile losses.',
          'Classification predicts discrete classes (fraud, defect, intent) via calibrated probabilities and thresholded decision rules.',
          'Clustering and anomaly detection find segments or rare deviations when labeling is expensive or attacks evolve.',
          'Ranking and recommendation combine pairwise/listwise supervised losses with contextual bandit exploration.',
        ],
      },
    ],
    comparison: {
      title: 'Paradigm comparison',
      headers: ['Paradigm', 'Training signal', 'Typical tasks', 'Primary metric'],
      rows: [
        ['Supervised', 'Labeled pairs (x, y)', 'Churn, price prediction, ranking', 'RMSE, F1, PR-AUC, NDCG'],
        ['Unsupervised', 'Inputs x only', 'Segmentation, PCA, anomaly detection', 'Silhouette, explained variance'],
        ['Self-supervised', 'Derived proxy labels', 'Masked LM, next-token prediction', 'Perplexity, downstream probe'],
        ['Reinforcement', 'Delayed scalar reward', 'Dynamic pricing, bidding, control', 'Cumulative discounted return'],
      ],
    },
    interviewTraps: [
      'Confusing k-NN (supervised lazy learner) with k-means (unsupervised clustering algorithm).',
      'Ignoring delayed feedback or non-stationarity when framing dynamic pricing or bidding as static supervised learning.',
    ],
    rapidFireQA: [
      {
        question: 'When would you choose semi-supervised learning over labeling more data?',
        answer:
          'When unlabeled data is abundant and satisfies smoothness or cluster assumptions, labeling is costly or slow, and pseudo-labeling or pretraining substantially lowers variance on scarce labeled examples.',
      },
      {
        question: 'Why is discriminative modeling often preferred over generative modeling for prediction?',
        answer:
          'Discriminative models learn P(y|x) directly without spending capacity modeling the full input distribution P(x), typically yielding lower asymptotic error with fewer assumptions when data is plentiful.',
      },
    ],
    sources: [
      { label: 'Data Science Interview Cheat Sheet (Expanded)', author: 'Thirupathi Thangavel' },
      { label: 'An Introduction to Statistical Learning (ISLR)', author: 'James, Witten, Hastie & Tibshirani' },
    ],
  },
  {
    id: 'bias-variance',
    chapterId: 'foundations',
    order: 2,
    title: 'Bias–Variance Trade-off & Generalization',
    shortSummary:
      'Decomposing expected prediction error into systematic bias, sampling variance, and irreducible noise.',
    readMinutes: 6,
    difficulty: 'Foundational',
    interviewWeight: 'Essential',
    keyTakeaway:
      'Total expected error is minimized not at zero training error, but where marginal reductions in squared bias equal marginal increases in estimation variance.',
    visualizerId: 'bias-variance',
    sections: [
      {
        heading: 'Expected Test Error Decomposition',
        paragraphs: [
          'For squared-error regression evaluated at an unseen point x, the expected prediction error across random training sets splits cleanly into three non-negative components. Understanding each component tells you which lever—more data, richer features, regularization, or ensembling—will actually improve test performance.',
        ],
        formula: {
          latex: '\\mathbb{E}\\bigl[(y - \\hat{f}(x))^2\\bigr] = \\underbrace{\\bigl(\\mathbb{E}[\\hat{f}(x)] - f(x)\\bigr)^2}_{\\text{Bias}^2} + \\underbrace{\\operatorname{Var}\\bigl(\\hat{f}(x)\\bigr)}_{\\text{Variance}} + \\underbrace{\\sigma^2}_{\\text{Irreducible Noise}}',
          caption: 'Exact squared-error bias–variance decomposition at a fixed test input x.',
        },
        bullets: [
          'Bias measures systematic error from wrong structural assumptions (e.g., fitting a straight line to quadratic demand).',
          'Variance measures how wildly predictions fluctuate if you retrain on a different sample from the same distribution.',
          'Irreducible noise σ² captures unobserved variables and inherent randomness—no model can reduce it.',
        ],
      },
      {
        heading: 'Modern Nuance: Double Descent',
        paragraphs: [
          'Classical U-shaped error curves describe under-parameterized models. In high-capacity over-parameterized networks, once training error hits zero (the interpolation threshold), increasing capacity further can reduce test error again because implicit regularization favors smoother minimum-norm solutions.',
        ],
      },
    ],
    comparison: {
      title: 'Diagnosing bias vs. variance',
      headers: ['Symptom', 'Train error', 'Validation error', 'Effective fixes'],
      rows: [
        ['High bias (Underfitting)', 'High', 'High (close to train)', 'Add features, deepen trees, relax regularization'],
        ['High variance (Overfitting)', 'Very low', 'Much higher than train', 'More data, L1/L2 penalty, bagging, dropout, prune'],
        ['Irreducible ceiling', 'Moderate', 'Matches human/Bayes floor', 'Collect better sensor/signal features'],
      ],
    },
    interviewTraps: [
      'Saying “adding more training data always fixes poor accuracy”—more data mainly lowers variance, not systematic bias.',
      'Forgetting that irreducible error puts a strict lower bound on test error even with infinite data.',
    ],
    rapidFireQA: [
      {
        question: 'Does bagging reduce bias or variance?',
        answer:
          'Bagging (e.g., Random Forest) averages parallel high-variance, low-bias trees trained on bootstrap samples, dramatically reducing variance while leaving bias largely unchanged.',
      },
      {
        question: 'How does boosting differ in the bias–variance lens?',
        answer:
          'Boosting trains shallow weak learners sequentially on residual errors, primarily driving down bias while risking variance growth if run too long without shrinkage or early stopping.',
      },
    ],
    sources: [
      { label: 'Data Science Interview Cheat Sheet (Expanded)', author: 'Thirupathi Thangavel' },
      { label: 'The Elements of Statistical Learning (ESL)', author: 'Hastie, Tibshirani & Friedman' },
    ],
  },
  {
    id: 'overfitting-regularization',
    chapterId: 'foundations',
    order: 3,
    title: 'Underfitting, Overfitting & Complexity Control',
    shortSummary:
      'Practical remedies to close the generalization gap without sacrificing predictive signal.',
    readMinutes: 5,
    difficulty: 'Foundational',
    interviewWeight: 'Essential',
    keyTakeaway:
      'Always compare training loss, validation loss, and naive baseline error together before choosing a complexity intervention.',
    sections: [
      {
        heading: 'Core Diagnostic Playbook',
        paragraphs: [
          'Overfitting happens when a model memorizes idiosyncratic noise, leakage artifacts, or spurious correlations inside the training split. Underfitting happens when model capacity, features, or optimization steps cannot capture true signal.',
        ],
        bullets: [
          'Plot learning curves (error vs. sample size): converging high curves indicate bias; a wide persistent gap indicates variance.',
          'Regularize model parameters via L1/L2 penalties, tree depth limits (max_depth, min_samples_leaf), or dropout.',
          'Check for target leakage first when validation metrics look suspiciously strong during cross-validation but collapse in production.',
        ],
        code: {
          language: 'python',
          label: 'Diagnosing fit with learning curves',
          snippet: `from sklearn.model_selection import learning_curve
import numpy as np

sizes, train_s, val_s = learning_curve(
    estimator, X, y, cv=5, scoring="neg_root_mean_squared_error",
    train_sizes=np.linspace(0.1, 1.0, 6), n_jobs=-1
)
train_rmse = -train_s.mean(axis=1)
val_rmse = -val_s.mean(axis=1)`,
        },
      },
    ],
    interviewTraps: [
      'Using k-fold CV metrics alone without inspecting whether the gap between train and validation folds is widening.',
      'Tuning complexity hyperparameters directly on the held-out test set, which quietly overfits the test benchmark.',
    ],
    rapidFireQA: [
      {
        question: 'Which is generally preferred as a first remedy for overfitting: dropping features or regularization?',
        answer:
          'Regularization is usually preferred first because it smoothly shrinks noisy coefficients while preserving subtle signal across correlated predictors, whereas hard feature drops can abruptly raise bias.',
      },
    ],
    sources: [
      { label: 'Data Science Interview Cheat Sheet (Expanded)', author: 'Thirupathi Thangavel' },
      { label: 'scikit-learn Model Evaluation User Guide' },
    ],
  },
  {
    id: 'eda-diagnostics',
    chapterId: 'data-prep',
    order: 4,
    title: 'Exploratory Data Analysis & Distribution Diagnostics',
    shortSummary:
      'Systematic checks for skewness, multicollinearity, target leakage, and data quality before modeling.',
    readMinutes: 5,
    difficulty: 'Foundational',
    interviewWeight: 'High',
    keyTakeaway:
      'Five minutes of targeted EDA—checking units, duplicates, missingness mechanisms, and target timing—prevents weeks of wasted model tuning.',
    sections: [
      {
        heading: 'Structured Four-Pass EDA',
        paragraphs: [
          'Effective exploratory analysis progresses from individual columns to joint relationships and temporal stability. Look beyond summary averages: Simpson’s paradox and heavy-tailed skew routinely hide behind clean means.',
        ],
        bullets: [
          'Univariate pass: shape, skew, kurtosis, cardinality, sentinel values (e.g., -999, 1970-01-01), exact duplicates.',
          'Bivariate pass: Pearson (linear) vs. Spearman (monotonic rank) correlation, mutual information, target distributions by segment.',
          'Multivariate pass: Variance Inflation Factor (VIF) to surface multicollinearity among linear predictors.',
          'Temporal pass: row counts over time, abrupt schema shifts, and confirming every feature is strictly known at prediction time.',
        ],
        formula: {
          latex: '\\mathrm{VIF}_j = \\frac{1}{1 - R_j^2}',
          caption: 'Variance Inflation Factor for predictor j; values above 5–10 signal strong collinearity.',
        },
      },
    ],
    interviewTraps: [
      'Relying only on Pearson correlation, which reads near zero for strong nonlinear relationships like y = x².',
      'Assuming correlated features break Random Forests or XGBoost accuracy—they mainly dilute feature importance attribution rather than predictive accuracy.',
    ],
    rapidFireQA: [
      {
        question: 'What is Simpson’s paradox in an interview case study?',
        answer:
          'A trend appearing inside every subgroup reverses when the subgroups are aggregated, typically due to a confounding variable with unequal sample sizes across cohorts.',
      },
    ],
    sources: [
      { label: 'Data Science Interview Cheat Sheet (Expanded)', author: 'Thirupathi Thangavel' },
      { label: 'Practical Statistics for Data Scientists', author: 'Bruce, Bruce & Gedeck' },
    ],
  },
  {
    id: 'feature-scaling',
    chapterId: 'data-prep',
    order: 5,
    title: 'Feature Scaling: Normalization vs. Standardization',
    shortSummary:
      'Why distance-based and gradient-optimized models require consistent scales—and how outliers distort each scaler.',
    readMinutes: 5,
    difficulty: 'Foundational',
    interviewWeight: 'Essential',
    keyTakeaway:
      'Fit scalers exclusively on the training fold to prevent data leakage, and choose RobustScaler whenever extreme outliers cannot be removed.',
    visualizerId: 'feature-scaling',
    sections: [
      {
        heading: 'When Scaling Matters (and When It Doesn’t)',
        paragraphs: [
          'Models optimizing distances (KNN, K-Means, DBSCAN, RBF-SVM) or gradients/penalties (Linear/Logistic Regression with L1/L2, Neural Networks, PCA) are directly distorted when one feature spans millions while another spans [0, 1].',
          'Tree-based algorithms (Decision Trees, Random Forests, XGBoost, LightGBM) are invariant to monotonic feature scaling because splits test relative ordering thresholds rather than metric magnitudes.',
        ],
        formula: {
          latex: 'x_{\\text{minmax}} = \\frac{x - x_{\\min}}{x_{\\max} - x_{\\min}}, \\qquad z = \\frac{x - \\mu}{\\sigma}, \\qquad x_{\\text{robust}} = \\frac{x - Q_2}{Q_3 - Q_1}',
          caption: 'Min-Max normalization, Z-score standardization, and IQR-based robust scaling.',
        },
        code: {
          language: 'python',
          label: 'Leak-free scaling inside a Pipeline',
          snippet: `from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression

pipe = make_pipeline(StandardScaler(), LogisticRegression(C=1.0))
pipe.fit(X_train, y_train)          # fits μ, σ on train ONLY
preds = pipe.predict_proba(X_test)  # reuses train μ, σ`,
        },
      },
    ],
    comparison: {
      title: 'Scaler selection matrix',
      headers: ['Method', 'Output range / stats', 'Outlier sensitivity', 'Best fit'],
      rows: [
        ['Min-Max Normalization', '[0, 1] bounded', 'Very high', 'Image pixels, bounded neural inputs'],
        ['Z-Score Standardization', 'μ = 0, σ = 1', 'Moderate', 'Linear models, SVM, PCA, SGD'],
        ['Robust Scaling', 'Median = 0, IQR = 1', 'Low', 'Heavy-tailed financial or sensor data'],
        ['Log / Power Transform', 'Compresses right skew', 'Reduces tail leverage', 'Revenue, page views, durations'],
      ],
    },
    interviewTraps: [
      'Calling fit_transform on the entire dataset before train/test splitting, leaking test mean/variance into training.',
      'Forgetting to scale features before applying Ridge or Lasso—L1/L2 penalizes coefficient size, which unfairly shrinks small-unit features.',
    ],
    rapidFireQA: [
      {
        question: 'Does PCA require standardization?',
        answer:
          'Yes, whenever features have different units or variances. Without scaling, PCA simply aligns the first principal component with the feature having the largest numerical variance.',
      },
    ],
    sources: [
      { label: 'Data Science Interview Cheat Sheet (Expanded)', author: 'Thirupathi Thangavel' },
      { label: 'scikit-learn Preprocessing Documentation' },
    ],
  },
  {
    id: 'categorical-encoding',
    chapterId: 'data-prep',
    order: 6,
    title: 'Encoding Categorical Variables',
    shortSummary:
      'Transforming nominal, ordinal, and high-cardinality categories cleanly without inventing false order or leaking targets.',
    readMinutes: 5,
    difficulty: 'Intermediate',
    interviewWeight: 'High',
    keyTakeaway:
      'Use out-of-fold smoothed target encoding for high-cardinality nominal features in linear or tabular pipelines; never leave raw integer label encoding on unordered categories for linear models.',
    sections: [
      {
        heading: 'Core Encoding Strategies',
        paragraphs: [
          'Most ML algorithms consume numeric arrays, so categorical columns must be mapped carefully to preserve genuine relationships without introducing phantom ordering or excessive sparsity.',
        ],
        bullets: [
          'One-Hot Encoding creates binary indicator columns. Drop one redundant reference level (drop="first") for unregularized linear regression to avoid the dummy variable trap (perfect collinearity).',
          'Ordinal Encoding preserves true ranked order (e.g., low=0, medium=1, high=2).',
          'Target (Mean) Encoding replaces a category with a smoothed conditional target statistic computed strictly out-of-fold to prevent severe target leakage and overfitting on rare categories.',
          'Frequency or Hashing Encoding handles ultra-high cardinality (IPs, SKUs) in fixed memory with minimal leakage risk.',
        ],
        formula: {
          latex: '\\hat{e}_c = \\frac{n_c \\bar{y}_c + m \\bar{y}}{n_c + m}',
          caption: 'Smoothed target encoding shrinking rare categories (small n_c) toward the global mean ȳ.',
        },
      },
    ],
    comparison: {
      title: 'Encoding trade-offs',
      headers: ['Encoder', 'Dimensionality', 'Leakage risk', 'Ideal model family'],
      rows: [
        ['One-Hot', 'Expands by K columns', 'None', 'Linear models, low-cardinality categories'],
        ['Ordinal / Label', '1 column', 'None', 'True ordered ranks or tree splits'],
        ['Target (out-of-fold)', '1 column', 'High if done naive', 'High-cardinality ZIP, user, merchant IDs'],
        ['Embeddings', 'Fixed low-dim d', 'Low (regularized)', 'Deep learning, recommender systems'],
      ],
    },
    interviewTraps: [
      'Applying label encoding (NYC=0, LA=1, Boston=2) directly into linear regression, tricking the model into assuming Boston is twice LA.',
      'Computing target encoding globally before K-fold splitting, causing catastrophic train/CV over-optimism.',
    ],
    rapidFireQA: [
      {
        question: 'Why does the dummy variable trap not hurt Ridge or Lasso regression?',
        answer:
          'Regularized linear models add a positive penalty to coefficient magnitudes, making the Hessian strictly invertible even when one-hot columns sum to the intercept.',
      },
    ],
    sources: [
      { label: 'Data Science Interview Cheat Sheet (Expanded)', author: 'Thirupathi Thangavel' },
      { label: 'Category Encoders & Micci-Barreca (2001)' },
    ],
  },
  {
    id: 'feature-selection',
    chapterId: 'data-prep',
    order: 7,
    title: 'Feature Selection: Filter, Wrapper & Embedded Methods',
    shortSummary:
      'Pruning redundant and noisy features to improve generalization, latency, and interpretability.',
    readMinutes: 5,
    difficulty: 'Intermediate',
    interviewWeight: 'High',
    keyTakeaway:
      'Pair fast filter diagnostics (variance, missingness, correlation) with embedded sparsity (L1, permutation importance) before ever resorting to expensive wrapper search.',
    sections: [
      {
        heading: 'Three Families of Selection',
        paragraphs: [
          'Reducing dimensionality via selection keeps original human-readable columns (unlike PCA, which builds linear combinations), making compliance, debugging, and stakeholder reporting dramatically clearer.',
        ],
        bullets: [
          'Filter methods score features independently of the downstream model using variance thresholds, chi-square, ANOVA F-value, correlation, or mutual information. Fast, but miss feature interactions.',
          'Wrapper methods (forward selection, backward elimination, Recursive Feature Elimination) repeatedly train a model on candidate subsets. Capture interactions, but are expensive and prone to overfitting the subset search.',
          'Embedded methods perform selection automatically during training—Lasso (L1) drives weak coefficients to exactly zero, and tree ensembles track split gain and permutation importance.',
        ],
      },
    ],
    interviewTraps: [
      'Performing feature selection once on the full dataset before cross-validation—this causes subtle optimistic CV leakage.',
      'Trusting default Gini impurity importance when high-cardinality continuous or random features inflate split counts.',
    ],
    rapidFireQA: [
      {
        question: 'Why is permutation importance safer than Gini importance?',
        answer:
          'Permutation importance measures the real drop in validation score when a feature’s values are shuffled, avoiding impurity bias toward high-cardinality features and exposing overfitting directly.',
      },
    ],
    sources: [
      { label: 'Data Science Interview Cheat Sheet (Expanded)', author: 'Thirupathi Thangavel' },
      { label: 'Feature Engineering and Selection', author: 'Kuhn & Johnson' },
    ],
  },
  {
    id: 'cleaning-imbalance',
    chapterId: 'data-prep',
    order: 8,
    title: 'Missing Data, Outliers & Class Imbalance (SMOTE)',
    shortSummary:
      'Distinguishing missingness mechanisms, handling extreme values responsibly, and modeling rare events.',
    readMinutes: 6,
    difficulty: 'Intermediate',
    interviewWeight: 'Essential',
    keyTakeaway:
      'Never resample or synthesize minority rows before splitting—always evaluate imbalanced models on untouched real-world test distributions using PR-AUC, F1, or business cost.',
    sections: [
      {
        heading: 'Missingness Mechanisms (Rubin’s Taxonomy)',
        paragraphs: [
          'Before imputing nulls, ask why values are missing—the absence itself is often a powerful predictive feature (for example, a skipped income field in credit risk).',
        ],
        bullets: [
          'MCAR (Missing Completely At Random): missingness is unrelated to observed or unobserved data. Dropping rows stays unbiased.',
          'MAR (Missing At Random): missingness depends on observed variables (e.g., older respondents skipping app survey fields). Iterative or model-based imputation works well.',
          'MNAR (Missing Not At Random): missingness depends on the unobserved value itself (e.g., extremely high earners hiding income). Add explicit missingness indicator flags.',
        ],
      },
      {
        heading: 'Handling Severe Class Imbalance',
        paragraphs: [
          'With 0.5% fraud or defect prevalence, accuracy is useless—predicting all zeros yields 99.5% accuracy while catching zero positives. Address imbalance at the metric, threshold, weight, or resampling level.',
        ],
        bullets: [
          'Class weights (class_weight="balanced", scale_pos_weight) rescale the loss directly without inflating dataset size or distorting feature space.',
          'Threshold tuning shifts the decision cutoff from 0.5 to maximize F1, recall@K, or expected business profit.',
          'SMOTE interpolates synthetic minority examples between k nearest minority neighbors in feature space—only inside each training fold, and cautiously around noisy boundaries.',
          'Downsampling the majority class speeds training dramatically, though predicted probabilities require prior-odds recalibration afterwards.',
        ],
      },
    ],
    interviewTraps: [
      'Running SMOTE before train/test splitting, placing near-duplicate synthetic copies across train and test and inflating recall artificially.',
      'Blindly deleting outliers when outliers ARE the target phenomenon (fraud spikes, turbine failures, whale customers).',
    ],
    rapidFireQA: [
      {
        question: 'If you downsample negatives by 10× during training, what breaks?',
        answer:
          'Predicted probabilities are calibrated to the resampled prior instead of the true base rate. Apply Bayes/prior-odds correction before using probabilities for expected-value decisions.',
      },
    ],
    sources: [
      { label: 'Data Science Interview Cheat Sheet (Expanded)', author: 'Thirupathi Thangavel' },
      { label: 'SMOTE: Synthetic Minority Over-sampling Technique', author: 'Chawla et al. (2002)' },
    ],
  },
];
