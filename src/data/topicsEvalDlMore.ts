import type { Topic } from '../types/study';

export const TOPICS_EVAL_DL_MORE: Topic[] = [
  {
    id: 'validation-strategies',
    chapterId: 'evaluation',
    order: 15,
    title: 'Data Splits & Cross-Validation Strategies',
    shortSummary:
      'Preventing data leakage through stratified, grouped, time-series, and nested cross-validation.',
    plainEnglishIntro:
      'To know whether a model truly learned instead of memorizing, you must test it on data it has never seen. Splitting data cleanly sounds simple, yet careless random shuffling quietly ruins projects when rows repeat the same customer or follow a calendar timeline. Good cross-validation mimics exactly how your model will face the real world tomorrow.',
    realWorldAnalogy: {
      title: 'Fair final exams',
      body: 'If your practice quiz accidentally includes exact copies of tomorrow’s final exam questions (data leakage), your 99% practice score means nothing. Cross-validation rotates which chapters are hidden as the mock exam—keeping related questions together and never peeking ahead in time.',
    },
    workedExample: {
      scenario: 'Evaluating a hospital readmission model with 50,000 visits across 12,000 returning patients.',
      walkthrough: [
        'Random K-fold puts John’s Monday visit in train and his Thursday visit in validation—the model recognizes John personally instead of medical risk.',
        'Switch to GroupKFold keyed on patient_id so every visit by John stays strictly on one side of the split.',
        'Also add stratification on readmission outcome so every fold carries the same disease rate.',
      ],
    },
    readMinutes: 6,
    difficulty: 'Foundational',
    interviewWeight: 'Essential',
    keyTakeaway:
      'Your cross-validation split must mirror how the model will be deployed in production: split by time for forecasts, by entity/group for repeat users, and preserve ratios with stratification.',
    sections: [
      {
        heading: 'Matching Split Scheme to Data Structure',
        paragraphs: [
          'Train fits parameters, validation selects features and hyperparameters, and a locked final test set gives one honest generalization check at the end.',
        ],
        bullets: [
          'Stratified K-Fold preserves exact class balance inside every fold—mandatory for imbalanced targets.',
          'Group K-Fold keeps all records belonging to the same user, patient, or store inside one fold so entity identity cannot leak.',
          'TimeSeriesSplit trains strictly on past dates and validates on future dates—essential for demand, churn, and finance.',
          'Nested CV separates inner tuning from outer score reporting on small datasets.',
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
      {
        label: 'scikit-learn Cross-Validation Guide',
        url: 'https://scikit-learn.org/stable/modules/cross_validation.html',
        note: 'Clear visual diagrams comparing KFold, StratifiedKFold, GroupKFold, and TimeSeriesSplit.',
      },
    ],
  },
  {
    id: 'classification-metrics',
    chapterId: 'evaluation',
    order: 16,
    title: 'Confusion Matrix, Precision, Recall, F1, ROC & PR-AUC',
    shortSummary:
      'Selecting threshold-dependent vs. ranking metrics matched to false-positive and false-negative business costs.',
    plainEnglishIntro:
      'When a classifier outputs "78% chance of fraud," someone still has to choose the cutoff—do we block cards above 50%, 70%, or 90%? Raising that cutoff cuts down annoying false alarms (boosting Precision) while letting more real fraud slip through (lowering Recall). Picking the right metric starts by asking a business question: "Which mistake hurts more—a false alarm or a missed catch?"',
    realWorldAnalogy: {
      title: 'Smoke detector vs. spam filter',
      body: 'A smoke detector prioritizes Recall (never miss a real fire, even if burnt toast triggers an alarm once a month). A spam filter prioritizes Precision (never accidentally hide your boss’s important email, even if one ad sneaks into the inbox).',
    },
    workedExample: {
      scenario: 'Screening 10,000 transactions where only 20 are truly fraudulent.',
      walkthrough: [
        'Model flags 50 transactions: 18 are real fraud (TP=18), 32 are innocent shoppers (FP=32), and 2 frauds slipped past (FN=2).',
        'Precision = 18 / 50 = 36% of alerts are real fraud. Recall = 18 / 20 = 90% of all frauds caught.',
        'Accuracy looks amazing (99.66%), and ROC-AUC looks inflated because TN = 9,948 dwarfs FP = 32—PR-AUC surfaces the alert fatigue immediately.',
      ],
    },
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
          'Every binary classifier summarizes errors in four counts: TP (caught positive), FP (false alarm), FN (missed positive), and TN (correctly ignored negative).',
        ],
        formula: {
          latex: '\\text{Precision} = \\frac{TP}{TP + FP}, \\qquad \\text{Recall} = \\frac{TP}{TP + FN}, \\qquad F_1 = \\frac{2PR}{P + R}',
          caption: 'F1 is the harmonic mean of precision and recall, dropping sharply if either value is poor.',
        },
        bullets: [
          'Fβ generalizes F1: β > 1 prioritizes Recall; β < 1 prioritizes Precision.',
          'Log-loss and Brier score measure probability calibration—vital when multiplying predicted odds by dollar values.',
        ],
      },
      {
        heading: 'ROC-AUC vs. PR-AUC',
        paragraphs: [
          'ROC plots Recall against FPR = FP / (FP + TN). When negatives outnumber positives 1,000-to-1, even hundreds of painful false alarms barely nudge FPR—whereas Precision-Recall curves show the true precision cost immediately.',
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
      {
        label: 'Google ML Crash Course: Classification Metrics',
        url: 'https://developers.google.com/machine-learning/crash-course',
        note: 'Interactive ROC threshold slider and plain-English precision/recall guide.',
      },
      {
        label: 'scikit-learn Model Evaluation Guide',
        url: 'https://scikit-learn.org/stable/modules/model_evaluation.html',
        note: 'Reference table for every classification, regression, and ranking scorer.',
      },
    ],
  },
  {
    id: 'regression-metrics-loss',
    chapterId: 'evaluation',
    order: 17,
    title: 'MAE, MSE, RMSE, R² & Loss Functions',
    shortSummary:
      'Matching evaluation metrics and differentiable training losses to error geometry and outlier tolerance.',
    plainEnglishIntro:
      'When predicting a continuous number—like delivery time or home price—there isn’t just one way to measure "how wrong" a prediction is. Mean Absolute Error (MAE) treats every missed minute equally. Root Mean Squared Error (RMSE) squares errors first, punishing big embarrassing misses far harder than small ones. Choosing between them quietly changes whether your model aims for the average outcome or the typical (median) outcome.',
    realWorldAnalogy: {
      title: 'Two kinds of lateness penalty',
      body: 'Being 10 minutes late once vs. 2 minutes late five times adds up to the same total under MAE. Under RMSE, the single 10-minute miss gets punished five times harder—just like a restaurant caring much more about avoiding one angry 2-hour delay.',
    },
    workedExample: {
      scenario: 'Predicting taxi ETA on 5 trips with errors [+1, +1, +1, +1, +11] minutes.',
      walkthrough: [
        'MAE averages absolute errors: (1+1+1+1+11) / 5 = 3.0 minutes.',
        'RMSE squares errors first: √((1+1+1+1+121) / 5) = √25 = 5.0 minutes—notice how one bad miss pushes RMSE nearly double MAE.',
        'Huber loss behaves gently like squared error for small errors and linearly like MAE for huge outliers.',
      ],
    },
    readMinutes: 6,
    difficulty: 'Foundational',
    interviewWeight: 'Essential',
    keyTakeaway:
      'Minimizing MSE recovers the conditional mean E[y|x], minimizing MAE recovers the conditional median, and Huber loss smoothly combines the best of both.',
    sections: [
      {
        heading: 'Regression Metrics & Training Losses',
        paragraphs: [
          'Always separate your internal differentiable loss (what gradient descent optimizes) from the business metric stakeholders understand.',
        ],
        formula: {
          latex: '\\mathrm{RMSE} = \\sqrt{\\frac{1}{n}\\sum_{i=1}^n (y_i - \\hat{y}_i)^2}, \\qquad R^2 = 1 - \\frac{\\sum (y_i - \\hat{y}_i)^2}{\\sum (y_i - \\bar{y})^2}',
          caption: 'RMSE stays in original target units; Adjusted R² penalizes adding unhelpful extra predictors.',
        },
        bullets: [
          'MAE resists target outliers cleanly and targets the median, though its gradient jumps at zero.',
          'MAPE explodes whenever true target values sit near zero.',
          'Binary/Categorical Cross-Entropy drives calibrated probabilities for classification; Hinge loss enforces max margins in SVMs.',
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
      {
        label: 'scikit-learn Regression Metrics Reference',
        url: 'https://scikit-learn.org/stable/modules/model_evaluation.html#regression-metrics',
        note: 'Exact definitions, edge cases, and Python snippets for MAE, MSE, RMSE, R², and Huber.',
      },
    ],
  },
  {
    id: 'hyperparameter-tuning',
    chapterId: 'evaluation',
    order: 18,
    title: 'Grid Search, Random Search & Bayesian Optimization',
    shortSummary:
      'Budget-aware search strategies to tune model capacity efficiently without overfitting validation folds.',
    plainEnglishIntro:
      'Every model has knobs you turn *before* training begins—like how deep trees can grow or how fast a neural network steps. Testing every knob combination on a strict grid wastes huge amounts of compute checking minor knobs over and over. Random Search samples smarter across important knobs, and Bayesian Optimization learns from earlier trials to guess which settings are worth trying next.',
    realWorldAnalogy: {
      title: 'Searching for the best coffee recipe',
      body: 'Grid search blindly tries every rigid water temperature × grind size combination even when grind size barely changes flavor. Random search tests diverse brews quickly. Bayesian optimization acts like an experienced barista: "Last two darker roasts tasted better, let’s explore nearby temperatures next."',
    },
    workedExample: {
      scenario: 'Tuning XGBoost with a 25-trial compute budget across learning_rate and colsample_bytree.',
      walkthrough: [
        'A 5×5 grid only ever tries 5 distinct learning rates (wasting 20 tries repeating them).',
        '25 random log-uniform draws test 25 unique learning rates spanning 1e-3 to 0.3—usually finding a sharper model in the same time.',
        'Bayesian search (Optuna) then zooms around the best learning rates automatically while skipping dud regions.',
      ],
    },
    readMinutes: 5,
    difficulty: 'Intermediate',
    interviewWeight: 'High',
    keyTakeaway:
      'Random search strictly beats grid search on fixed budgets when only a few hyperparameters drive performance; Bayesian optimization (Optuna/TPE) excels when each trial is expensive.',
    sections: [
      {
        heading: 'Comparing Search Paradigms',
        paragraphs: [
          'Always establish a solid default baseline first—tuning a weak feature set rarely beats engineering better features.',
        ],
        bullets: [
          'Grid Search tests every Cartesian combination—exponentially slow once you pass 3–4 hyperparameters.',
          'Random Search draws unique values per dimension, ideally on log-uniform scales for learning rates and penalties.',
          'Bayesian Optimization fits a lightweight surrogate model over past scores and picks the most promising next trial.',
          'Successive Halving / Hyperband stops weak trials after just a few epochs to focus GPU budget on top contenders.',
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
      {
        label: 'scikit-learn Tuning Hyper-Parameters Guide',
        url: 'https://scikit-learn.org/stable/modules/grid_search.html',
        note: 'Clear side-by-side examples of GridSearchCV, RandomizedSearchCV, and HalvingSearchCV.',
      },
    ],
  },
  {
    id: 'neural-foundations',
    chapterId: 'deep-learning',
    order: 19,
    title: 'Perceptrons, MLPs & Activation Functions',
    shortSummary:
      'Why non-linearity enables universal approximation, and comparing Sigmoid, Tanh, ReLU, GELU, and Softmax.',
    plainEnglishIntro:
      'A neural network is built from simple building blocks called neurons: each takes inputs, multiplies them by weights, adds a bias, and passes the total through a simple curve called an activation function. Without that bendy activation step, stacking a hundred layers mathematically collapses into one boring straight line! Activation functions let deep networks compose simple shapes (edges) into complex concepts (faces, sentences, melodies).',
    realWorldAnalogy: {
      title: 'Dimmer switches and assembly lines',
      body: 'Think of a hidden neuron like a team lead who decides how loudly to pass along a clue. ReLU acts like a simple gate: stay quiet for negative clutter, pass positive signals straight through at full strength. Sigmoid squashes loudness tightly between 0 and 1—great for final probabilities, poor inside deep chains because whispers fade away.',
    },
    workedExample: {
      scenario: 'Picking activations for a 6-layer photo classifier identifying cats, dogs, and birds.',
      walkthrough: [
        'Use ReLU (or GELU) inside hidden layers so gradients flow cleanly without shrinking to zero at large positive signals.',
        'Use Softmax on the final 3-neuron output layer so raw logits convert into probabilities summing neatly to 100%.',
        'Initialize weights using He initialization matched to ReLU so early activations neither explode nor collapse.',
      ],
    },
    readMinutes: 6,
    difficulty: 'Intermediate',
    interviewWeight: 'Essential',
    keyTakeaway:
      'Without nonlinear activations, stacking any number of linear layers collapses mathematically into a single matrix multiply.',
    visualizerId: 'activation-functions',
    sections: [
      {
        heading: 'Core Activation Choices',
        paragraphs: [
          'Use the interactive plot below to inspect both each function and its slope (derivative)—flat slopes mean learning slows to a crawl during backpropagation.',
        ],
        formula: {
          latex: '\\mathrm{ReLU}(z) = \\max(0, z), \\qquad \\sigma(z) = \\frac{1}{1 + e^{-z}}, \\qquad \\mathrm{Softmax}(z)_k = \\frac{e^{z_k}}{\\sum_j e^{z_j}}',
          caption: 'Hidden-layer ReLU alongside binary Sigmoid and multi-class Softmax output activations.',
        },
        bullets: [
          'Sigmoid (0, 1): saturates flat at both ends (max slope 0.25), causing vanishing gradients in deep networks; use mainly for binary output layers.',
          'Tanh (-1, 1): centered at zero so cleaner than sigmoid, though still flattens out at extreme inputs.',
          'ReLU: simple, fast, non-saturating positive slope; watch for "dying ReLU" units stuck outputting 0 forever.',
          'Leaky ReLU / GELU: keep gentle curvature or negative flow—GELU is standard inside modern Transformers.',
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
      {
        label: 'Google ML Crash Course: Neural Networks',
        url: 'https://developers.google.com/machine-learning/crash-course',
        note: 'Clear visual introduction to nodes, weights, and nonlinear activations.',
      },
      {
        label: 'PyTorch Official Tutorials',
        url: 'https://pytorch.org/tutorials/',
        note: 'Hands-on walkthroughs building and training MLPs from scratch.',
      },
    ],
  },
  {
    id: 'optimization-training',
    chapterId: 'deep-learning',
    order: 20,
    title: 'Backpropagation, Gradient Descent & Adam',
    shortSummary:
      'Chain-rule gradient flow, vanishing/exploding gradients, momentum, RMSprop, AdamW, and learning-rate schedules.',
    plainEnglishIntro:
      'Training a neural network happens in two repeating steps. Backpropagation walks backward from the final mistake to figure out exactly how much blame each weight deserves (its gradient). Gradient descent then nudges every weight slightly in the direction that shrinks the mistake. Choosing step size (learning rate) matters enormously: too tiny and training takes forever; too big and it bounces straight out of the valley!',
    realWorldAnalogy: {
      title: 'Walking downhill blindfolded in fog',
      body: 'Gradient descent feels which way the ground slopes underfoot and takes a step downhill. Momentum adds a heavy rolling ball so you don’t get jittery in bumpy ditches. Adam adapts your stride length separately for steep cliffs vs. gentle flat paths.',
    },
    workedExample: {
      scenario: 'Your Transformer loss suddenly shoots to NaN after 40 training steps.',
      walkthrough: [
        'Likely an oversized learning rate or exploding gradient spike on an unusual batch.',
        'Lower peak learning rate, add a brief linear warmup phase (e.g., first 5% of steps), and enable gradient norm clipping.',
        'Use AdamW rather than vanilla Adam so weight decay acts cleanly on parameter size without being skewed by adaptive scaling.',
      ],
    },
    readMinutes: 7,
    difficulty: 'Intermediate',
    interviewWeight: 'Essential',
    keyTakeaway:
      'Adam combines exponential moving averages of first moments (momentum) and second moments (adaptive scale per parameter), with AdamW decoupling weight decay cleanly.',
    visualizerId: 'gradient-descent',
    sections: [
      {
        heading: 'Gradient Descent & AdamW',
        paragraphs: [
          'Reverse-mode autodiff (backpropagation) computes exact gradients for millions of weights in just one backward sweep.',
        ],
        formula: {
          latex: 'm_t = \\beta_1 m_{t-1} + (1-\\beta_1) g_t, \\quad v_t = \\beta_2 v_{t-1} + (1-\\beta_2) g_t^2, \\quad \\theta_{t+1} = \\theta_t - \\eta \\frac{\\hat{m}_t}{\\sqrt{\\hat{v}_t} + \\epsilon}',
          caption: 'Adam update rule blending smoothed direction (m̂) and adaptive per-weight step size (v̂).',
        },
        bullets: [
          'Vanishing gradients starve early layers of updates—fix with ReLU/GELU, residual skip connections, normalization, and He/Xavier init.',
          'Exploding gradients blow weights up to NaN—fix with gradient norm clipping and smaller learning rates.',
          'Warmup + cosine decay is the workhorse schedule across modern deep learning.',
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
      {
        label: 'Stanford CS229 Course Notes',
        url: 'https://cs229.stanford.edu/',
        note: 'Clean mathematical derivation of backpropagation and gradient optimization.',
      },
    ],
  },
  {
    id: 'dl-regularization',
    chapterId: 'deep-learning',
    order: 21,
    title: 'Dropout, Batch Normalization & Weight Decay',
    shortSummary:
      'Stabilizing deep training dynamics while preventing co-adaptation and overfitting.',
    plainEnglishIntro:
      'Modern neural networks have millions of parameters—more than enough to memorize random pixels or typos instead of generalizing. Regularizers act as healthy training friction. Dropout randomly switches off neurons during practice so no single neuron becomes a crutch. BatchNorm and LayerNorm keep numbers centered and well-scaled between layers so training stays calm and fast.',
    realWorldAnalogy: {
      title: 'Practicing basketball without your star player',
      body: 'Dropout is like making a basketball team scrimmage while randomly benching 20% of players each round. Everyone learns to defend and pass independently—so when the whole roster plays together on game night (inference), the team is dramatically stronger.',
    },
    workedExample: {
      scenario: 'A PyTorch model gets 92% validation accuracy during training but only 79% when deployed.',
      walkthrough: [
        'Inspect the inference script—forgot to call model.eval()!',
        'Without model.eval(), Dropout keeps randomly zeroing predictions and BatchNorm uses erratic single-row stats instead of saved population averages.',
      ],
    },
    readMinutes: 5,
    difficulty: 'Intermediate',
    interviewWeight: 'High',
    keyTakeaway:
      'Remember the train-vs-eval switch: Dropout is disabled at inference (inverted scaling during training), and BatchNorm swaps batch statistics for running population averages.',
    sections: [
      {
        heading: 'Core Deep Regularizers',
        paragraphs: [
          'Combine complementary regularizers cleanly rather than cranking one knob to extreme levels.',
        ],
        bullets: [
          'Dropout prevents fragile neuron co-adaptation and mimics averaging many smaller networks.',
          'BatchNorm normalizes across the mini-batch per channel (great for vision CNNs with healthy batch sizes).',
          'LayerNorm normalizes across features within each single example—preferred in Transformers and variable-length text.',
          'Early Stopping saves the best validation checkpoint before training starts chasing noise.',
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
      {
        label: 'PyTorch nn.Module Train vs. Eval Docs',
        url: 'https://pytorch.org/tutorials/',
        note: 'Practical guide to Dropout, BatchNorm, LayerNorm, and checkpointing.',
      },
    ],
  },
  {
    id: 'interpretability-xai',
    chapterId: 'deep-learning',
    order: 22,
    title: 'Model Interpretability: SHAP, LIME & Feature Importance',
    shortSummary:
      'Explaining black-box predictions locally and globally using Shapley game theory and local surrogate models.',
    plainEnglishIntro:
      'Complex models like XGBoost or deep networks often beat simple linear equations—yet stakeholders, doctors, and regulators rightly ask: "Why did you reject this applicant?" Interpretability tools translate black-box scores into clear human reasons, showing which features pushed a specific prediction higher or lower compared to the typical baseline.',
    realWorldAnalogy: {
      title: 'Splitting a group dinner bill fairly',
      body: 'SHAP borrows Shapley values from game theory: imagine asking how much extra the restaurant bill grew with each person joining the table across every possible order of arrival. Averaging fairly tells you exactly how much credit (or blame) each feature deserves for the final score.',
    },
    workedExample: {
      scenario: 'Explaining why a mortgage model gave Applicant A a 32% default risk vs. a 12% portfolio average.',
      walkthrough: [
        'Run TreeSHAP on Applicant A’s row: total risk gap is +20 percentage points above baseline.',
        'SHAP decomposes that gap cleanly: High debt-to-income (+14%), Recent late payment (+9%), 10-year employment history (−3%).',
        'Sum equals exactly +20%—crystal clear for both compliance review and customer feedback.',
      ],
    },
    readMinutes: 6,
    difficulty: 'Intermediate',
    interviewWeight: 'High',
    keyTakeaway:
      'SHAP provides exact axiomatic additive feature attributions (TreeSHAP runs in polynomial time for tree ensembles), whereas LIME fits fast local linear surrogates around perturbed points.',
    sections: [
      {
        heading: 'Global vs. Local Explanations',
        paragraphs: [
          'Always remind interviewers that explainability describes what *the model relies on*, not proven real-world cause and effect.',
        ],
        bullets: [
          'SHAP uniquely satisfies local accuracy (attributions sum to f(x) − E[f(x)]), missingness, and consistency.',
          'LIME wiggles inputs slightly around one data point and fits a tiny understandable linear model right in that neighborhood.',
          'Partial Dependence Plots (PDP) show average feature trend; ICE plots reveal whether subgroups behave differently.',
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
      {
        label: 'Interpretable Machine Learning (Free Online Book)',
        author: 'Christoph Molnar',
        url: 'https://christophm.github.io/interpretable-ml-book/',
        note: 'The clearest, best-illustrated free guide to SHAP, LIME, PDP, and permutation importance.',
      },
    ],
  },
  {
    id: 'clt-hypothesis',
    chapterId: 'stats-prob',
    order: 23,
    title: 'Central Limit Theorem, p-values & Type I/II Errors',
    shortSummary:
      'The statistical engine behind confidence intervals, hypothesis testing, significance, and sample size planning.',
    plainEnglishIntro:
      'Suppose you want to know whether a new checkout button really boosts sales or just got lucky this week. Hypothesis testing treats the old button as innocent until proven guilty (H₀). The p-value measures how surprising your observed jump would be if the new button actually did *nothing*—it is NOT the percentage chance that the new button wins!',
    realWorldAnalogy: {
      title: 'Courtroom trial verdict',
      body: 'Type I error (α, false positive) is convicting an innocent person (shipping a useless feature thinking it helped). Type II error (β, false negative) is acquitting a guilty person (missing a genuinely better feature because your test had too few users).',
    },
    workedExample: {
      scenario: 'Planning an A/B test where you want to halve the margin of error on average order value.',
      walkthrough: [
        'By the Central Limit Theorem, sample mean spread shrinks with 1 / √n.',
        'Cutting standard error in half requires multiplying sample size by 2² = 4× more users.',
        'Check both statistical significance (p < 0.05) AND practical significance (is a $0.12 lift worth the engineering cost?).',
      ],
    },
    readMinutes: 6,
    difficulty: 'Foundational',
    interviewWeight: 'Essential',
    keyTakeaway:
      'A p-value is P(data as or more extreme | H₀ is true)—never the probability that the null hypothesis itself is true.',
    sections: [
      {
        heading: 'Central Limit Theorem & Errors',
        paragraphs: [
          'Even when individual user spending is wildly skewed, averages of large enough samples follow a predictable bell curve—unlocking confidence intervals and z/t tests.',
        ],
        formula: {
          latex: '\\bar{X} \\xrightarrow{d} \\mathcal{N}\\!\\left(\\mu, \\frac{\\sigma^2}{n}\\right), \\qquad \\mathrm{SE}(\\bar{X}) = \\frac{\\sigma}{\\sqrt{n}}',
          caption: 'Doubling precision (halving standard error) requires collecting 4× more observations.',
        },
        bullets: [
          'Type I error (α): rejecting a true null hypothesis (false alarm, commonly capped at 5%).',
          'Type II error (β): missing a real effect; Statistical Power = 1 − β (commonly targeted at 80%).',
          'Running 20 tests at α = 0.05 produces ~1 fake winner by luck—correct with Bonferroni or Benjamini-Hochberg FDR.',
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
      {
        label: 'Seeing Theory — Interactive CLT & Inference',
        author: 'Brown University',
        url: 'https://seeing-theory.brown.edu/',
        note: 'Hands-on visual animations that make CLT, p-values, and confidence intervals click instantly.',
      },
      {
        label: 'StatQuest: p-values & Hypothesis Testing',
        url: 'https://statquest.org/video-index/',
        note: 'Short, friendly explanations of Type I/II errors, power, and FDR.',
      },
    ],
  },
  {
    id: 'bayes-ab-testing',
    chapterId: 'stats-prob',
    order: 24,
    title: 'Bayes’ Theorem & Experiment Design (A/B Testing)',
    shortSummary:
      'Conditional probability updates, base-rate fallacy, peeking traps, SRM checks, and guardrail metrics.',
    plainEnglishIntro:
      'Bayes’ theorem is a disciplined recipe for updating your beliefs when new evidence arrives—starting from how common something already is (the base rate / prior). In online A/B testing, the biggest mistakes rarely come from the formula itself; they come from peeking at results early, forgetting weekend behavior, or missing a logging bug that quietly skews traffic splits.',
    realWorldAnalogy: {
      title: 'The fire-alarm paradox (base rate)',
      body: 'If a rare disease affects 1 in 1,000 people and a test is 99% accurate, testing positive still usually means you *don’t* have it—because the tiny 1% false-alarm slice of 999 healthy people (10 false alarms) outnumbers the 1 real patient!',
    },
    workedExample: {
      scenario: 'A 50/50 checkout experiment reports +3.1% revenue lift (p = 0.01) after 3 days.',
      walkthrough: [
        'First check Sample Ratio Mismatch (SRM): Control has 51,200 users vs. Treatment 48,800—a huge red flag for a bug or crash!',
        'Check guardrail metrics (page load latency, refund rate) to make sure lift didn’t break another flow.',
        'Resist calling a winner mid-week—run full calendar weeks to balance weekday vs. weekend shoppers and novelty effects.',
      ],
    },
    readMinutes: 6,
    difficulty: 'Intermediate',
    interviewWeight: 'Essential',
    keyTakeaway:
      'Always verify Sample Ratio Mismatch (SRM) and guardrail metrics before celebrating a winning A/B test p-value.',
    sections: [
      {
        heading: 'Bayes & Trustworthy Experiments',
        paragraphs: [
          'Combine prior prevalence with test likelihoods, and lock experiment design choices *before* launching traffic.',
        ],
        formula: {
          latex: 'P(A \\mid B) = \\frac{P(B \\mid A)\\, P(A)}{P(B)}',
          caption: 'Posterior probability updates the prior P(A) with the likelihood of observing evidence B.',
        },
        bullets: [
          'Pick one primary Overall Evaluation Criterion (OEC) plus safety guardrails before launch.',
          'Avoid repeated peeking unless using valid sequential testing bounds.',
          'Run a chi-square SRM test immediately on traffic counts to catch redirect or telemetry drops.',
          'Watch network spillover in social feeds or marketplaces—use cluster or switchback randomization.',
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
      {
        label: 'Seeing Theory — Conditional Probability & Bayes',
        url: 'https://seeing-theory.brown.edu/',
        note: 'Interactive Bayes visual explorer for base-rate intuition.',
      },
      {
        label: 'Trustworthy Online Controlled Experiments',
        author: 'Kohavi, Tang & Xu',
        note: 'Industry standard handbook on SRM, peeking, guardrails, and CUPED.',
      },
    ],
  },
  {
    id: 'nlp-embeddings',
    chapterId: 'nlp-mlops',
    order: 25,
    title: 'TF-IDF, Word2Vec & Dense Embeddings',
    shortSummary:
      'From sparse lexical weighting to dense semantic vector spaces enabling retrieval and similarity search.',
    plainEnglishIntro:
      'Computers can’t read sentences—they turn text into lists of numbers called vectors. TF-IDF scores words by importance: common filler words like "the" get downweighted while distinctive terms like "refund" shine. Dense embeddings (Word2Vec and modern sentence encoders) go further, placing words with similar *meanings* close together in space so "cancel" and "unsubscribe" point in nearly the same direction even though they share zero letters.',
    realWorldAnalogy: {
      title: 'Card catalog vs. library map by theme',
      body: 'TF-IDF is an exact keyword index—fast and unbeatable for product serial numbers or error codes. Dense embeddings organize books onto a map by meaning, so searching "affordable flight" still lands right next to "cheap airfare."',
    },
    workedExample: {
      scenario: 'Searching a support knowledge base for "reset forgotten password."',
      walkthrough: [
        'TF-IDF / BM25 matches articles containing those exact words reliably in milliseconds.',
        'Dense embeddings also match an article titled "Locked out of your account?" with zero overlapping words.',
        'Production search engines typically combine both (hybrid retrieval) for the best accuracy.',
      ],
    },
    readMinutes: 5,
    difficulty: 'Intermediate',
    interviewWeight: 'High',
    keyTakeaway:
      'TF-IDF remains a tough, fast lexical baseline for exact keyword match; dense embeddings capture paraphrasing and semantic similarity across synonyms.',
    sections: [
      {
        heading: 'Sparse vs. Dense Representations',
        paragraphs: [
          'Understanding why static embeddings struggle with multiple word meanings ("river bank" vs. "bank loan") sets up Transformers cleanly.',
        ],
        formula: {
          latex: '\\mathrm{TF\\text{-}IDF}(t, d) = \\mathrm{tf}(t, d) \\cdot \\log\\frac{N}{\\mathrm{df}(t) + 1}',
          caption: 'Multiplies local term frequency by rareness across the whole document collection.',
        },
        bullets: [
          'Bag-of-Words ignores order ("dog bites man" equals "man bites dog"); bigrams/trigrams preserve short phrases.',
          'Word2Vec trains static vectors via CBOW or Skip-gram with negative sampling.',
          'Always use cosine similarity when comparing embedding directions without vector-length bias.',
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
      {
        label: 'scikit-learn Text Feature Extraction Guide',
        url: 'https://scikit-learn.org/stable/modules/feature_extraction.html#text-feature-extraction',
        note: 'Clear, runnable guide to Bag-of-Words, n-grams, and TfidfVectorizer.',
      },
      {
        label: 'Stanford CS229 Notes',
        url: 'https://cs229.stanford.edu/',
        note: 'Foundational perspective on text modeling and vector representations.',
      },
    ],
  },
  {
    id: 'transformers-attention',
    chapterId: 'nlp-mlops',
    order: 26,
    title: 'Self-Attention & Transformer Architectures',
    shortSummary:
      'Scaled dot-product attention, why √dₖ prevents softmax saturation, parallel training, and BERT vs. GPT vs. T5.',
    plainEnglishIntro:
      'Older language models (RNNs) read sentences one word at a time like reading through a tiny pinhole—forgetting earlier clues by the end of a long paragraph. Transformers look at the *entire* sentence at once! Self-attention lets every word ask "which other words in this sentence help explain me right now?" That parallelism is what unlocked modern LLMs like GPT, BERT, and Gemini.',
    realWorldAnalogy: {
      title: 'Reading a pronoun in context',
      body: 'In "The trophy didn’t fit in the suitcase because *it* was too big," your eyes jump instantly back to "trophy" (not "suitcase") to decode "it." Self-attention does that exact cross-referencing mathematically for every word in parallel.',
    },
    workedExample: {
      scenario: 'Understanding Query (Q), Key (K), and Value (V) like looking up a note.',
      walkthrough: [
        'Every word creates a Query ("what clue am I looking for?"), a Key ("what clue do I offer?"), and a Value ("my actual content").',
        'Dot product QKᵀ scores compatibility between words; dividing by √d_k keeps scores gentle before Softmax turns them into percentages summing to 100%.',
        'Multiply those attention weights by V to blend relevant context directly into each word’s updated representation.',
      ],
    },
    readMinutes: 7,
    difficulty: 'Advanced',
    interviewWeight: 'Essential',
    keyTakeaway:
      'Transformers replace sequential RNN recurrence with parallel self-attention over every token pair—scaling cleanly on GPUs while paying O(n²) memory in context length.',
    sections: [
      {
        heading: 'Scaled Dot-Product Self-Attention & Families',
        paragraphs: [
          'Because attention compares every token simultaneously with no built-in sense of left vs. right, Transformers add positional encodings (sinusoidal or RoPE) to preserve word order.',
        ],
        formula: {
          latex: '\\mathrm{Attention}(Q, K, V) = \\mathrm{softmax}\\!\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right) V',
          caption: 'Multi-head attention runs several Q/K/V projections in parallel to capture grammar, names, and tone simultaneously.',
        },
        bullets: [
          'Encoder-only (BERT): reads left and right together—best for classification, tagging, and embeddings.',
          'Decoder-only (GPT, LLaMA): uses a triangular causal mask hiding future words—best for text generation.',
          'Encoder-Decoder (T5, BART): reads source bidirectionally, writes target word-by-word—best for translation and summarization.',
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
      {
        label: 'The Illustrated Transformer (Must-Read)',
        author: 'Jay Alammar',
        url: 'https://jalammar.github.io/illustrated-transformer/',
        note: 'Arguably the single clearest visual explanation of Q, K, V, and Transformers on the web.',
      },
      {
        label: 'Attention Is All You Need',
        author: 'Vaswani et al. (2017)',
        url: 'https://arxiv.org/abs/1706.03762',
        note: 'Original paper introducing the Transformer architecture.',
      },
    ],
  },
  {
    id: 'mlops-drift',
    chapterId: 'nlp-mlops',
    order: 27,
    title: 'Data Drift, Concept Drift & Production Monitoring',
    shortSummary:
      'Detecting silent post-deployment degradation via PSI, KS tests, shadow rollouts, and retraining triggers.',
    plainEnglishIntro:
      'Unlike normal software that crashes with a loud red error when it breaks, machine learning models fail *quietly*—they keep returning confident predictions even as the world changes around them. Monitoring watches two distinct things: did the incoming data change (Data Drift), or did the actual real-world relationship between inputs and outcomes change (Concept Drift)?',
    realWorldAnalogy: {
      title: 'A clothing store weathering a sudden heatwave',
      body: 'If suddenly 80% of shoppers come from a warmer city, that’s Data Drift (the customers changed, though coat preference on cold days is still the same). If fashion shifts so even people in snowstorms stop buying wool coats, that’s Concept Drift (the rules changed).',
    },
    workedExample: {
      scenario: 'A credit-scoring feature PSI jumps abruptly from 0.03 to 0.42 overnight.',
      walkthrough: [
        'Do NOT blindly trigger automatic retraining—a huge overnight jump usually means an upstream data bug (like cents turning into dollars or null defaults).',
        'Verify schema, null rates, and ETL joins first; check delayed outcome labels once available to distinguish bug vs. real drift.',
        'Roll out replacements gradually using shadow mode or a 5% canary before shifting 100% traffic.',
      ],
    },
    readMinutes: 6,
    difficulty: 'Intermediate',
    interviewWeight: 'High',
    keyTakeaway:
      'Models fail silently: monitor input distributions P(X) for data drift immediately, prediction distributions P(ŷ) next, and delayed ground truth P(Y|X) for concept drift.',
    sections: [
      {
        heading: 'Distribution Shift & Safe Rollouts',
        paragraphs: [
          'Population Stability Index (PSI) gives a simple rule-of-thumb health gauge comparing live feature bins against training baselines.',
        ],
        bullets: [
          'Covariate / Data Drift: P(X) shifts while P(Y|X) remains steady.',
          'Concept Drift: P(Y|X) shifts because behavior, macro economy, or fraud tactics evolved.',
          'Label / Prior Shift: P(Y) base rate changes over time.',
          'PSI rules of thumb: < 0.10 stable, 0.10–0.25 moderate drift, > 0.25 major shift requiring root-cause check.',
          'Share feature code offline and online (or use a feature store) to eliminate training–serving skew.',
        ],
        formula: {
          latex: '\\mathrm{PSI} = \\sum_{i=1}^{B} (A_i - E_i) \\ln\\!\\left(\\frac{A_i}{E_i}\\right)',
          caption: 'Population Stability Index comparing live bin share Aᵢ against baseline expected share Eᵢ.',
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
      {
        label: 'Evidently AI — ML in Production Guides',
        url: 'https://www.evidentlyai.com/ml-in-production',
        note: 'Exceptionally crisp, visual explanations of data drift, concept drift, and monitoring metrics.',
      },
      {
        label: 'Designing Machine Learning Systems',
        author: 'Chip Huyen',
        note: 'Practical industry textbook on production ML reliability and feedback loops.',
      },
    ],
  },
];
