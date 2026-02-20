/**
 * 修練（トレーニング）機能のパブリックエクスポート
 */

// コンポーネント
export { TrainingView } from './TrainingView';
export { TrainingTile } from './TrainingTile';

// カスタムフック
export { useTrainingRecords } from './useTrainingRecords';

// データ
export { TRAINING_ITEMS, getTrainingById } from './trainingData';

// 型
export type { TrainingId, TrainingItem, TrainingRecord } from './types';
