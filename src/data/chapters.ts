import type { Chapter } from '../types/study';

export const CHAPTERS: Chapter[] = [
  {
    id: 'foundations',
    number: '01',
    title: 'Machine Learning Foundations',
    shortTitle: 'Foundations',
    edition: 'Core cheat sheet',
    description:
      'Learning paradigms, error decomposition, the bias–variance trade-off, and controlling model complexity.',
    image: '/src/assets/images/visual_ml_curves_1798436239448.jpg',
  },
  {
    id: 'data-prep',
    number: '02',
    title: 'Data Understanding & Preparation',
    shortTitle: 'Data Prep',
    edition: 'Core cheat sheet',
    description:
      'Exploratory diagnostics, scaling, categorical encoding, feature selection, missing values, outliers, and class imbalance.',
  },
  {
    id: 'classical-ml',
    number: '03',
    title: 'Classical Machine Learning',
    shortTitle: 'Classical ML',
    edition: 'Core cheat sheet',
    description:
      'Linear and regularized regression, logistic and Naive Bayes classifiers, KNN, SVM, tree ensembles, clustering, and PCA/LDA.',
  },
  {
    id: 'evaluation',
    number: '04',
    title: 'Model Evaluation & Metrics',
    shortTitle: 'Evaluation',
    edition: 'Core cheat sheet',
    description:
      'Cross-validation design, confusion matrix metrics, ROC vs. PR curves, regression errors, loss functions, and tuning.',
  },
  {
    id: 'deep-learning',
    number: '05',
    title: 'Deep Learning & Interpretability',
    shortTitle: 'Deep Learning',
    edition: 'Core cheat sheet',
    description:
      'MLP architecture, activation functions, backpropagation, adaptive optimizers, regularization, and SHAP/LIME explainability.',
    image: '/src/assets/images/visual_neural_lattice_1798436238615.jpg',
  },
  {
    id: 'stats-prob',
    number: '06',
    title: 'Statistics, Probability & Experimentation',
    shortTitle: 'Stats & Prob',
    edition: 'Companion module',
    description:
      'Central Limit Theorem, p-values, statistical power, Bayes’ theorem, and rigorous A/B experiment design.',
  },
  {
    id: 'nlp-mlops',
    number: '07',
    title: 'NLP, Transformers & MLOps',
    shortTitle: 'NLP & MLOps',
    edition: 'Companion module',
    description:
      'TF-IDF, dense word embeddings, scaled dot-product self-attention, encoder/decoder families, drift, and monitoring.',
  },
];
