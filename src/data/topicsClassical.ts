import type { Topic } from '../types/study';

export const TOPICS_CLASSICAL: Topic[] = [
  {
    id: 'linear-regularized',
    chapterId: 'classical-ml',
    order: 9,
    title: 'Linear, Polynomial, Ridge, Lasso & Elastic Net',
    shortSummary:
      'OLS assumptions, closed-form vs. iterative solvers, and how L1, L2, and Elastic Net penalties shape weights.',
    readMinutes: 7,
    difficulty: 'Foundational',
    interviewWeight: 'Essential',
    keyTakeaway:
      'L2 (Ridge) shrinks correlated coefficients smoothly together; L1 (Lasso) induces exact sparsity via its diamond constraint boundary; Elastic Net blends both.',
    sections: [
      {
        heading: 'OLS Assumptions & Estimation',
        paragraphs: [
          'Ordinary Least Squares minimizes squared residuals assuming linearity in parameters, independent errors, homoscedasticity (constant residual variance), no perfect multicollinearity, and ideally normal residuals for small-sample inference.',
        ],
        formula: {
          latex: '\\hat{\\beta}_{\\text{OLS}} = (X^T X)^{-1} X^T y',
          caption: 'Normal Equation—O(d³) to invert, so gradient descent is preferred when feature dimension d is very large.',
        },
      },
      {
        heading: 'Regularized Objectives (Ridge, Lasso, Elastic Net)',
        paragraphs: [
          'Penalizing coefficient magnitude trades a small controlled increase in bias for a sharp reduction in variance—especially when features are correlated or d approaches n.',
        ],
        formula: {
          latex: '\\mathcal{L}(\\beta) = \\|y - X\\beta\\|_2^2 + \\lambda_1 \\|\\beta\\|_1 + \\lambda_2 \\|\\beta\\|_2^2',
          caption: 'Elastic Net objective; λ₁=0 gives Ridge (L2), λ₂=0 gives Lasso (L1).',
        },
        bullets: [
          'Ridge (L2) has a Gaussian prior interpretation and closed-form solution (XᵀX + λI)⁻¹Xᵀy, always invertible even under multicollinearity.',
          'Lasso (L1) has a Laplace prior interpretation; sharp corners along axes produce exact zero weights for built-in feature selection.',
          'Elastic Net stabilizes Lasso when groups of features are strongly correlated (Lasso otherwise picks one arbitrarily).',
        ],
      },
    ],
    comparison: {
      title: 'Regularization comparison',
      headers: ['Model', 'Penalty', 'Sparsity', 'Correlated features'],
      rows: [
        ['OLS', 'None', 'No', 'Unstable, huge opposite weights'],
        ['Ridge (L2)', 'λ ∑ βⱼ²', 'No (shrinks near zero)', 'Splits weight evenly'],
        ['Lasso (L1)', 'λ ∑ |βⱼ|', 'Yes (exact zeros)', 'Arbitrarily picks one'],
        ['Elastic Net', 'αL1 + (1-α)L2', 'Yes (grouped)', 'Retains correlated groups'],
      ],
    },
    interviewTraps: [
      'Believing linear regression requires X features themselves to be normally distributed (only residuals/errors matter for exact small-sample tests).',
      'Forgetting that regularization terms should NOT penalize the intercept term β₀.',
    ],
    rapidFireQA: [
      {
        question: 'Geometrically, why does Lasso yield exact zero coefficients while Ridge does not?',
        answer:
          'The L1 constraint ball is a diamond/cross-polytope with sharp corners sitting directly on the coordinate axes, where elliptical MSE contours are most likely to intersect first. The L2 ball is a smooth sphere with no corners.',
      },
    ],
    sources: [
      { label: 'Data Science Interview Cheat Sheet (Expanded)', author: 'Thirupathi Thangavel' },
      { label: 'The Elements of Statistical Learning', author: 'Hastie, Tibshirani & Friedman' },
    ],
  },
  {
    id: 'logistic-naive-bayes',
    chapterId: 'classical-ml',
    order: 10,
    title: 'Logistic Regression, Softmax & Naive Bayes',
    shortSummary:
      'Linear probabilistic classifiers, log-odds interpretation, multi-class extension, and generative Bayes assumptions.',
    readMinutes: 6,
    difficulty: 'Foundational',
    interviewWeight: 'Essential',
    keyTakeaway:
      'Logistic regression maximizes log-likelihood (minimizes convex cross-entropy loss) with no closed-form solution, while Naive Bayes thrives in high-dimensional small-sample text baselines.',
    sections: [
      {
        heading: 'Logistic Regression & Log-Odds',
        paragraphs: [
          'Logistic regression models the log-odds of the positive class as a linear combination of features and maps it into (0, 1) through the sigmoid function. Softmax generalizes this directly to K mutually exclusive classes.',
        ],
        formula: {
          latex: '\\log\\frac{p}{1 - p} = \\mathbf{w}^T \\mathbf{x} + b, \\qquad \\sigma(z) = \\frac{1}{1 + e^{-z}}',
          caption: 'Linear log-odds link and logistic sigmoid mapping. A 1-unit increase in xⱼ multiplies odds by exp(wⱼ).',
        },
        bullets: [
          'MSE is non-convex with sigmoid; binary cross-entropy (log-loss) is strictly convex and yields a unique global minimum (with regularization).',
          'Multiclass options: Softmax (multinomial) models classes jointly; One-vs-Rest (OvR) trains K independent binary classifiers.',
        ],
      },
      {
        heading: 'Naive Bayes Classifiers',
        paragraphs: [
          'Naive Bayes applies Bayes’ theorem under the “naive” conditional independence assumption across features given the class label. Despite this assumption being frequently violated, rankings remain remarkably strong on sparse text counts.',
        ],
        bullets: [
          'Gaussian NB assumes continuous features follow class-conditional normal distributions.',
          'Multinomial NB models discrete word/token counts; Laplace (add-α) smoothing prevents zero probabilities for unseen words.',
          'Bernoulli NB models binary presence/absence indicators.',
        ],
      },
    ],
    interviewTraps: [
      'Saying logistic regression cannot produce linear boundaries—it produces a strictly linear hyperplane in feature space unless interaction/polynomial features are added.',
      'Forgetting Laplace smoothing in Naive Bayes, where a single unseen token multiplies the entire posterior probability to zero.',
    ],
    rapidFireQA: [
      {
        question: 'Why does logistic regression fail to converge on perfectly linearly separable data without regularization?',
        answer:
          'Weights grow toward ±∞ trying to push predicted probabilities to exact 0 and 1 to shrink log-loss arbitrarily close to zero. Adding L2 regularization bounds the weights cleanly.',
      },
    ],
    sources: [
      { label: 'Data Science Interview Cheat Sheet (Expanded)', author: 'Thirupathi Thangavel' },
      { label: 'Pattern Recognition and Machine Learning', author: 'Christopher Bishop' },
    ],
  },
  {
    id: 'knn-svm',
    chapterId: 'classical-ml',
    order: 11,
    title: 'K-Nearest Neighbors & Support Vector Machines',
    shortSummary:
      'Instance-based lazy learning, the curse of dimensionality, maximum-margin hyperplanes, and the kernel trick.',
    readMinutes: 6,
    difficulty: 'Intermediate',
    interviewWeight: 'High',
    keyTakeaway:
      'SVM maximizes geometric margin relying only on boundary support vectors; KNN stores all training points and suffers severely in high dimensions without metric learning or reduction.',
    sections: [
      {
        heading: 'K-Nearest Neighbors (KNN)',
        paragraphs: [
          'KNN is a non-parametric lazy learner: training is O(1) memorization while inference computes distances to training points (or queries KD-trees/ANN indices). Small k yields jagged high-variance boundaries; large k smooths into high bias.',
        ],
        bullets: [
          'Always scale features before computing Euclidean or Manhattan distances.',
          'Curse of dimensionality: as d grows, pairwise distances concentrate and “nearest” neighbors become nearly as far as random points.',
        ],
      },
      {
        heading: 'Support Vector Machines & Kernel Trick',
        paragraphs: [
          'SVM finds the separating hyperplane maximizing the margin to the nearest boundary points (support vectors). Soft-margin slack variables controlled by C balance margin width against misclassification penalties.',
        ],
        formula: {
          latex: 'K(\\mathbf{x}, \\mathbf{x}\') = \\exp\\bigl(-\\gamma \\|\\mathbf{x} - \\mathbf{x}\'\\|_2^2\\bigr)',
          caption: 'RBF (Gaussian) kernel computes inner products in an infinite-dimensional feature space without explicitly materializing coordinates.',
        },
        bullets: [
          'Large C = narrow margin, fewer training errors, higher variance (risk overfitting).',
          'Large γ in RBF = tight local influence around each support vector, wigglier boundary.',
        ],
      },
    ],
    interviewTraps: [
      'Confusing SVM hinge-loss decision margins with calibrated probabilities (use Platt scaling / CalibratedClassifierCV for probabilities).',
      'Assuming kernel SVM scales cheaply to millions of rows—standard exact dual solvers scale roughly O(n²–n³).',
    ],
    rapidFireQA: [
      {
        question: 'What happens to an SVM boundary if you move a point far behind the margin?',
        answer:
          'Nothing changes—only support vectors lying on or inside the margin determine the hyperplane.',
      },
    ],
    sources: [
      { label: 'Data Science Interview Cheat Sheet (Expanded)', author: 'Thirupathi Thangavel' },
      { label: 'An Introduction to Statistical Learning', author: 'James, Witten, Hastie & Tibshirani' },
    ],
  },
  {
    id: 'trees-ensembles',
    chapterId: 'classical-ml',
    order: 12,
    title: 'Decision Trees, Random Forests & Gradient Boosting',
    shortSummary:
      'Gini vs. Entropy splitting, bagging vs. boosting variance/bias dynamics, and why XGBoost/LightGBM dominate tabular data.',
    readMinutes: 7,
    difficulty: 'Intermediate',
    interviewWeight: 'Essential',
    keyTakeaway:
      'Random Forests cut variance by averaging decorrelated deep trees in parallel; Gradient Boosting cuts bias by fitting shallow trees sequentially to pseudo-residuals.',
    visualizerId: 'impurity-curves',
    sections: [
      {
        heading: 'Decision Tree Splitting Criteria',
        paragraphs: [
          'Classification trees greedily choose feature-threshold splits maximizing purity reduction (Information Gain). Regression trees minimize weighted residual variance (MSE reduction).',
        ],
        formula: {
          latex: '\\mathrm{Gini}(p) = 1 - \\sum_{k=1}^{K} p_k^2, \\qquad H(p) = -\\sum_{k=1}^{K} p_k \\log_2 p_k',
          caption: 'Gini impurity (faster, avoids log) and Shannon entropy yield nearly identical trees in practice.',
        },
      },
      {
        heading: 'Bagging vs. Boosting Architectures',
        paragraphs: [
          'Unpruned trees memorize noise effortlessly. Ensembling transforms them into industrial workhorses for heterogeneous tabular features with mixed types, missing values, and non-linear interactions.',
        ],
        bullets: [
          'Random Forest adds feature subsampling (max_features ≈ √d for classification) at every split so strong predictors do not make all bootstrap trees correlated.',
          'AdaBoost reweights misclassified examples sequentially.',
          'Gradient Boosting (GBM) fits each new weak tree to the negative gradient of the loss with respect to current predictions (residuals for MSE).',
          'XGBoost adds exact second-order Taylor approximations (Hessians), L1/L2 leaf weights, column subsampling, and sparsity-aware split defaults.',
          'LightGBM uses histogram binning, leaf-wise growth (max-depth guarded), and GOSS for major speed gains on wide/large tabular sets.',
        ],
      },
    ],
    comparison: {
      title: 'Random Forest vs. Gradient Boosting',
      headers: ['Dimension', 'Random Forest', 'Gradient Boosting (XGBoost / LightGBM)'],
      rows: [
        ['Training order', 'Parallel independent trees', 'Sequential additive trees'],
        ['Base learners', 'Deep unpruned trees', 'Shallow constrained trees'],
        ['Primary error cut', 'Variance reduction', 'Bias reduction (watch variance)'],
        ['Overfitting with N trees', 'Stabilizes / plateaus', 'Can overfit without learning rate / early stop'],
        ['Noise sensitivity', 'Robust', 'More sensitive to label outliers'],
      ],
    },
    interviewTraps: [
      'Claiming Random Forests can extrapolate smoothly beyond the training target range—tree averages are strictly bounded by training min/max values.',
      'Forgetting that adding more boosting rounds lowers bias and eventually raises variance, unlike Random Forest where more trees never increase variance.',
    ],
    rapidFireQA: [
      {
        question: 'Why does Random Forest subsample features at each split instead of only bootstrapping rows?',
        answer:
          'If one feature dominates, every bagged tree splits on it at the root, making trees strongly correlated. Averaging correlated trees hits a variance floor; random feature subsets decorrelate the ensemble.',
      },
    ],
    sources: [
      { label: 'Data Science Interview Cheat Sheet (Expanded)', author: 'Thirupathi Thangavel' },
      { label: 'XGBoost: A Scalable Tree Boosting System', author: 'Chen & Guestrin (2016)' },
    ],
  },
  {
    id: 'clustering-algorithms',
    chapterId: 'classical-ml',
    order: 13,
    title: 'K-Means, Hierarchical Clustering & DBSCAN',
    shortSummary:
      'Centroid partitioning, linkage dendrograms, density-based arbitrary shapes, and evaluating unsupervised quality.',
    readMinutes: 6,
    difficulty: 'Intermediate',
    interviewWeight: 'High',
    keyTakeaway:
      'Use K-Means++ for spherical scalable clusters, Hierarchical Ward linkage when exploring unknown granularity, and DBSCAN for non-convex clusters with explicit outlier noise.',
    sections: [
      {
        heading: 'Algorithm Mechanics',
        paragraphs: [
          'Unsupervised clustering groups observations purely by similarity—meaning distance definitions and feature scaling directly decide what constitutes a cluster.',
        ],
        bullets: [
          'K-Means iteratively assigns each point to its nearest centroid and updates centroids to cluster means, minimizing within-cluster sum of squares (inertia). K-Means++ spreads initial seeds to avoid bad local minima.',
          'Agglomerative Hierarchical Clustering builds a bottom-up dendrogram using linkage rules: single (chaining effect), complete (compact spheres), average, or Ward (minimizes merged variance).',
          'DBSCAN expands clusters around core points having ≥ min_samples neighbors inside radius ε, discovering arbitrary shapes and labeling isolated points as noise (-1).',
        ],
        formula: {
          latex: 's(i) = \\frac{b(i) - a(i)}{\\max\\{a(i), b(i)\\}} \\in [-1, 1]',
          caption: 'Silhouette score comparing cohesion a(i) (intra-cluster distance) against separation b(i) (nearest other cluster).',
        },
      },
    ],
    comparison: {
      title: 'Clustering selection guide',
      headers: ['Method', 'Needs K upfront?', 'Handles arbitrary shape?', 'Explicit noise handling?'],
      rows: [
        ['K-Means', 'Yes', 'No (spherical/isotropic)', 'No (outliers pull centroids)'],
        ['Hierarchical (Ward)', 'No (cut dendrogram)', 'Limited', 'Sensitive to outliers'],
        ['DBSCAN', 'No (needs ε, minPts)', 'Yes', 'Yes (marks label -1)'],
      ],
    },
    interviewTraps: [
      'Evaluating K-Means strictly by minimizing inertia—inertia always shrinks monotonically as K grows until K = n.',
      'Running DBSCAN with fixed ε on clusters of vastly different densities (consider HDBSCAN instead).',
    ],
    rapidFireQA: [
      {
        question: 'How do you pick K for K-Means in practice?',
        answer:
          'Combine the Elbow curve (inertia marginal gain), Silhouette score peaks, cluster stability across bootstrap seeds, and downstream business actionability.',
      },
    ],
    sources: [
      { label: 'Data Science Interview Cheat Sheet (Expanded)', author: 'Thirupathi Thangavel' },
      { label: 'scikit-learn Clustering Overview' },
    ],
  },
  {
    id: 'dimensionality-reduction',
    chapterId: 'classical-ml',
    order: 14,
    title: 'PCA, LDA & Factor Analysis',
    shortSummary:
      'Orthogonal variance maximization, supervised class separation, latent factor models, and nonlinear visual embeddings.',
    readMinutes: 6,
    difficulty: 'Intermediate',
    interviewWeight: 'High',
    keyTakeaway:
      'PCA is unsupervised and preserves maximum global variance; LDA is supervised and maximizes between-class over within-class scatter (at most C−1 axes).',
    sections: [
      {
        heading: 'Principal Component Analysis (PCA)',
        paragraphs: [
          'PCA centers (and typically standardizes) the design matrix X, then finds orthogonal unit directions capturing maximum variance via eigendecomposition of the covariance matrix or truncated SVD of X directly.',
        ],
        formula: {
          latex: 'X = U \\Sigma V^T, \\qquad Z_k = X V_k',
          caption: 'Truncated SVD computes top-k principal components cleanly without forming the d×d covariance matrix explicitly.',
        },
        bullets: [
          'Choose k components by cumulative explained variance ratio (e.g., 90–95%) or scree plot elbow.',
          'Limitations: purely linear, sensitive to outliers and scale, and components become hard to interpret directly.',
        ],
      },
      {
        heading: 'LDA & Factor Analysis',
        paragraphs: [
          'Linear Discriminant Analysis (LDA) leverages class labels to maximize the ratio of between-class variance to within-class variance, yielding at most C−1 projection dimensions for C classes.',
          'Factor Analysis assumes observed variables are noisy linear combinations of fewer unobserved latent factors plus unique variable-specific error terms—widely used in psychometrics and finance.',
        ],
      },
    ],
    interviewTraps: [
      'Using PCA as a blind default before tree-based models—it destroys interpretable axis-aligned splits and often lowers accuracy.',
      'Confusing t-SNE/UMAP visual neighborhoods with preserved global Euclidean distances (do not feed t-SNE coordinates directly as a linear feature transform for test data).',
    ],
    rapidFireQA: [
      {
        question: 'Can PCA hurt predictive performance even if it keeps 95% of variance?',
        answer:
          'Yes! If the predictive target aligns primarily with a low-variance direction (the dropped 5%), unsupervised PCA silently discards the most informative signal.',
      },
    ],
    sources: [
      { label: 'Data Science Interview Cheat Sheet (Expanded)', author: 'Thirupathi Thangavel' },
      { label: 'Pattern Recognition and Machine Learning', author: 'Christopher Bishop' },
    ],
  },
];
