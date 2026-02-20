export interface Milestone {
  id: string;
  name: string;
  distanceKm: number;
  description: string;
  narrativeText?: string; // 伊能忠敬の日記や解説テキスト
}

export interface TrackingSession {
  id: string;
  startTime: number;
  endTime?: number;
  distanceKm: number;
  path: Array<{ lat: number; lng: number; timestamp: number }>;
}

export interface UserProgress {
  totalDistanceKm: number; // 累計走行距離
  currentStageId: number; // 現在の測量ステージ (1-10)
  completedMilestoneIds: string[];
}

export const INITIAL_PROGRESS: UserProgress = {
  totalDistanceKm: 0,
  currentStageId: 1,
  completedMilestoneIds: [],
};
