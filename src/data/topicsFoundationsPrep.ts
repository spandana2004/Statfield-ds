import type { Topic } from '../types/study';

export const TOPICS_FOUNDATIONS_PREP: Topic[] = [
  {
    id: 'ml-paradigms',
    chapterId: 'foundations',
    order: 1,
    title: 'Supervised, Unsupervised & Reinforcement Learning',
    shortSummary:
      'How problem framing determines your objective function, label requirements, and evaluation criteria.',
    plainEnglishIntro:
      'Before choosing an algorithm, you have to ask one simple question: "Do we already have right answers in our historical data to learn from?" Your answer determines which family of machine learning applies. Supervised learning studies labeled examples like answer-key flashcards; unsupervised learning sorts raw data into natural groups without an answer key; reinforcement learning learns by trial and error from scores or rewards over time.',
    realWorldAnalogy: {
      title: 'Think of three ways a child learns',
      body: 'Supervised learning is practicing with a parent pointing at animals and saying "cat" or "dog." Unsupervised learning is dumping a box of LEGO bricks on the floor and sorting them by color and shape on your own. Reinforcement learning is riding a bicycle—no one gives you a formula, you wobble, stay upright for a reward, and adjust over time.',
    },
    workedExample: {
      scenario: 'An e-commerce company asks you to "reduce customer churn."',
      walkthrough: [
        'Supervised binary classification: use past customers labeled churned (1) or stayed (0) to predict who will cancel next month.',
        'Unsupervised segmentation: if you want to understand *types* of shoppers first, cluster users by browsing frequency and basket size with no churn label.',
        'Reinforcement learning / bandits: decide which retention discount (0%, 10%, 20%) to offer each shopper and learn from whether they stay and remain profitable.',
      ],
    },
    readMinutes: 6,
    difficulty: 'Foundational',
    interviewWeight: 'Essential',
    keyTakeaway:
      'Start every modeling interview by clarifying whether ground-truth labels exist, whether the target is continuous or discrete, and whether decisions affect future data.',
    sections: [
      {
        heading: 'How Each Learning Family Works',
        paragraphs: [
          'Supervised learning takes historical pairs of inputs (features like house size and neighborhood) and known outputs (actual sale price). During training, the algorithm adjusts internal rules so its predictions get as close as possible to the known answers—minimizing a chosen loss function.',
          'Unsupervised learning only sees input features with no target column. Its job is to reveal hidden patterns: finding customer segments, compressing dozens of correlated columns into a few summary themes, or flagging unusual records that sit far from normal behavior.',
          'Self-supervised learning sits in between and powers modern AI: instead of paying humans to label millions of examples, the system invents its own label from the raw data—for example, hiding one word in a sentence and training to fill in the blank.',
          'Reinforcement learning handles sequential decisions where today’s action affects tomorrow’s situation (like ad bidding, pricing, or robotics). The agent tries actions, observes delayed rewards, and learns a policy balancing exploration (trying new things) and exploitation (using what already works).',
        ],
        formula: {
          latex: '\\hat{f} = \\arg\\min_{f \\in \\mathcal{F}} \\; \\frac{1}{n} \\sum_{i=1}^{n} \\mathcal{L}\\bigl(y_i, f(\\mathbf{x}_i)\\bigr) + \\lambda \\Omega(f)',
          caption: 'Empirical risk minimization: pick the rule f with lowest average mistake cost L(y, f(x)) plus an optional simplicity penalty Ω(f).',
        },
      },
      {
        heading: 'Choosing the Right Framing in Practice',
        paragraphs: [
          'Senior interviewers love open-ended prompts because the exact same business problem can often be framed in multiple ways. Explaining the trade-off between framings signals maturity much faster than naming a trendy algorithm.',
        ],
        bullets: [
          'Regression predicts continuous numbers (delivery time, house price, monthly revenue) measured by RMSE or MAE.',
          'Classification predicts categories (spam vs. ham, fraud vs. valid) using probabilities and decision thresholds.',
          'Clustering and anomaly detection organize unlabeled data or spot rare failures when labeling is slow or attacks constantly evolve.',
          'Ranking orders candidates (search results, recommendations) so the most relevant items sit at the top.',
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
      'Confusing k-NN (supervised lazy learner that needs labels) with k-means (unsupervised clustering algorithm).',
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
      {
        label: 'Google Machine Learning Crash Course',
        url: 'https://developers.google.com/machine-learning/crash-course',
        note: 'Crisp, visual, beginner-friendly walkthrough of supervised framing and core ML terms.',
      },
      {
        label: 'An Introduction to Statistical Learning (Free PDF)',
        author: 'James, Witten, Hastie & Tibshirani',
        url: 'https://www.statlearning.com/',
        note: 'Chapter 2 gives the clearest foundational explanation of statistical learning.',
      },
    ],
  },
  {
    id: 'bias-variance',
    chapterId: 'foundations',
    order: 2,
    title: 'Bias–Variance Trade-off & Generalization',
    shortSummary:
      'Decomposing expected prediction error into systematic bias, sampling variance, and irreducible noise.',
    plainEnglishIntro:
      'Every model makes mistakes for three completely different reasons. Bias happens when a model is too simple and misses the real pattern—like trying to draw a curvy road with a rigid straight ruler. Variance happens when a model is overly twitchy and chases random noise in its training sample—like memorizing every bump in one practice test instead of learning the rules. Irreducible noise is natural randomness you can never predict, no matter how clever your model is.',
    realWorldAnalogy: {
      title: 'Archery target analogy',
      body: 'High bias is hitting a tight cluster of arrows far off to the left of the bullseye (consistently wrong). High variance is scattering arrows all around the target widely (inconsistent). The sweet spot—low bias and low variance—puts arrows tightly grouped right on the bullseye.',
    },
    workedExample: {
      scenario: 'Predicting electricity demand across temperature using historical daily logs.',
      walkthrough: [
        'Degree 1 line (high bias): predicts more demand as heat rises, completely missing that heating spikes in freezing winter too. Both train and test errors are high.',
        'Degree 2–3 curve (balanced): captures the smooth U-shaped curve (high in winter, low in spring, high in summer) and generalizes accurately to next year.',
        'Degree 15 squiggle (high variance): snakes through every freak holiday or outage day in training. Training error is near zero, but test error explodes on unseen days.',
      ],
    },
    readMinutes: 7,
    difficulty: 'Foundational',
    interviewWeight: 'Essential',
    keyTakeaway:
      'Total expected error is minimized not at zero training error, but where marginal reductions in squared bias equal marginal increases in estimation variance.',
    visualizerId: 'bias-variance',
    sections: [
      {
        heading: 'Expected Test Error Decomposition',
        paragraphs: [
          'For squared-error regression evaluated at an unseen point x, the expected prediction error across random training sets splits cleanly into three non-negative components. Diagnosing which component dominates tells you immediately whether to collect more data, engineer richer features, or simplify your model.',
        ],
        formula: {
          latex: '\\mathbb{E}\\bigl[(y - \\hat{f}(x))^2\\bigr] = \\underbrace{\\bigl(\\mathbb{E}[\\hat{f}(x)] - f(x)\\bigr)^2}_{\\text{Bias}^2} + \\underbrace{\\operatorname{Var}\\bigl(\\hat{f}(x)\\bigr)}_{\\text{Variance}} + \\underbrace{\\sigma^2}_{\\text{Irreducible Noise}}',
          caption: 'Exact squared-error bias–variance decomposition at a fixed test input x.',
        },
        bullets: [
          'Bias measures systematic error from wrong structural assumptions (e.g., fitting a straight line to curved demand).',
          'Variance measures how wildly predictions fluctuate if you retrain on a fresh random sample from the same population.',
          'Irreducible noise σ² captures unmeasured factors and inherent randomness—collecting cleaner signal features is the only way to lower it.',
        ],
      },
      {
        heading: 'Modern Nuance: Double Descent',
        paragraphs: [
          'Classical U-shaped error curves describe traditional statistical models. In very large deep neural networks, once training error drops to zero (the interpolation threshold), adding even more parameters can actually reduce test error again because optimization favors smoother minimum-norm curves.',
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
      {
        label: 'Google ML Crash Course: Generalization & Overfitting',
        url: 'https://developers.google.com/machine-learning/crash-course',
        note: 'Interactive visual guide to loss curves and complexity.',
      },
      {
        label: 'StatQuest Video Index (Bias & Variance)',
        url: 'https://statquest.org/video-index/',
        note: 'Short, crystal-clear visual explanation of bias vs. variance.',
      },
    ],
  },
  {
    id: 'overfitting-regularization',
    chapterId: 'foundations',
    order: 3,
    title: 'Underfitting, Overfitting & Complexity Control',
    shortSummary:
      'Practical remedies to close the generalization gap without sacrificing predictive signal.',
    plainEnglishIntro:
      'Overfitting is what happens when a model gets an A+ on homework it has already seen and fails the final exam with fresh questions. Underfitting is failing both the homework and the final exam because the model never grasped the core idea. Complexity control is simply tuning how flexible the model is allowed to be so it captures real patterns while ignoring fluke noise.',
    realWorldAnalogy: {
      title: 'Memorizing vs. understanding for a test',
      body: 'If you memorize word-for-word that "Question 3 on the practice sheet is B," you overfit. If you only skim the chapter titles for two minutes, you underfit. Regularization is like writing concise summary notes that force you to remember general principles rather than trivia.',
    },
    workedExample: {
      scenario: 'Your churn model scores 99% AUC on training data but 71% AUC on validation.',
      walkthrough: [
        'First check for data leakage (e.g., a column like "cancellation_email_sent_date" accidentally left inside training).',
        'Plot a learning curve to verify whether training and validation scores are slowly converging as you add rows.',
        'Apply complexity controls: cap tree depth (max_depth=4), increase min_samples_leaf, add L2 penalty, or prune noisy features.',
      ],
    },
    readMinutes: 6,
    difficulty: 'Foundational',
    interviewWeight: 'Essential',
    keyTakeaway:
      'Always compare training loss, validation loss, and naive baseline error together before choosing a complexity intervention.',
    sections: [
      {
        heading: 'Core Diagnostic Playbook',
        paragraphs: [
          'Never stare at a single validation number in isolation. A 78% accuracy sounds weak until you discover predicting the majority class gets 50% and human experts get 80%. Comparing baseline, train, and validation scores together instantly tells you which problem you are solving.',
        ],
        bullets: [
          'Plot learning curves (error vs. sample size): two high curves meeting early indicate underfitting; a wide stubborn gap indicates overfitting.',
          'Regularize parameters via L1/L2 penalties, tree depth limits (max_depth, min_samples_leaf), early stopping, or neural dropout.',
          'Always suspect target leakage whenever validation results look shockingly good during development.',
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
      {
        label: 'scikit-learn Learning Curves Guide',
        url: 'https://scikit-learn.org/stable/modules/learning_curve.html',
        note: 'Hands-on visual examples of underfitting vs. overfitting.',
      },
    ],
  },
  {
    id: 'eda-diagnostics',
    chapterId: 'data-prep',
    order: 4,
    title: 'Exploratory Data Analysis & Distribution Diagnostics',
    shortSummary:
      'Systematic checks for skewness, multicollinearity, target leakage, and data quality before modeling.',
    plainEnglishIntro:
      'Exploratory Data Analysis (EDA) is simply getting to know your dataset like a detective before letting an algorithm touch it. Real-world tables are messy—columns contain placeholder zeros like -999, timestamps arrive in mixed time zones, or one extreme outlier bends the average completely out of shape. Careful EDA exposes these surprises early so you build a trustworthy model on clean foundations.',
    realWorldAnalogy: {
      title: 'Inspecting ingredients before cooking',
      body: 'No chef blends ingredients straight from mystery jars without smelling and tasting them first. EDA checks whether the "sugar" jar is actually salt before you spend hours baking the cake.',
    },
    workedExample: {
      scenario: 'A delivery dataset shows an average delivery time of 95 minutes, even though most riders arrive in 25 minutes.',
      walkthrough: [
        'Univariate check: plot a histogram and discover a tiny handful of unclosed orders logged at 4,000+ minutes dragging the mean upward—median (26 min) tells the true story.',
        'Bivariate check: compare duration against weather and time of day using Spearman rank correlation to catch non-linear rush-hour spikes.',
        'Leakage check: verify "actual_tip_amount" isn’t accidentally included when trying to predict delivery ETA before drop-off.',
      ],
    },
    readMinutes: 6,
    difficulty: 'Foundational',
    interviewWeight: 'High',
    keyTakeaway:
      'Five minutes of targeted EDA—checking units, duplicates, missingness mechanisms, and target timing—prevents weeks of wasted model tuning.',
    sections: [
      {
        heading: 'Structured Four-Pass EDA',
        paragraphs: [
          'Running a repeatable four-pass checklist ensures you never skip subtle traps like Simpson’s paradox or sudden logging outages.',
        ],
        bullets: [
          'Univariate pass: shape, skew, kurtosis, cardinality, sentinel placeholders (-999, 1970-01-01), exact duplicates.',
          'Bivariate pass: Pearson (linear) vs. Spearman (monotonic rank) correlation, mutual information, target distributions by segment.',
          'Multivariate pass: Variance Inflation Factor (VIF) to surface multicollinearity among linear predictors.',
          'Temporal pass: row counts over time, abrupt schema shifts, and confirming every feature is strictly known at prediction time.',
        ],
        formula: {
          latex: '\\mathrm{VIF}_j = \\frac{1}{1 - R_j^2}',
          caption: 'Variance Inflation Factor for predictor j; values above 5–10 signal strong collinearity with other columns.',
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
      {
        label: 'Seeing Theory — Probability & Statistics Visuals',
        url: 'https://seeing-theory.brown.edu/',
        note: 'Interactive visual guide to distributions, means, variance, and correlation.',
      },
    ],
  },
  {
    id: 'feature-scaling',
    chapterId: 'data-prep',
    order: 5,
    title: 'Feature Scaling: Normalization vs. Standardization',
    shortSummary:
      'Why distance-based and gradient-optimized models require consistent scales—and how outliers distort each scaler.',
    plainEnglishIntro:
      'Imagine predicting home prices using two columns: "number of bedrooms" (values 1 to 5) and "annual income in dollars" (values 30,000 to 500,000). To a distance-based algorithm like KNN, a $100 difference in income looks twenty times bigger than adding four extra bedrooms! Feature scaling puts every numeric column on a comparable ruler so no feature drowns out another simply because of its units.',
    realWorldAnalogy: {
      title: 'Comparing apples on the same scale',
      body: 'If you grade a student out of 10 in Math and out of 1,000 in History, simply adding the two raw scores means History completely decides the final grade. Converting both to percentages (Min-Max) or class z-scores (Standardization) compares performance fairly.',
    },
    workedExample: {
      scenario: 'Customer incomes are [$30k, $40k, $50k, $60k, $400k].',
      walkthrough: [
        'Min-Max scaling divides by ($400k − $30k = $370k), squashing the four typical customers tightly into [0.00, 0.08] because of one wealthy outlier.',
        'Z-score standardization centers around the mean and divides by standard deviation—better spread, though still mildly pulled by $400k.',
        'Robust scaling uses the median ($50k) and IQR ($20k), keeping typical customers evenly spaced regardless of how extreme the top outlier gets.',
      ],
    },
    readMinutes: 6,
    difficulty: 'Foundational',
    interviewWeight: 'Essential',
    keyTakeaway:
      'Fit scalers exclusively on the training fold to prevent data leakage, and choose RobustScaler whenever extreme outliers cannot be removed.',
    visualizerId: 'feature-scaling',
    sections: [
      {
        heading: 'When Scaling Matters (and When It Doesn’t)',
        paragraphs: [
          'Algorithms that measure Euclidean distances (KNN, K-Means, DBSCAN, RBF-SVM), apply L1/L2 weight penalties (Ridge, Lasso, Logistic Regression), maximize variance (PCA), or optimize via gradient descent (Neural Networks) all require feature scaling to behave fairly and converge quickly.',
          'Tree-based models (Decision Trees, Random Forests, XGBoost, LightGBM) are completely immune to monotonic scaling because they only ask yes/no threshold questions like "is income > $60,000?"—multiplying every income by 1,000 doesn’t change the order of people at all.',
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
      {
        label: 'scikit-learn Preprocessing Guide',
        url: 'https://scikit-learn.org/stable/modules/preprocessing.html',
        note: 'Clear comparisons and visual plots of every scaler.',
      },
    ],
  },
  {
    id: 'categorical-encoding',
    chapterId: 'data-prep',
    order: 6,
    title: 'Encoding Categorical Variables',
    shortSummary:
      'Transforming nominal, ordinal, and high-cardinality categories cleanly without inventing false order or leaking targets.',
    plainEnglishIntro:
      'Algorithms only do math on numbers, so text columns like "Color = Red, Blue, Green" or "City = Tokyo, Paris, NYC" must be translated into numbers carefully. If you naively replace cities with Tokyo = 1, Paris = 2, NYC = 3, a linear model will wrongly think NYC is literally three times Tokyo! Good encoding preserves true rankings when they exist and avoids inventing fake math order when they don’t.',
    realWorldAnalogy: {
      title: 'Yes/no checkboxes vs. star ratings',
      body: 'A 5-star hotel rating truly has order (4 stars > 2 stars), so numbers 1–5 make sense (Ordinal encoding). Country of origin has no ranking, so you give each country its own checkbox column (One-Hot encoding).',
    },
    workedExample: {
      scenario: 'Encoding a "ZIP code" column with 3,000 unique values to predict delivery fraud.',
      walkthrough: [
        'One-hot encoding creates 3,000 mostly empty columns, exploding memory and slowing training.',
        'Smoothed out-of-fold target encoding replaces each ZIP code with its historical fraud rate *computed from other folds only*, nudging tiny-sample ZIPs gently back toward the overall average fraud rate.',
      ],
    },
    readMinutes: 6,
    difficulty: 'Intermediate',
    interviewWeight: 'High',
    keyTakeaway:
      'Use out-of-fold smoothed target encoding for high-cardinality nominal features in linear or tabular pipelines; never leave raw integer label encoding on unordered categories for linear models.',
    sections: [
      {
        heading: 'Core Encoding Strategies',
        paragraphs: [
          'Pick your encoder based on two questions: does the category have a natural order, and how many unique categories exist?',
        ],
        bullets: [
          'One-Hot Encoding creates binary indicator columns. Drop one redundant reference level (drop="first") for unregularized linear regression to avoid the dummy variable trap (perfect collinearity).',
          'Ordinal Encoding preserves true ranked order (e.g., low = 0, medium = 1, high = 2).',
          'Target (Mean) Encoding replaces a category with a smoothed conditional target statistic computed strictly out-of-fold to prevent severe target leakage and overfitting on rare categories.',
          'Frequency or Hashing Encoding handles ultra-high cardinality (IPs, SKUs) in fixed memory with minimal leakage risk.',
        ],
        formula: {
          latex: '\\hat{e}_c = \\frac{n_c \\bar{y}_c + m \\bar{y}}{n_c + m}',
          caption: 'Smoothed target encoding blending a category’s mean ȳ_c with the global mean ȳ when its sample count n_c is small.',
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
      {
        label: 'scikit-learn Encoding Categorical Features',
        url: 'https://scikit-learn.org/stable/modules/preprocessing.html#encoding-categorical-features',
        note: 'Official reference for OneHotEncoder, OrdinalEncoder, and TargetEncoder.',
      },
    ],
  },
  {
    id: 'feature-selection',
    chapterId: 'data-prep',
    order: 7,
    title: 'Feature Selection: Filter, Wrapper & Embedded Methods',
    shortSummary:
      'Pruning redundant and noisy features to improve generalization, latency, and interpretability.',
    plainEnglishIntro:
      'More columns do not always make a smarter model. Irrelevant columns add random noise, slow down production inference, and make explanations harder for stakeholders. Feature selection keeps only the most helpful *original* columns—unlike PCA, which blends them into abstract combinations you can’t easily explain to a product manager.',
    realWorldAnalogy: {
      title: 'Packing a carry-on suitcase',
      body: 'Filter methods weigh each item quickly before packing (leave out the bowling ball). Wrapper methods test different suitcase outfits one trip at a time (accurate, but painfully slow). Embedded methods automatically leave out what you never actually wear while packing.',
    },
    workedExample: {
      scenario: 'A credit-scoring table has 400 features including 180 nearly constant columns.',
      walkthrough: [
        'Filter pass: instantly drop columns with zero variance or >95% missing values.',
        'Embedded pass: train a quick Lasso or LightGBM model and check permutation importance on a validation fold.',
        'Compare CV score using the top 45 features vs. all 400—often accuracy improves while inference speeds up dramatically.',
      ],
    },
    readMinutes: 5,
    difficulty: 'Intermediate',
    interviewWeight: 'High',
    keyTakeaway:
      'Pair fast filter diagnostics (variance, missingness, correlation) with embedded sparsity (L1, permutation importance) before ever resorting to expensive wrapper search.',
    sections: [
      {
        heading: 'Three Families of Selection',
        paragraphs: [
          'Understanding the speed-vs-accuracy trade-off among filter, wrapper, and embedded methods is a classic data prep interview prompt.',
        ],
        bullets: [
          'Filter methods score features independently using variance thresholds, chi-square, ANOVA F-value, correlation, or mutual information. Very fast, though they miss interactions between two features.',
          'Wrapper methods (forward selection, backward elimination, RFE) repeatedly retrain the model on different subsets. Capture interactions, but are slow and can overfit the subset search.',
          'Embedded methods select features naturally during training—Lasso (L1) shrinks weak weights to exact zero, and tree models evaluate split gain and permutation importance.',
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
      {
        label: 'scikit-learn Feature Selection Guide',
        url: 'https://scikit-learn.org/stable/modules/feature_selection.html',
        note: 'Clean walkthrough of VarianceThreshold, SelectKBest, RFE, and SelectFromModel.',
      },
    ],
  },
  {
    id: 'cleaning-imbalance',
    chapterId: 'data-prep',
    order: 8,
    title: 'Missing Data, Outliers & Class Imbalance (SMOTE)',
    shortSummary:
      'Distinguishing missingness mechanisms, handling extreme values responsibly, and modeling rare events.',
    plainEnglishIntro:
      'Most real datasets have blank cells, extreme outliers, and lopsided classes (like 99.5% normal transactions and only 0.5% fraud). Treating these carelessly ruins models: a naive classifier can score 99.5% accuracy simply by predicting "no fraud" every single time! The secret is understanding *why* data is missing, keeping rare real events intact, and rebalancing only inside your training fold.',
    realWorldAnalogy: {
      title: 'Airport security screening',
      body: 'Almost every suitcase is safe. If a security system ignored every single bag, it would be "99.9% accurate" while completely failing its job. That’s why rare-event problems focus on recall, precision, and weighted mistake costs instead of raw accuracy.',
    },
    workedExample: {
      scenario: 'Building a fraud model where only 100 out of 10,000 transactions are fraudulent.',
      walkthrough: [
        'Split the untouched data first (8,000 train, 2,000 test) using stratified splitting so test reflects the real 1% rate.',
        'Try class_weight="balanced" or tune the decision threshold using the Precision–Recall curve before generating synthetic rows.',
        'If testing SMOTE, synthesize new minority points *only inside the 8,000-row training set*—never touch the 2,000-row test set.',
      ],
    },
    readMinutes: 7,
    difficulty: 'Intermediate',
    interviewWeight: 'Essential',
    keyTakeaway:
      'Never resample or synthesize minority rows before splitting—always evaluate imbalanced models on untouched real-world test distributions using PR-AUC, F1, or business cost.',
    sections: [
      {
        heading: 'Why Values Go Missing (Rubin’s Taxonomy)',
        paragraphs: [
          'Before filling blanks with a median, ask whether the blank itself carries a clue. Skipping an optional income box often tells a risk model something important.',
        ],
        bullets: [
          'MCAR (Missing Completely At Random): missing due to a pure glitch unrelated to any data. Dropping rows stays unbiased.',
          'MAR (Missing At Random): missingness depends on other observed columns (e.g., older respondents skipping app surveys). Iterative or model-based imputation works well.',
          'MNAR (Missing Not At Random): missingness depends on the hidden value itself (e.g., very high earners hiding salary). Add an explicit binary "was_missing" indicator column.',
        ],
      },
      {
        heading: 'Handling Severe Class Imbalance',
        paragraphs: [
          'Address imbalance cleanly across metrics, thresholds, loss weights, or carefully scoped resampling:',
        ],
        bullets: [
          'Class weights rescale the loss penalty directly without inventing artificial data points.',
          'Threshold tuning shifts the cutoff away from 0.50 to optimize F1, recall@K, or dollar profit.',
          'SMOTE creates synthetic minority examples along line segments between nearby minority neighbors—strictly inside each training fold.',
          'Downsampling majority rows speeds up training massively, though output probabilities require prior-odds recalibration afterward.',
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
      {
        label: 'imbalanced-learn Over-Sampling (SMOTE) Docs',
        url: 'https://imbalanced-learn.org/stable/over_sampling.html',
        note: 'Clear explanation and diagrams of SMOTE, ADASYN, and pipeline usage.',
      },
      {
        label: 'Machine Learning Mastery — SMOTE Guide',
        url: 'https://machinelearningmastery.com/smote-oversampling-for-imbalanced-classification/',
        note: 'Step-by-step beginner-friendly tutorial with Python examples.',
      },
    ],
  },
];
