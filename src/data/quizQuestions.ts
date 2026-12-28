import type { QuizQuestion } from '../types/study';
import { CLASSICAL_A_QUIZ_QUESTIONS } from './quizzes/classicalA';
import { CLASSICAL_B_QUIZ_QUESTIONS } from './quizzes/classicalB';
import { DATA_PREP_QUIZ_QUESTIONS } from './quizzes/dataPrep';
import { DEEP_LEARNING_QUIZ_QUESTIONS } from './quizzes/deepLearning';
import { EVALUATION_QUIZ_QUESTIONS } from './quizzes/evaluation';
import { FOUNDATIONS_QUIZ_QUESTIONS } from './quizzes/foundations';
import { STATS_NLP_QUIZ_QUESTIONS } from './quizzes/statsNlp';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  ...FOUNDATIONS_QUIZ_QUESTIONS,
  ...DATA_PREP_QUIZ_QUESTIONS,
  ...CLASSICAL_A_QUIZ_QUESTIONS,
  ...CLASSICAL_B_QUIZ_QUESTIONS,
  ...EVALUATION_QUIZ_QUESTIONS,
  ...DEEP_LEARNING_QUIZ_QUESTIONS,
  ...STATS_NLP_QUIZ_QUESTIONS,
];
