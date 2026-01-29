
export interface MatchInput {
  team1: string;
  team2: string;
  venue: string;
  pitchType: string;
  weather: string;
  tossWinner?: string;
  tossDecision?: 'Bat' | 'Bowl';
}

export interface PlayerStat {
  label: string;
  value: string;
  trend: number[]; 
}

export interface KeyPlayer {
  name: string;
  reason: string;
  role: string;
  stats: PlayerStat[];
  fantasyPotential: string;
  fantasyRating: number;
}

export interface PlayerRunPrediction {
  name: string;
  runs: number;
  balls: number;
}

export interface PlayerWicketPrediction {
  name: string;
  wickets: number;
  economy: number;
}

export interface Encounter {
  year: number;
  winner: string;
  margin: string;
  tossWinner: string;
  score: string;
  venue: string;
}

export interface RecentMatch {
  opponent: string;
  result: 'W' | 'L' | 'NR';
  score: string;
  date: string;
}

export interface HeadToHeadData {
  summary: string;
  totalMatches: number;
  team1Wins: number;
  team2Wins: number;
  noResult: number;
  recentEncounters: Encounter[];
}

export interface CommentaryEvent {
  over: string;
  event: 'Wicket' | 'Boundary' | 'Strategy' | 'Turning Point';
  description: string;
}

export interface AnalysisResult {
  scoreRange: {
    min: number;
    max: number;
  };
  predictedScore: number;
  manOfTheMatch: {
    name: string;
    predictionReason: string;
  };
  playerRunPredictions: {
    team1: PlayerRunPrediction[];
    team2: PlayerRunPrediction[];
  };
  playerWicketPredictions: {
    team1: PlayerWicketPrediction[];
    team2: PlayerWicketPrediction[];
  };
  winProbability: {
    team1: number;
    team2: number;
  };
  tossAdvantagePercentage: number;
  tossWinAverage: {
    team1: number;
    team2: number;
  };
  matchAnalysis: {
    powerplay: string;
    middleOvers: string;
    deathOvers: string;
    dewFactor: string;
  };
  recentForm: {
    team1: RecentMatch[];
    team2: RecentMatch[];
  };
  keyPlayers: KeyPlayer[];
  expectedXI: {
    team1: string[];
    team2: string[];
  };
  commentary: CommentaryEvent[];
  verdict: string;
  headToHead: HeadToHeadData;
}

export enum LoadingPhase {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  PREDICTING = 'PREDICTING',
  FINALIZING = 'FINALIZING'
}
