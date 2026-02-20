import type { TrainingItem, TrainingId } from './types';

/**
 * 修練項目のマスターデータ
 * - 8つのトレーニング項目の情報を定義
 */
export const TRAINING_ITEMS: ReadonlyArray<TrainingItem> = [
    {
        id: 'jog',
        title: 'ジョグ',
        frequency: '週2回',
        details: '60分 120bpm以下',
    },
    {
        id: 'speed',
        title: 'スピード',
        frequency: '週1回',
        details: 'テンポ or インターバル',
    },
    {
        id: 'long',
        title: 'ロング',
        frequency: '週1回',
        details: '20Km+ 120bpm以下',
    },
    {
        id: 'upper',
        title: '上半身',
        frequency: '週1回',
        details: 'ラットプルダウン/ロー/チェストプレス',
    },
    {
        id: 'core',
        title: '体幹',
        frequency: '週2回',
        details: '腹筋ローラー/プランク/ニーレイズ',
    },
    {
        id: 'lower',
        title: '下半身',
        frequency: '週1回',
        details: 'レッグプレス/レッグレイズ/レッグカール/アダクター/アブダクター',
    },
    {
        id: 'kettlebell',
        title: 'ケトルベル',
        frequency: '週1回',
        details: 'スイング/ウィンドミル/ゲットアップ/デッドリフト/ハロー/スクワット/クリーン',
    },
    {
        id: 'flexible',
        title: '柔軟',
        frequency: '週3回',
        details: '股関節/脇/腸腰筋/尻',
    },
];

/**
 * IDからトレーニング項目を取得する
 */
export const getTrainingById = (id: TrainingId): TrainingItem | undefined => {
    return TRAINING_ITEMS.find((item) => item.id === id);
};
