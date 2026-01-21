export interface FlashcardsHistorySession {
  id: string;
  date: Date;
  duration: number;
  totalCards: number;
  correct: number;
  incorrect: number;
  levels: string[];
  mode: string;
  newCards: number;
  reviewCards: number;
  repeatCards: number;
  masteredCards: number;
}

export interface FlashcardsHistorySummaryStats {
  weekSessions: number;
  weekCards: number;
  currentStreak: number;
  bestStreak: number;
  avgAccuracy: number;
}
