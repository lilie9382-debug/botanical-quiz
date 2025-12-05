export interface Plant {
  id: number;
  species: string;
  family: string;
}

export enum GameState {
  IDLE = 'IDLE',
  CORRECT = 'CORRECT',
  WRONG = 'WRONG',
}

export interface QuizStats {
  total: number;
  correct: number;
  streak: number;
}