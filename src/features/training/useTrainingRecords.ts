import { useState, useEffect, useCallback } from 'react';
import { z } from 'zod';
import { db } from '../../lib';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';
import { type TrainingId } from './types';
import { TrainingRecordSchema, TrainingDataSchema, type TrainingRecord } from './types';

const STORAGE_KEY = 'training_records';

/**
 * LocalStorageからデータを読み込む
 * - Firestoreと同期が取れない場合のフォールバックとして使用
 */
const loadFromStorage = (): ReadonlyArray<TrainingRecord> => {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        const data = JSON.parse(raw);
        const result = z.array(TrainingRecordSchema).safeParse(data);
        return result.success ? result.data : [];
    } catch {
        console.warn('トレーニング記録の読み込みに失敗しました');
        return [];
    }
};

/**
 * LocalStorageにデータを保存する
 */
const saveToStorage = (records: ReadonlyArray<TrainingRecord>): void => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
        console.error('トレーニング記録の保存に失敗しました');
    }
};

/**
 * トレーニング完了記録を管理するカスタムフック
 * - LocalStorageとFirestoreの両方に保存
 * - Firestoreからのリアルタイム同期をサポート
 *
 * @returns records - 全ての完了記録
 * @returns addRecord - 新しい完了記録を追加する関数
 * @returns getRecordsById - 指定したIDの記録を取得する関数
 * @returns getCountById - 指定したIDの完了回数を取得する関数
 */
export const useTrainingRecords = () => {
    const [records, setRecords] = useState<ReadonlyArray<TrainingRecord>>([]);

    // Firestoreのドキュメント参照（trackingと同じ 'default' ユーザー）
    const trainingDocRef = doc(db, 'training_records', 'default');

    // 初期ロード & Firestore同期
    useEffect(() => {
        // 1. LocalStorageからの初期読み込み
        const savedRecords = loadFromStorage();
        if (savedRecords.length > 0) {
            setRecords(savedRecords);
        }

        // 2. Firestoreからの同期リスナー
        const unsubscribe = onSnapshot(trainingDocRef, (docSnap) => {
            if (docSnap.exists()) {
                const result = TrainingDataSchema.safeParse(docSnap.data());
                if (result.success) {
                    setRecords(result.data.records);
                    saveToStorage(result.data.records);
                }
            } else {
                // ドキュメントが存在しない場合、LocalStorageの値を使って作成
                const localRecords = loadFromStorage();
                setDoc(trainingDocRef, {
                    records: localRecords,
                    lastUpdated: Date.now()
                }, { merge: true }).catch(e =>
                    console.error("Initial Firestore training_records creation error", e)
                );
            }
        });

        return () => unsubscribe();
    }, []);

    /**
     * 新しい完了記録を追加
     * @param id - トレーニング項目のID
     */
    const addRecord = useCallback(async (id: TrainingId): Promise<void> => {
        const newRecord: TrainingRecord = {
            id,
            completedAt: new Date().toISOString(),
        };

        // 楽観的更新: UIを即時更新
        const updatedRecords = [...records, newRecord];
        setRecords(updatedRecords);
        saveToStorage(updatedRecords);

        // Firestore同期
        try {
            await setDoc(trainingDocRef, {
                records: updatedRecords,
                lastUpdated: Date.now()
            }, { merge: true });
        } catch (e) {
            console.error("Firestore addRecord error", e);
        }
    }, [records]);

    /**
     * 指定したIDの全記録を取得
     */
    const getRecordsById = useCallback(
        (id: TrainingId): ReadonlyArray<TrainingRecord> => {
            return records.filter((r) => r.id === id);
        },
        [records]
    );

    /**
     * 指定したIDの完了回数を取得
     */
    const getCountById = useCallback(
        (id: TrainingId): number => {
            return records.filter((r) => r.id === id).length;
        },
        [records]
    );

    return {
        records,
        addRecord,
        getRecordsById,
        getCountById,
    } as const;
};
