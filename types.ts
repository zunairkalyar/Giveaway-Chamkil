
export interface Participant {
  id: string;
  name: string;
  instagram: string;
  votes: number;
  referrals: number;
  streak: number;
  entryDate: string;
  badge?: 'Fan Favorite' | 'Top 10' | 'Loyal Member' | 'Early Bird';
  rank?: number;
}

export interface GiveawayState {
  participants: Participant[];
  lastWinner: Participant | null;
  nextGiveawayTime: string;
  isLive: boolean;
  isAnimationRunning: boolean;
  powerHourMultiplier: number;
  systemStatus: 'idle' | 'pre-announcement' | 'animation' | 'selection' | 'reset';
}

export interface VoteRecord {
  voterId: string;
  participantId: string;
  timestamp: string;
}

export enum GiveawaySchedule {
  PRE_ANNOUNCE = "11:55:00",
  START_ANIMATION = "11:56:00",
  SELECT_WINNER = "12:00:00",
  SHOW_WINNER = "12:01:00",
  RESET = "12:05:00"
}
