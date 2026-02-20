import { z } from 'zod';

/** トレーニング項目の識別子 */
export const TrainingIdSchema = z.enum([
    'jog',
    'speed',
    'long',
    'upper',
    'core',
    'lower',
    'kettlebell',
    'flexible'
]);

export type TrainingId = z.infer<typeof TrainingIdSchema>;

/** トレーニング項目の定義 */
export interface TrainingItem {
    readonly id: TrainingId;
    readonly title: string;
    readonly frequency: string;
    readonly details: string;
}

/** トレーニング完了記録の検証スキーマ */
export const TrainingRecordSchema = z.object({
    id: TrainingIdSchema,
    completedAt: z.string() // datetime() check can be strict, but ISO strings from different sources might vary slightly
});

export type TrainingRecord = z.infer<typeof TrainingRecordSchema>;

/** LocalStorage / Firestore に保存するデータ構造の検証スキーマ */
export const TrainingDataSchema = z.object({
    records: z.array(TrainingRecordSchema),
    lastUpdated: z.number().optional()
});

export interface TrainingStorageData {
    readonly records: ReadonlyArray<TrainingRecord>;
}
