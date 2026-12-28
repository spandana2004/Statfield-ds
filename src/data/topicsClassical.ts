import type { Topic } from '../types/study';

export const TOPICS_CLASSICAL: Topic[] = [
  {
    id: 'linear-regularized',
    chapterId: 'classical-ml',
    order: 9,
    title: 'Linear, Polynomial, Ridge, Lasso & Elastic Net',
    shortSummary:
      'OLS assumptions, closed-form vs. iterative solvers, and how L1, L2, and Elastic Net penalties shape weights.',
    plainEnglishIntro:
      'Linear regression predicts a number by adding up weighted contributions from each feature—like estimating a house’s price as a base amount plus dollars per square foot and dollars per bathroom. When you have too many features or overlapping ones, ordinary regression starts assigning wildly huge positive and negative weights to chase noise. Ridge (L2), Lasso (L1), and Elastic Net add a gentle "budget penalty" on weight size so coefficients stay stable and honest.',
    realWorldAnalogy: {
      title: 'Giving a team a spending budget',
      body: 'Ridge tells every team member to trim spending proportionally so nobody hogs the budget. Lasso forces weak projects all the way down to $0 so you automatically drop clutter. Elastic Net combines both rules when similar projects work better as pairs.',
    },
    workedExample: {
      scenario: 'Predicting monthly rent using "square_feet", "num_rooms", and 50 noisy neighborhood flags.',
      walkthrough: [
        'OLS assigns +$5,000 to square_feet and −$4,200 to num_rooms because the two move together (multicollinearity).',
        'Ridge shrinks both smoothly toward reasonable balanced values so predictions stay stable on unseen apartments.',
        'Lasso zeros out ~38 irrelevant neighborhood flags completely, giving you a clean, compact formula of the 12 predictors that actually matter.',
      ],
    },
    readMinutes: 7,
    difficulty: 'Foundational',
    interviewWeight: 'Essential',
    keyTakeaway:
      'L2 (Ridge) shrinks correlated coefficients smoothly together; L1 (Lasso) induces exact sparsity via its diamond constraint boundary; Elastic Net blends both.',
    sections: [
      {
        heading: 'OLS Assumptions & Estimation',
        paragraphs: [
          'Ordinary Least Squares minimizes the sum of squared vertical residuals. It works best when relationships are linear in parameters, rows are independent, residual spread is roughly constant (homoscedasticity), and predictors aren’t exact duplicates of each other.',
        ],
        formula: {
          latex: '\\hat{\\beta}_{\\text{OLS}} = (X^T X)^{-1} X^T y',
          caption: 'Normal Equation—O(d³) to invert, so gradient descent is preferred when feature dimension d is very large.',
        },
      },
      {
        heading: 'Regularized Objectives (Ridge, Lasso, Elastic Net)',
        paragraphs: [
          'Regularization intentionally trades a tiny amount of bias for a much bigger drop in variance whenever features are correlated or noisy.',
        ],
        formula: {
          latex: '\\mathcal{L}(\\beta) = \\|y - X\\beta\\|_2^2 + \\lambda_1 \\|\\beta\\|_1 + \\lambda_2 \\|\\beta\\|_2^2',
          caption: 'Elastic Net objective; λ₁=0 gives Ridge (L2), λ₂=0 gives Lasso (L1).',
        },
        bullets: [
          'Ridge (L2) has a smooth closed-form solution (XᵀX + λI)⁻¹Xᵀy, always invertible even under exact collinearity.',
          'Lasso (L1) uses absolute value penalties whose diamond-shaped corners sit right on coordinate axes, setting weak weights to exact zero.',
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
      {
        label: 'scikit-learn Linear Models Guide',
        url: 'https://scikit-learn.org/stable/modules/linear_model.html',
        note: 'Clean reference covering OLS, Ridge, Lasso, and ElasticNet side by side.',
      },
      {
        label: 'An Introduction to Statistical Learning (ISLR)',
        url: 'https://www.statlearning.com/',
        note: 'Chapters 3 & 6 explain linear regression and regularization with crisp visuals.',
      },
    ],
  },
  {
    id: 'logistic-naive-bayes',
    chapterId: 'classical-ml',
    order: 10,
    title: 'Logistic Regression, Softmax & Naive Bayes',
    shortSummary:
      'Linear probabilistic classifiers, log-odds interpretation, multi-class extension, and generative Bayes assumptions.',
    plainEnglishIntro:
      'Despite its name, Logistic Regression is a *classification* model—it outputs a clean probability between 0 and 1 instead of an unbounded number by wrapping a linear score inside an S-shaped sigmoid curve. Naive Bayes solves the same task from a completely different angle: it looks at how often each clue shows up inside spam vs. normal emails, multiplies those odds together, and picks the likelier class.',
    realWorldAnalogy: {
      title: 'Two doctors diagnosing a patient',
      body: 'Logistic Regression weighs symptoms directly to output "72% chance of flu." Naive Bayes looks at past charts asking "when someone had the flu, how often did they have fever, cough, and fatigue?"—assuming each symptom happens independently, which is slightly naive yet surprisingly effective.',
    },
    workedExample: {
      scenario: 'Filtering spam emails containing the word "lottery" and an unseen word "cryptogiveaway".',
      walkthrough: [
        'Logistic Regression learns a positive weight on "lottery", pushing the email’s probability above 0.90 via the sigmoid curve.',
        'Naive Bayes multiplies P("lottery" | spam) × P("cryptogiveaway" | spam). Without Laplace smoothing, the unseen word has probability 0—wiping out the entire product! Adding +1 pseudocount keeps calculations smooth.',
      ],
    },
    readMinutes: 7,
    difficulty: 'Foundational',
    interviewWeight: 'Essential',
    keyTakeaway:
      'Logistic regression maximizes log-likelihood (minimizes convex cross-entropy loss) with no closed-form solution, while Naive Bayes thrives in high-dimensional small-sample text baselines.',
    sections: [
      {
        heading: 'Logistic Regression & Log-Odds',
        paragraphs: [
          'Logistic regression models the log-odds of the positive class linearly and squashes that score into a valid probability (0, 1). For 3+ mutually exclusive classes, Softmax generalizes the exact same idea so all probabilities add up to 1.',
        ],
        formula: {
          latex: '\\log\\frac{p}{1 - p} = \\mathbf{w}^T \\mathbf{x} + b, \\qquad \\sigma(z) = \\frac{1}{1 + e^{-z}}',
          caption: 'Linear log-odds link and sigmoid function. Adding +1 to feature xⱼ multiplies the odds by exp(wⱼ).',
        },
        bullets: [
          'MSE is non-convex when wrapped around a sigmoid; binary cross-entropy (log-loss) is strictly convex so gradient descent always reaches the single global minimum.',
          'Multiclass options: Softmax (multinomial) trains classes jointly; One-vs-Rest (OvR) trains K independent binary classifiers.',
        ],
      },
      {
        heading: 'Naive Bayes Classifiers',
        paragraphs: [
          'Pick the variant matching your feature type:',
        ],
        bullets: [
          'Gaussian NB assumes continuous features follow bell curves inside each class.',
          'Multinomial NB handles discrete word counts—always pair with Laplace (add-α) smoothing.',
          'Bernoulli NB handles binary yes/no word presence indicators.',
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
      {
        label: 'Google ML Crash Course: Logistic Regression',
        url: 'https://developers.google.com/machine-learning/crash-course',
        note: 'Fast, visual introduction to sigmoid, log-odds, and log-loss.',
      },
    ],
  },
  {
    id: 'knn-svm',
    chapterId: 'classical-ml',
    order: 11,
    title: 'K-Nearest Neighbors & Support Vector Machines',
    shortSummary:
      'Instance-based lazy learning, the curse of dimensionality, maximum-margin hyperplanes, and the kernel trick.',
    plainEnglishIntro:
      'KNN classifies a new point simply by asking its k closest neighbors to vote—"you are the average of the company you keep." SVM takes a geometric view: instead of relying on every single data point, it draws the widest possible clear street (margin) between two classes, paying attention only to the tricky edge cases right along the curb called support vectors.',
    realWorldAnalogy: {
      title: 'Neighborhood voting vs. building the widest highway',
      body: 'KNN moves into a town and asks the 5 nearest houses whether it’s a quiet street. SVM places the widest possible highway divider separating two neighborhoods—only the houses right next to the fence affect where the divider sits.',
    },
    workedExample: {
      scenario: 'Separating healthy vs. faulty chips whose measurements form a bullseye ring (one class inside a circle, the other around it).',
      walkthrough: [
        'A straight linear boundary fails miserably on concentric circles.',
        'Using SVM with an RBF (Gaussian) kernel implicitly lifts points into a curved higher space where a flat plane separates the inner circle cleanly from the outer ring.',
        'Because KNN checks distances, it also works—as long as features are scaled identically and dimensionality stays low.',
      ],
    },
    readMinutes: 6,
    difficulty: 'Intermediate',
    interviewWeight: 'High',
    keyTakeaway:
      'SVM maximizes geometric margin relying only on boundary support vectors; KNN stores all training points and suffers severely in high dimensions without metric learning or reduction.',
    sections: [
      {
        heading: 'K-Nearest Neighbors (KNN)',
        paragraphs: [
          'KNN does zero work at training time (it simply stores the dataset) and all work at prediction time measuring distances. Tiny k (like k=1) creates jagged overfitted boundaries; huge k smooths everything toward the majority class.',
        ],
        bullets: [
          'Always scale features before measuring Euclidean or Manhattan distances.',
          'Curse of dimensionality: with dozens or hundreds of noisy columns, every point starts looking nearly equally far apart.',
        ],
      },
      {
        heading: 'Support Vector Machines & Kernel Trick',
        paragraphs: [
          'Soft-margin SVMs allow a controlled number of points to cross the margin using parameter C. Higher C insists on fewer training mistakes (tighter margin, overfitting risk); lower C accepts a few errors to keep a wider, calmer boundary.',
        ],
        formula: {
          latex: 'K(\\mathbf{x}, \\mathbf{x}\') = \\exp\\bigl(-\\gamma \\|\\mathbf{x} - \\mathbf{x}\'\\|_2^2\\bigr)',
          caption: 'RBF (Gaussian) kernel computes similarity as if mapped into infinite dimensions without ever building those coordinates.',
        },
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
      {
        label: 'scikit-learn Support Vector Machines Guide',
        url: 'https://scikit-learn.org/stable/modules/svm.html',
        note: 'Clear boundary visualizations showing C, gamma, and kernel differences.',
      },
    ],
  },
  {
    id: 'trees-ensembles',
    chapterId: 'classical-ml',
    order: 12,
    title: 'Decision Trees, Random Forests & Gradient Boosting',
    shortSummary:
      'Gini vs. Entropy splitting, bagging vs. boosting variance/bias dynamics, and why XGBoost/LightGBM dominate tabular data.',
    plainEnglishIntro:
      'A single decision tree works like a game of 20 Questions—asking simple threshold questions ("Is age > 30?", "Is balance < $500?") until groups become pure. One deep tree tends to memorize noise, so modern data science combines hundreds of trees in two winning ways: Random Forests build many diverse trees independently and average their votes; Gradient Boosting builds shallow trees one after another, where each new tree fixes the mistakes left behind by the previous ones.',
    realWorldAnalogy: {
      title: 'Two ways to run a committee',
      body: 'Random Forest is a panel of independent judges who each inspect slightly different clues and vote together (canceling wild individual guesses). Gradient Boosting is a relay team where each runner picks up right where the previous runner fell short and closes the remaining gap.',
    },
    workedExample: {
      scenario: 'Predicting loan defaults across 200,000 spreadsheet rows with mixed numbers, categories, and missing cells.',
      walkthrough: [
        'Start with a single Decision Tree (depth 4) for quick intuition and sanity checking.',
        'Train a Random Forest for a robust baseline—very hard to overfit badly and needs almost no feature scaling.',
        'Switch to LightGBM or XGBoost with a small learning rate (0.03–0.1) and early stopping to squeeze out top tabular accuracy.',
      ],
    },
    readMinutes: 8,
    difficulty: 'Intermediate',
    interviewWeight: 'Essential',
    keyTakeaway:
      'Random Forests cut variance by averaging decorrelated deep trees in parallel; Gradient Boosting cuts bias by fitting shallow trees sequentially to pseudo-residuals.',
    visualizerId: 'impurity-curves',
    sections: [
      {
        heading: 'How a Tree Picks Its Best Split',
        paragraphs: [
          'At each node, the tree searches features and cutoffs to make the resulting left and right groups as "pure" as possible—meaning mostly one class. Gini impurity and Entropy measure mixed-ness, peaking at a 50/50 split and hitting zero when a node is completely pure.',
        ],
        formula: {
          latex: '\\mathrm{Gini}(p) = 1 - \\sum_{k=1}^{K} p_k^2, \\qquad H(p) = -\\sum_{k=1}^{K} p_k \\log_2 p_k',
          caption: 'Gini impurity (faster, avoids log) and Shannon entropy produce nearly identical trees in practice.',
        },
      },
      {
        heading: 'Bagging vs. Boosting Architectures',
        paragraphs: [
          'Gradient boosted trees (XGBoost, LightGBM, CatBoost) remain the go-to winner for most business tabular datasets because they capture complex feature interactions, resist outliers, and handle mixed units effortlessly.',
        ],
        bullets: [
          'Random Forest subsamples both rows (bootstrapping) and features (≈ √d per split) so dominant columns do not force every tree to look alike.',
          'Gradient Boosting (GBM) trains each shallow tree on the negative gradient of the loss (plain residuals for MSE).',
          'XGBoost adds second-order curvature (Hessians), L1/L2 leaf regularization, and learned defaults for missing values.',
          'LightGBM uses histogram binning and leaf-wise growth (max-depth guarded) for huge speed gains on large datasets.',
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
      {
        label: 'scikit-learn Ensemble Methods Guide',
        url: 'https://scikit-learn.org/stable/modules/ensemble.html',
        note: 'Detailed breakdown of RandomForest, ExtraTrees, AdaBoost, and HistGradientBoosting.',
      },
      {
        label: 'StatQuest: Random Forests & XGBoost',
        url: 'https://statquest.org/video-index/',
        note: 'Widely considered the easiest visual walkthrough of boosting math.',
      },
    ],
  },
  {
    id: 'clustering-algorithms',
    chapterId: 'classical-ml',
    order: 13,
    title: 'K-Means, Hierarchical Clustering & DBSCAN',
    shortSummary:
      'Centroid partitioning, linkage dendrograms, density-based arbitrary shapes, and evaluating unsupervised quality.',
    plainEnglishIntro:
      'Clustering groups similar items together when nobody gave you category labels ahead of time. K-Means drops K pin markers and slides them toward the centers of round blobs. Hierarchical clustering builds a branching family tree (dendrogram) so you can decide where to slice groups later. DBSCAN walks through crowded neighborhoods connecting dense spots while leaving lonely points marked clearly as outliers.',
    realWorldAnalogy: {
      title: 'Grouping party guests in a room',
      body: 'K-Means asks you to place 4 tables and everyone sits at the nearest table (works great for round circles). DBSCAN traces connected conversation circles of any snake-like shape and leaves anyone standing alone near the snack bar labeled "noise."',
    },
    workedExample: {
      scenario: 'Mapping GPS taxi pickups across a city with riverfront avenues and rare airport rides.',
      walkthrough: [
        'K-Means struggles because pickups wind along curved streets rather than neat circles, and isolated suburban rides drag centroids off course.',
        'DBSCAN with ε = 200m and min_samples = 15 traces the dense downtown streets cleanly and flags lone outliers as −1 noise.',
      ],
    },
    readMinutes: 6,
    difficulty: 'Intermediate',
    interviewWeight: 'High',
    keyTakeaway:
      'Use K-Means++ for spherical scalable clusters, Hierarchical Ward linkage when exploring unknown granularity, and DBSCAN for non-convex clusters with explicit outlier noise.',
    sections: [
      {
        heading: 'Algorithm Mechanics & Evaluation',
        paragraphs: [
          'Because there is no ground-truth label in clustering, scaling features and picking the right distance metric effectively define what "similar" means.',
        ],
        bullets: [
          'K-Means minimizes within-cluster variance (inertia); K-Means++ spreads initial seeds wisely to avoid poor starting spots.',
          'Agglomerative Hierarchical Clustering merges closest groups bottom-up using single, complete, average, or Ward linkage.',
          'DBSCAN discovers arbitrarily shaped dense clusters using radius ε and min_samples—requiring no K upfront.',
        ],
        formula: {
          latex: 's(i) = \\frac{b(i) - a(i)}{\\max\\{a(i), b(i)\\}} \\in [-1, 1]',
          caption: 'Silhouette score comparing intra-cluster tightness a(i) against distance to the nearest rival cluster b(i).',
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
      {
        label: 'scikit-learn Clustering Overview',
        url: 'https://scikit-learn.org/stable/modules/clustering.html',
        note: 'Famous side-by-side visual grid showing every cluster algorithm across tricky shapes.',
      },
    ],
  },
  {
    id: 'dimensionality-reduction',
    chapterId: 'classical-ml',
    order: 14,
    title: 'PCA, LDA & Factor Analysis',
    shortSummary:
      'Orthogonal variance maximization, supervised class separation, latent factor models, and nonlinear visual embeddings.',
    plainEnglishIntro:
      'When a dataset has hundreds of overlapping columns, it’s hard to visualize, slow to train, and full of redundancy. Principal Component Analysis (PCA) rotates your coordinate system to find the few directions where the data spreads out the most—capturing the big picture in far fewer summary axes. Linear Discriminant Analysis (LDA) goes one step further: it uses class labels to find axes that pull distinct categories as far apart as possible.',
    realWorldAnalogy: {
      title: 'Taking the best shadow photo of a 3D sculpture',
      body: 'A 3D teapot casts a flat 2D shadow. PCA chooses the camera angle where the shadow looks most spread out and detailed (unsupervised). LDA chooses the angle that best keeps two different sculptures separated without overlapping shadows (supervised).',
    },
    workedExample: {
      scenario: 'Visualizing 100 customer purchase metrics on a simple 2D screen.',
      walkthrough: [
        'Standardize all 100 metrics first so dollar columns don’t overpower unit counts.',
        'Run PCA and inspect explained variance ratio—suppose PC1 (38%, "overall spend") and PC2 (21%, "digital vs. in-store") capture 59% of variation.',
        'Plot PC1 vs. PC2 to spot natural shopper clusters visually, keeping in mind rare low-variance signals can still live in dropped components.',
      ],
    },
    readMinutes: 6,
    difficulty: 'Intermediate',
    interviewWeight: 'High',
    keyTakeaway:
      'PCA is unsupervised and preserves maximum global variance; LDA is supervised and maximizes between-class over within-class scatter (at most C−1 axes).',
    sections: [
      {
        heading: 'PCA, LDA & Factor Analysis',
        paragraphs: [
          'PCA computes orthogonal directions capturing maximum variance via SVD of the standardized matrix X. Factor Analysis assumes observed columns reflect fewer hidden latent traits (like "math ability" driving algebra and geometry scores) plus noise.',
        ],
        formula: {
          latex: 'X = U \\Sigma V^T, \\qquad Z_k = X V_k',
          caption: 'Truncated SVD computes top-k principal components cleanly without forming the d×d covariance matrix explicitly.',
        },
        bullets: [
          'Select k components using cumulative explained variance (often 90–95%) or a scree-plot elbow.',
          'LDA leverages labels to maximize between-class over within-class scatter, returning at most C − 1 dimensions for C classes.',
          'Remember: PCA is strictly linear and destroys direct column readability—avoid blindly inserting it ahead of tree ensembles.',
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
      {
        label: 'scikit-learn Decomposition Guide',
        url: 'https://scikit-learn.org/stable/modules/decomposition.html',
        note: 'Clear documentation covering PCA, TruncatedSVD, and Factor Analysis.',
      },
    ],
  },
];
