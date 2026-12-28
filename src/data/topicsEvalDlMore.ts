import type { Topic } from '../types/study';

export const TOPICS_EVAL_DL_MORE: Topic[] = [
  {
    id: 'validation-strategies',
    chapterId: 'evaluation',
    order: 15,
    title: 'Data Splits & Cross-Validation Strategies',
    shortSummary:
      'Preventing data leakage through stratified, grouped, time-series, and nested cross-validation.',
    readMinutes: 5,
    difficulty: 'Foundational',
    interviewWeight: 'Essential',
    keyTakeaway:
      'Your cross-validation split must mirror how the model will be deployed in production: split by time for forecasts, by entity/group for repeat users, and preserve ratios with stratification.',
    sections: [
      {
        heading: 'Matching Split Scheme to Data Structure',
        paragraphs: [
          'The train set fits parameters, the validation set selects architectures and hyperparameters, and the locked test set estimates final generalization once. When rows are not i.i.d., random K-fold splits cause severe optimistic leakage.',
        ],
        bullets: [
          'Stratified K-Fold preserves exact class prevalence inside every fold—essential for imbalanced binary targets.',
          'Group K-Fold keeps all rows belonging to the same user, patient, or store inside one fold so models cannot memorize entity identity.',
          'TimeSeriesSplit (expanding or rolling window) ensures training strictly precedes validation—never leak future trends into past folds.',
          'Nested CV separates inner hyperparameter tuning from outer unbiased performance estimation on tiny datasets.',
        ],
      },
    ],
    interviewTraps: [
      'Running random K-fold on stock prices, daily demand, or patient visits from the same person across folds.',
      'Reusing the validation set hundreds of times for feature tweaking until you effectively overfit the validation score.',
    ],
    rapidFireQA: [
      {
        question: 'Why use a separate test set if you already ran 5-fold cross-validation?',
        answer:
          'CV scores guide model selection and hyperparameter choices, introducing subtle selection bias. A final untouched test set gives an unbiased estimate of real-world performance.',
      },
    ],
    sources: [
      { label: 'Data Science Interview Cheat Sheet (Expanded)', author: 'Thirupathi Thangavel' },
      { label: 'scikit-learn Cross-Validation Guide' },
    ],
  },
  {
    id: 'classification-metrics',
    chapterId: 'evaluation',
    order: 16,
    title: 'Confusion Matrix, Precision, Recall, F1, ROC & PR-AUC',
    shortSummary:
      'Selecting threshold-dependent vs. ranking metrics matched to false-positive and false-negative business costs.',
    readMinutes: 7,
    difficulty: 'Foundational',
    interviewWeight: 'Essential',
    keyTakeaway:
      'Optimize ROC-AUC for balanced ranking or balanced misclassification cost; switch to PR-AUC when the positive class is rare because false positives swamp accuracy and look tiny in FPR.',
    visualizerId: 'classification-threshold',
    sections: [
      {
        heading: 'Core Confusion Matrix Ratios',
        paragraphs: [
          'A probability score only becomes a hard decision after applying a threshold τ. Moving τ trades precision against recall continuously across the same underlying model.',
        ],
        formula: {
          latex: '\\text{Precision} = \\frac{TP}{TP + FP}, \\qquad \\text{Recall} = \\frac{TP}{TP + FN}, \\qquad F_1 = \\frac{2PR}{P + R}',
          caption: 'F1 is the harmonic mean of precision and recall, penalizing extreme imbalance between the two.',
        },
        bullets: [
          'Use high Precision when false positives are costly (spam blocking an important email, wrongful account suspension).',
          'Use high Recall when false negatives are costly (cancer screening, critical fraud detection, safety alerts).',
          'Fβ generalizes F1: β > 1 weights recall heavier; β < 1 weights precision heavier.',
          'Log-loss and Brier score evaluate probability calibration—crucial when downstream code multiplies probabilities by dollar values.',
        ],
      },
      {
        heading: 'ROC-AUC vs. PR-AUC',
        paragraphs: [
          'ROC plots TPR (Recall) against FPR = FP / (FP + TN). Under extreme imbalance (e.g., 100,000 negatives), even 1,000 false alarms yields FPR = 1%, making ROC-AUC appear rosy (0.98+). Precision-Recall curves expose those 1,000 false alarms immediately.',
        ],
      },
    ],
    comparison: {
      title: 'Metric decision matrix',
      headers: ['Metric', 'Threshold-free?', 'Best for', 'Key caveat'],
      rows: [
        ['Accuracy', 'No', 'Balanced classes, equal costs', 'Misleading on skewed targets'],
        ['F1 / Fβ', 'No', 'Precision–recall balance', 'Ignores true negatives (TN)'],
        ['ROC-AUC', 'Yes (ranking)', 'Ranking quality across balanced sets', 'Optimistic when negatives dominate'],
        ['PR-AUC', 'Yes (ranking)', 'Rare positive detection (fraud, CTR)', 'Baseline equals positive rate'],
        ['Log-Loss', 'Yes (probabilistic)', 'Well-calibrated probabilities', 'Harshly penalizes confident errors'],
      ],
    },
    interviewTraps: [
      'Saying “AUC is the probability a model classifies a random example correctly”—it is the probability a random positive ranks higher than a random negative.',
      'Assuming a model with great ROC-AUC automatically has calibrated probabilities.',
    ],
    rapidFireQA: [
      {
        question: 'If you double the dataset by duplicating every observation identically, does ROC-AUC change?',
        answer:
          'No—both TPR and FPR ratios stay unchanged across every threshold.',
      },
    ],
    sources: [
      { label: 'Data Science Interview Cheat Sheet (Expanded)', author: 'Thirupathi Thangavel' },
      { label: 'The Relationship Between Precision-Recall and ROC Curves', author: 'Davis & Goadrich (2006)' },
    ],
  },
  {
    id: 'regression-metrics-loss',
    chapterId: 'evaluation',
    order: 17,
    title: 'MAE, MSE, RMSE, R² & Loss Functions',
    shortSummary:
      'Matching evaluation metrics and differentiable training losses to error geometry and outlier tolerance.',
    readMinutes: 6,
    difficulty: 'Foundational',
    interviewWeight: 'Essential',
    keyTakeaway:
      'Minimizing MSE recovers the conditional mean E[y|x], minimizing MAE recovers the conditional median, and Huber loss smoothly combines the best of both.',
    sections: [
      {
        heading: 'Regression Metrics',
        paragraphs: [
          'Always distinguish your differentiable training loss from your business evaluation metric—RMSE penalizes large errors quadratically, whereas MAE treats every unit of error equally.',
        ],
        formula: {
          latex: '\\mathrm{RMSE} = \\sqrt{\\frac{1}{n}\\sum_{i=1}^n (y_i - \\hat{y}_i)^2}, \\qquad R^2 = 1 - \\frac{\\sum (y_i - \\hat{y}_i)^2}{\\sum (y_i - \\bar{y})^2}',
          caption: 'RMSE stays in target units; Adjusted R² penalizes adding uninformative predictors.',
        },
        bullets: [
          'MAE is robust to extreme target outliers but has a constant non-smooth gradient at zero.',
          'MAPE explodes when actual values approach zero and penalizes over-predictions less severely than under-predictions on capped ranges.',
          'Huber loss is quadratic for |e| ≤ δ and linear beyond δ—ideal for noisy real-world regression.',
          'Common classification losses: Binary/Categorical Cross-Entropy (log-loss) for calibrated probabilities; Hinge loss for max-margin SVMs.',
        ],
      },
    ],
    interviewTraps: [
      'Saying R² is always bounded between 0 and 1—on a held-out test set, R² can be negative when a model performs worse than predicting the constant mean.',
      'Relying on R² alone after adding dozens of random columns (train R² never decreases; check Adjusted R² or CV RMSE).',
    ],
    rapidFireQA: [
      {
        question: 'If a stakeholder asks for median delivery ETA instead of average ETA, which loss should you train with?',
        answer:
          'MAE (L1 / quantile loss with q = 0.5), because its Bayes-optimal point forecast is the conditional median.',
      },
    ],
    sources: [
      { label: 'Data Science Interview Cheat Sheet (Expanded)', author: 'Thirupathi Thangavel' },
      { label: 'ISLR — Assessing Model Accuracy', author: 'James et al.' },
    ],
  },
  {
    id: 'hyperparameter-tuning',
    chapterId: 'evaluation',
    order: 18,
    title: 'Grid Search, Random Search & Bayesian Optimization',
    shortSummary:
      'Budget-aware search strategies to tune model capacity efficiently without overfitting validation folds.',
    readMinutes: 5,
    difficulty: 'Intermediate',
    interviewWeight: 'High',
    keyTakeaway:
      'Random search strictly beats grid search on fixed budgets when only a few hyperparameters drive performance; Bayesian optimization (Optuna/TPE) excels when each trial is expensive.',
    sections: [
      {
        heading: 'Comparing Search Paradigms',
        paragraphs: [
          'Parameters (weights, tree splits) are learned from data; hyperparameters (learning rate, depth, C, dropout) govern the learning process itself.',
        ],
        bullets: [
          'Grid Search tests every Cartesian combination—exponentially wasteful when some dimensions barely matter.',
          'Random Search samples unique coordinates across every important dimension simultaneously, especially on log-uniform scales for learning rates and regularization strengths.',
          'Bayesian Optimization builds a surrogate model (Gaussian Process or Tree-structured Parzen Estimator) and optimizes an acquisition function (e.g., Expected Improvement) to balance exploration vs. exploitation.',
          'Successive Halving / Hyperband terminates poor trials early on small budgets (epochs or subsamples) to concentrate compute on winners.',
        ],
      },
    ],
    interviewTraps: [
      'Searching learning rates linearly [0.0001, 0.25, 0.5, 0.75, 1.0] instead of log-scale [1e-4, 3e-4, 1e-3, 3e-3, 1e-2].',
      'Skipping a strong untuned baseline before launching a multi-hour Optuna sweep.',
    ],
    rapidFireQA: [
      {
        question: 'Why does Bergstra & Bengio (2012) show Random Search beats Grid Search?',
        answer:
          'When loss depends mainly on 1–2 “effective” dimensions out of many, a 5×5 grid tests only 5 distinct values of the crucial hyperparameter while 25 random trials test 25 distinct values.',
      },
    ],
    sources: [
      { label: 'Data Science Interview Cheat Sheet (Expanded)', author: 'Thirupathi Thangavel' },
      { label: 'Random Search for Hyper-Parameter Optimization', author: 'Bergstra & Bengio (2012)' },
    ],
  },
  {
    id: 'neural-foundations',
    chapterId: 'deep-learning',
    order: 19,
    title: 'Perceptrons, MLPs & Activation Functions',
    shortSummary:
      'Why non-linearity enables universal approximation, and comparing Sigmoid, Tanh, ReLU, GELU, and Softmax.',
    readMinutes: 6,
    difficulty: 'Intermediate',
    interviewWeight: 'Essential',
    keyTakeaway:
      'Without nonlinear activations, stacking any number of linear layers collapses mathematically into a single matrix multiply.',
    visualizerId: 'activation-functions',
    sections: [
      {
        heading: 'Forward Computation & Activation Choices',
        paragraphs: [
          'A multi-layer perceptron interleaves affine transformations (Wx + b) with element-wise nonlinearities. Choice of activation governs gradient magnitude, zero-centering, and dead-unit behavior.',
        ],
        formula: {
          latex: '\\mathrm{ReLU}(z) = \\max(0, z), \\qquad \\sigma(z) = \\frac{1}{1 + e^{-z}}, \\qquad \\mathrm{Softmax}(z)_k = \\frac{e^{z_k}}{\\sum_j e^{z_j}}',
          caption: 'Core hidden and output activation functions across classification and deep architectures.',
        },
        bullets: [
          'Sigmoid (0, 1): saturates at both tails with max derivative 0.25—severe vanishing gradients in deep hidden layers; reserve for binary output probabilities.',
          'Tanh (-1, 1): zero-centered so faster early convergence than sigmoid, but still saturates at extremes.',
          'ReLU: non-saturating positive slope (1) and sparse activations; watch for “dying ReLU” where large negative biases lock gradient to zero.',
          'Leaky ReLU / GELU / SiLU: allow small negative flow or smooth curvature—GELU is standard inside modern Transformer FFNs.',
        ],
      },
    ],
    interviewTraps: [
      'Initializing all neural network weights to zero—every hidden neuron computes identical activations and receives identical gradients (symmetry never breaks).',
      'Forgetting log-sum-exp numerical stability shifting in manual Softmax implementations.',
    ],
    rapidFireQA: [
      {
        question: 'Why are He and Xavier weight initializations used?',
        answer:
          'They scale initial weight variance inversely with layer width (fan-in / fan-out) so forward activations and backward gradients neither vanish nor explode at step 0.',
      },
    ],
    sources: [
      { label: 'Data Science Interview Cheat Sheet (Expanded)', author: 'Thirupathi Thangavel' },
      { label: 'Deep Learning', author: 'Goodfellow, Bengio & Courville' },
    ],
  },
  {
    id: 'optimization-training',
    chapterId: 'deep-learning',
    order: 20,
    title: 'Backpropagation, Gradient Descent & Adam',
    shortSummary:
      'Chain-rule gradient flow, vanishing/exploding gradients, momentum, RMSprop, AdamW, and learning-rate schedules.',
    readMinutes: 7,
    difficulty: 'Intermediate',
    interviewWeight: 'Essential',
    keyTakeaway:
      'Adam combines exponential moving averages of first moments (momentum) and second moments (adaptive scale per parameter), with AdamW decoupling weight decay cleanly.',
    visualizerId: 'gradient-descent',
    sections: [
      {
        heading: 'Gradient Descent Variants & Adaptive Optimizers',
        paragraphs: [
          'Backpropagation applies the reverse-mode chain rule efficiently across computational graphs to compute exact parameter gradients in a single backward pass.',
        ],
        formula: {
          latex: 'm_t = \\beta_1 m_{t-1} + (1-\\beta_1) g_t, \\quad v_t = \\beta_2 v_{t-1} + (1-\\beta_2) g_t^2, \\quad \\theta_{t+1} = \\theta_t - \\eta \\frac{\\hat{m}_t}{\\sqrt{\\hat{v}_t} + \\epsilon}',
          caption: 'Adam update rule with bias-corrected moment estimates m̂ and v̂.',
        },
        bullets: [
          'Vanishing gradients: repeated multiplication by small derivatives (< 1) kills early-layer learning. Mitigate with ReLU/GELU, residual skip connections, normalization, and He/Xavier init.',
          'Exploding gradients: repeated multiplication > 1 sends weights to NaN. Mitigate with gradient norm clipping (clip_grad_norm_).',
          'Warmup + cosine decay schedules stabilize early adaptive variance and settle sharply into flatter minima.',
          'SGD with Momentum often generalizes slightly better on classic vision CNNs, while AdamW dominates NLP and Transformer training.',
        ],
      },
    ],
    interviewTraps: [
      'Confusing backpropagation (algorithm computing gradients) with gradient descent (algorithm updating weights using those gradients).',
      'Applying naive L2 penalty inside Adam instead of decoupled AdamW weight decay.',
    ],
    rapidFireQA: [
      {
        question: 'Why do residual skip connections (ResNet) solve degradation in very deep networks?',
        answer:
          'Adding x directly to F(x) creates an unimpeded identity highway during backpropagation so gradients flow directly across dozens or hundreds of layers without shrinking exponentially.',
      },
    ],
    sources: [
      { label: 'Data Science Interview Cheat Sheet (Expanded)', author: 'Thirupathi Thangavel' },
      { label: 'Adam: A Method for Stochastic Optimization', author: 'Kingma & Ba (2015)' },
    ],
  },
  {
    id: 'dl-regularization',
    chapterId: 'deep-learning',
    order: 21,
    title: 'Dropout, Batch Normalization & Weight Decay',
    shortSummary:
      'Stabilizing deep training dynamics while preventing co-adaptation and overfitting.',
    readMinutes: 5,
    difficulty: 'Intermediate',
    interviewWeight: 'High',
    keyTakeaway:
      'Remember the train-vs-eval switch: Dropout is disabled at inference (inverted scaling during training), and BatchNorm swaps batch statistics for running population averages.',
    sections: [
      {
        heading: 'Core Deep Regularizers',
        paragraphs: [
          'Deep networks contain millions of parameters that can easily memorize random label noise. Regularizers constrain effective capacity and smooth optimization geometry simultaneously.',
        ],
        bullets: [
          'Dropout randomly zeros hidden activations with probability p during training, discouraging fragile co-adaptation and approximating an implicit ensemble.',
          'Batch Normalization normalizes across the mini-batch per feature channel, smoothing the loss landscape and allowing higher learning rates. LayerNorm normalizes across features within a single example—ideal for variable-length sequences and Transformers.',
          'Weight Decay shrinks parameter magnitude toward zero every step.',
          'Early Stopping monitors validation loss and restores the best checkpoint before overfitting climbs.',
          'Data Augmentation (flips, crops, Mixup, CutMix, noise) expands effective training diversity at zero labeling cost.',
        ],
      },
    ],
    interviewTraps: [
      'Forgetting model.eval() during validation/inference, leaving Dropout active and BatchNorm noisy across single-row predictions.',
      'Using BatchNorm on tiny batch sizes (e.g., batch size 1–2) where batch variance estimates become wildly erratic.',
    ],
    rapidFireQA: [
      {
        question: 'Why do Transformers prefer LayerNorm over BatchNorm?',
        answer:
          'LayerNorm operates independently per token vector with no dependency on mini-batch size or sequence padding, making train and autoregressive inference behavior completely consistent.',
      },
    ],
    sources: [
      { label: 'Data Science Interview Cheat Sheet (Expanded)', author: 'Thirupathi Thangavel' },
      { label: 'Batch Normalization & Dropout Papers', author: 'Ioffe & Szegedy; Srivastava et al.' },
    ],
  },
  {
    id: 'interpretability-xai',
    chapterId: 'deep-learning',
    order: 22,
    title: 'Model Interpretability: SHAP, LIME & Feature Importance',
    shortSummary:
      'Explaining black-box predictions locally and globally using Shapley game theory and local surrogate models.',
    readMinutes: 5,
    difficulty: 'Intermediate',
    interviewWeight: 'High',
    keyTakeaway:
      'SHAP provides exact axiomatic additive feature attributions (TreeSHAP runs in polynomial time for tree ensembles), whereas LIME fits fast local linear surrogates around perturbed points.',
    sections: [
      {
        heading: 'Global vs. Local Explanations',
        paragraphs: [
          'Regulated industries (credit, healthcare, hiring) and product debugging require answering both “which features drive the model overall?” and “why was this specific applicant rejected?”',
        ],
        bullets: [
          'SHAP (SHapley Additive exPlanations) averages each feature’s marginal contribution across all feature coalitions, uniquely satisfying local accuracy, missingness, and consistency.',
          'LIME perturbs a single input locally, queries the black box, and fits a weighted sparse linear model explaining that narrow neighborhood.',
          'Partial Dependence Plots (PDP) show average marginal effect of a feature, though they assume independence; ICE plots expose heterogeneous individual curves.',
        ],
      },
    ],
    interviewTraps: [
      'Interpreting SHAP values as causal effects—SHAP explains what the *model* relies on, not real-world interventional causality.',
      'Using naive perturbation LIME with huge kernel widths that violate local linearity.',
    ],
    rapidFireQA: [
      {
        question: 'What guarantees distinguish SHAP from ad-hoc feature importance?',
        answer:
          'Shapley attributions sum exactly to f(x) − E[f(x)] (local accuracy), assign zero to absent features, and never reduce importance when a model relies more heavily on a feature (consistency).',
      },
    ],
    sources: [
      { label: 'Data Science Interview Cheat Sheet (Expanded)', author: 'Thirupathi Thangavel' },
      { label: 'A Unified Approach to Interpreting Model Predictions', author: 'Lundberg & Lee (2017)' },
    ],
  },
  {
    id: 'clt-hypothesis',
    chapterId: 'stats-prob',
    order: 23,
    title: 'Central Limit Theorem, p-values & Type I/II Errors',
    shortSummary:
      'The statistical engine behind confidence intervals, hypothesis testing, significance, and sample size planning.',
    readMinutes: 6,
    difficulty: 'Foundational',
    interviewWeight: 'Essential',
    keyTakeaway:
      'A p-value is P(data as or more extreme | H₀ is true)—never the probability that the null hypothesis itself is true.',
    sections: [
      {
        heading: 'Central Limit Theorem & Standard Error',
        paragraphs: [
          'Regardless of the underlying population distribution (provided finite variance), the sampling distribution of the sample mean converges toward a normal distribution as sample size n grows—with spread shrinking as 1/√n.',
        ],
        formula: {
          latex: '\\bar{X} \\xrightarrow{d} \\mathcal{N}\\!\\left(\\mu, \\frac{\\sigma^2}{n}\\right), \\qquad \\mathrm{SE}(\\bar{X}) = \\frac{\\sigma}{\\sqrt{n}}',
          caption: 'To cut standard error or confidence interval width in half, you must collect 4× more samples.',
        },
        bullets: [
          'Type I error (α, false positive): rejecting a true null hypothesis (false alarm).',
          'Type II error (β, false negative): failing to reject a false null hypothesis (missed real lift).',
          'Statistical power = 1 − β: probability of detecting a true effect of size MDE (commonly targeted at 80%).',
          'Multiple testing correction (Bonferroni, Benjamini-Hochberg FDR) controls inflated false-positive rates across simultaneous tests.',
        ],
      },
    ],
    interviewTraps: [
      'Saying “p = 0.03 means there is a 97% chance the feature improves conversion”—false; p conditions on H₀ being true.',
      'Confusing statistical significance (small p-value from huge n) with practical/economic significance (meaningful lift size).',
    ],
    rapidFireQA: [
      {
        question: 'How does sample size react if you cut Minimum Detectable Effect (MDE) in half?',
        answer:
          'Required sample size increases roughly by 4× because n scales inversely with MDE².',
      },
    ],
    sources: [
      { label: 'Practical Statistics for Data Scientists', author: 'Bruce, Bruce & Gedeck' },
      { label: 'Trustworthy Online Controlled Experiments', author: 'Kohavi, Tang & Xu' },
    ],
  },
  {
    id: 'bayes-ab-testing',
    chapterId: 'stats-prob',
    order: 24,
    title: 'Bayes’ Theorem & Experiment Design (A/B Testing)',
    shortSummary:
      'Conditional probability updates, base-rate fallacy, peeking traps, SRM checks, and guardrail metrics.',
    readMinutes: 6,
    difficulty: 'Intermediate',
    interviewWeight: 'Essential',
    keyTakeaway:
      'Always verify Sample Ratio Mismatch (SRM) and guardrail metrics before celebrating a winning A/B test p-value.',
    sections: [
      {
        heading: 'Bayes’ Theorem & Base-Rate Fallacy',
        paragraphs: [
          'Even a 99% sensitive and 99% specific test produces mostly false positives when disease or fraud prevalence is 0.1%. Always combine likelihoods with the base-rate prior.',
        ],
        formula: {
          latex: 'P(A \\mid B) = \\frac{P(B \\mid A)\\, P(A)}{P(B)}',
          caption: 'Posterior probability equals likelihood times prior, normalized by total evidence P(B).',
        },
        bullets: [
          'Fix sample size, primary metric (OEC), α, power, and guardrail metrics before launching.',
          'Avoid early peeking without sequential testing bounds—repeated checking inflates false positives well past 5%.',
          'Check SRM (Sample Ratio Mismatch) with a chi-square test to catch logging bugs or bot traffic skewing assignment.',
          'Watch novelty effects, weekday/weekend seasonality (run full integer weeks), and network interference (use cluster/geo randomization when users interact).',
        ],
      },
    ],
    interviewTraps: [
      'Calling an A/B test winner mid-week the first moment p dips below 0.05 (optional stopping bias).',
      'Ignoring CUPED variance reduction when historical pre-experiment covariates are available.',
    ],
    rapidFireQA: [
      {
        question: 'If users in a social feed share content between treatment and control, what breaks?',
        answer:
          'SUTVA (Stable Unit Treatment Value Assumption) is violated via network spillover. Switch randomization to clusters, ego-networks, or switchback time windows.',
      },
    ],
    sources: [
      { label: 'Trustworthy Online Controlled Experiments', author: 'Kohavi, Tang & Xu' },
      { label: 'Statistical Rethinking', author: 'Richard McElreath' },
    ],
  },
  {
    id: 'nlp-embeddings',
    chapterId: 'nlp-mlops',
    order: 25,
    title: 'TF-IDF, Word2Vec & Dense Embeddings',
    shortSummary:
      'From sparse lexical weighting to dense semantic vector spaces enabling retrieval and similarity search.',
    readMinutes: 5,
    difficulty: 'Intermediate',
    interviewWeight: 'High',
    keyTakeaway:
      'TF-IDF remains a tough, fast lexical baseline for exact keyword match; dense embeddings capture paraphrasing and semantic similarity across synonyms.',
    sections: [
      {
        heading: 'Sparse vs. Dense Representations',
        paragraphs: [
          'Early NLP turned documents into high-dimensional sparse term-frequency vectors; neural embeddings compress words and sentences into low-dimensional continuous spaces where cosine similarity reflects meaning.',
        ],
        formula: {
          latex: '\\mathrm{TF\\text{-}IDF}(t, d) = \\mathrm{tf}(t, d) \\cdot \\log\\frac{N}{\\mathrm{df}(t) + 1}',
          caption: 'Downweights ubiquitous stop words while amplifying discriminative document terms.',
        },
        bullets: [
          'Bag-of-Words ignores word order and grammar completely; adding n-grams (bigrams/trigrams) captures short phrases.',
          'Word2Vec learns static context embeddings via CBOW (predict center from context) or Skip-gram (predict context from center), trained efficiently with negative sampling.',
          'Static embeddings assign one vector per word regardless of sense (“bank” river vs. finance); contextual embeddings solve polysemy.',
        ],
      },
    ],
    interviewTraps: [
      'Comparing unnormalized embedding dot products when cosine similarity is intended to ignore vector length differences.',
      'Assuming dense vector search alone beats hybrid search (BM25 + dense embeddings) for product SKUs, error codes, and proper nouns.',
    ],
    rapidFireQA: [
      {
        question: 'When would you still pick TF-IDF + Logistic Regression over fine-tuning a Transformer?',
        answer:
          'When labeled data is small, latency budgets are sub-millisecond on CPU, exact keyword signals dominate, or you need a fast interpretable baseline first.',
      },
    ],
    sources: [
      { label: 'Speech and Language Processing', author: 'Jurafsky & Martin' },
      { label: 'Efficient Estimation of Word Representations', author: 'Mikolov et al. (2013)' },
    ],
  },
  {
    id: 'transformers-attention',
    chapterId: 'nlp-mlops',
    order: 26,
    title: 'Self-Attention & Transformer Architectures',
    shortSummary:
      'Scaled dot-product attention, why √dₖ prevents softmax saturation, parallel training, and BERT vs. GPT vs. T5.',
    readMinutes: 7,
    difficulty: 'Advanced',
    interviewWeight: 'Essential',
    keyTakeaway:
      'Transformers replace sequential RNN recurrence with parallel self-attention over every token pair—scaling cleanly on GPUs while paying O(n²) memory in context length.',
    sections: [
      {
        heading: 'Scaled Dot-Product Self-Attention',
        paragraphs: [
          'Each token projects into Query (Q), Key (K), and Value (V) vectors. Dividing dot products by √dₖ keeps variance near 1 as dimension grows so Softmax does not saturate into near-zero gradients.',
        ],
        formula: {
          latex: '\\mathrm{Attention}(Q, K, V) = \\mathrm{softmax}\\!\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right) V',
          caption: 'Multi-head attention runs parallel projections in distinct subspaces to capture syntax, coreference, and semantics simultaneously.',
        },
        bullets: [
          'Positional Encodings (sinusoidal, learned, or Rotary RoPE) inject token order since pure attention is permutation-equivariant.',
          'Encoder-only (BERT): bidirectional context, ideal for classification, NER, and dense retrieval.',
          'Decoder-only (GPT, LLaMA): causal triangular masking prevents peeking at future tokens—ideal for autoregressive generation.',
          'Encoder-Decoder (T5, BART): bidirectional source encoding plus causal target generation for translation and summarization.',
        ],
      },
    ],
    interviewTraps: [
      'Forgetting why scaling by √dₖ is necessary (dot-product variance grows linearly with dₖ, pushing softmax into flat saturation tails).',
      'Forgetting quadratic O(n²) attention compute/memory scaling with sequence length n (mitigated by FlashAttention, sliding windows, or sparse attention).',
    ],
    rapidFireQA: [
      {
        question: 'Why does decoder self-attention use a causal mask?',
        answer:
          'During parallel teacher-forced training, masking future tokens ensures position t can only attend to positions ≤ t, matching test-time autoregressive generation.',
      },
    ],
    sources: [
      { label: 'Attention Is All You Need', author: 'Vaswani et al. (2017)' },
      { label: 'The Illustrated Transformer', author: 'Jay Alammar' },
    ],
  },
  {
    id: 'mlops-drift',
    chapterId: 'nlp-mlops',
    order: 27,
    title: 'Data Drift, Concept Drift & Production Monitoring',
    shortSummary:
      'Detecting silent post-deployment degradation via PSI, KS tests, shadow rollouts, and retraining triggers.',
    readMinutes: 5,
    difficulty: 'Intermediate',
    interviewWeight: 'High',
    keyTakeaway:
      'Models fail silently: monitor input distributions P(X) for data drift immediately, prediction distributions P(ŷ) next, and delayed ground truth P(Y|X) for concept drift.',
    sections: [
      {
        heading: 'Taxonomy of Distribution Shift',
        paragraphs: [
          'Even bug-free pipelines decay once real-world users, seasonality, competitors, or upstream schemas move away from the training snapshot.',
        ],
        bullets: [
          'Covariate / Data Drift: P(X) shifts while the conditional rule P(Y|X) stays intact (e.g., new mobile traffic demographic).',
          'Concept Drift: P(Y|X) itself changes (e.g., economic downturn alters default risk for identical credit scores).',
          'Label / Prior Shift: P(Y) base rate changes over time.',
          'Population Stability Index (PSI) quantifies bin-level distribution shift: < 0.1 stable, 0.1–0.25 moderate drift, > 0.25 major shift warranting investigation.',
          'Deployment safety: shadow mode (log predictions silently), canary rollouts (1% → 10% → 100%), feature stores ensuring train–serve parity.',
        ],
        formula: {
          latex: '\\mathrm{PSI} = \\sum_{i=1}^{B} (A_i - E_i) \\ln\\!\\left(\\frac{A_i}{E_i}\\right)',
          caption: 'Population Stability Index comparing actual bin proportions Aᵢ to baseline expected proportions Eᵢ.',
        },
      },
    ],
    interviewTraps: [
      'Waiting weeks for delayed ground-truth labels without monitoring proxy input/prediction distribution drift daily.',
      'Assuming retraining automatically fixes drift when upstream schema corruption (e.g., currency unit switch) is the real culprit.',
    ],
    rapidFireQA: [
      {
        question: 'What is training–serving skew and how do you eliminate it?',
        answer:
          'Discrepancies between offline batch feature generation and live online inference pipelines (different rounding, timezones, imputation, or SQL logic). Eliminate it with shared transformation code or a unified feature store.',
      },
    ],
    sources: [
      { label: 'Designing Machine Learning Systems', author: 'Chip Huyen' },
      { label: 'Hidden Technical Debt in ML Systems', author: 'Sculley et al. (2015)' },
    ],
  },
];
