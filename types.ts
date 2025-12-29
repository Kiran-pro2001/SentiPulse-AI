
export enum SentimentType {
  POSITIVE = 'Positive',
  NEGATIVE = 'Negative',
  NEUTRAL = 'Neutral',
  MIXED = 'Mixed'
}

export interface CategoryInsight {
  name: string;
  sentiment: SentimentType;
  score: number;
}

export interface SentimentReport {
  overallSentiment: SentimentType;
  sentimentScore: number; // -1 to 1
  averagePolarity: number; // -1 to 1
  averageSubjectivity: number; // 0 to 1
  summary: string;
  keyPoints: string[];
  customerSummary: string;
  actionItems: string[];
  categories: CategoryInsight[];
  timelineData: { date: string; score: number }[];
  wordCloud: { text: string; value: number }[];
}

export interface ProcessedFile {
  name: string;
  type: string;
  size: number;
  content: string;
  analysis?: SentimentReport;
}
