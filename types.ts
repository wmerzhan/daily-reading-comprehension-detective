
export enum QuestionType {
  Summarization = "概括类",
  Appreciation = "赏析类",
  Implication = "含义类",
  Function = "作用类",
  Emotion = "情感类",
  Inspiration = "启示类",
  TitleAnalysis = "标题类",
  WordChoice = "词语替换/删除类",
  Reference = "指代类",
  Causation = "原因类",
}

export interface Article {
  title: string;
  paragraphs: string[];
}

export interface BeginnerTrainingData {
  paragraph: string;
  clues: string[];
}

export interface MethodologyExample {
  type: QuestionType;
  corePoints: string;
  template: string;
  exampleQuestion: string;
  modelAnswer: string;
}

export interface QuizQuestion {
  type: QuestionType;
  question: string;
  options?: string[];
  answer: string;
  analysis: string;
}

export interface GeneratedContent {
  article: Article;
  beginnerTraining: BeginnerTrainingData;
  methodologyExamples: MethodologyExample[];
  quizQuestions: QuizQuestion[];
}

export type UserAnswers = { [key: number]: string };
