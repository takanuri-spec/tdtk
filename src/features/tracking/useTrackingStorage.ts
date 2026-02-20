import { useState, useEffect, useCallback, useMemo } from 'react';
import { db } from '../../lib';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';
import { STORAGE_KEYS, DEFAULT_USER_ID, FIRESTORE_COLLECTION } from './constants';
import { ActivityLogSchema, UserDataSchema, type ActivityLog, type PathPoint } from './schemas';

const getStorageItem = (key: string, defaultValue: string) => localStorage.getItem(key) || defaultValue;
const setStorageItem = (key: string, value: string) => localStorage.setItem(key, value);

export const useTrackingStorage = () => {
    const [totalStoredDistance, setTotalStoredDistance] = useState(0);
    const [path, setPath] = useState<PathPoint[]>([]);
    const [importedActivityIds, setImportedActivityIds] = useState<string[]>([]);
    const [logs, setLogs] = useState<ActivityLog[]>([]);
    const [isTrackingStored, setIsTrackingStored] = useState(false);

    const userDocRef = useMemo(() => doc(db, FIRESTORE_COLLECTION, DEFAULT_USER_ID), []);

    const persistToStorage = useCallback((data: {
        total?: number;
        path?: PathPoint[];
        isTracking?: boolean;
        importedIds?: string[];
        logs?: ActivityLog[];
    }) => {
        if (data.total !== undefined) setStorageItem(STORAGE_KEYS.TOTAL_KM, data.total.toString());
        if (data.path !== undefined) setStorageItem(STORAGE_KEYS.PATH, JSON.stringify(data.path));
        if (data.isTracking !== undefined) setStorageItem(STORAGE_KEYS.IS_TRACKING, data.isTracking.toString());
        if (data.importedIds !== undefined) setStorageItem(STORAGE_KEYS.IMPORTED_IDS, JSON.stringify(data.importedIds));
        if (data.logs !== undefined) setStorageItem(STORAGE_KEYS.LOGS, JSON.stringify(data.logs));
    }, []);

    useEffect(() => {
        // Initial Load
        setTotalStoredDistance(parseFloat(getStorageItem(STORAGE_KEYS.TOTAL_KM, '0')));
        setIsTrackingStored(getStorageItem(STORAGE_KEYS.IS_TRACKING, 'false') === 'true');

        try {
            const rawPath = JSON.parse(getStorageItem(STORAGE_KEYS.PATH, '[]'));
            const rawIds = JSON.parse(getStorageItem(STORAGE_KEYS.IMPORTED_IDS, '[]'));
            const rawLogs = JSON.parse(getStorageItem(STORAGE_KEYS.LOGS, '[]'));

            setPath(Array.isArray(rawPath) ? rawPath : []);
            setImportedActivityIds(Array.isArray(rawIds) ? rawIds : []);
            setLogs(Array.isArray(rawLogs) ? rawLogs.map(l => ActivityLogSchema.parse(l)) : []);
        } catch (e) {
            console.error('Failed to parse storage data', e);
        }

        const unsubscribe = onSnapshot(userDocRef, (docSnap) => {
            if (docSnap.exists()) {
                const result = UserDataSchema.safeParse(docSnap.data());
                if (!result.success) {
                    console.error('UserData validation failed', result.error);
                    return;
                }
                const data = result.data;
                if (data.totalDistance !== undefined) setTotalStoredDistance(data.totalDistance);
                if (data.path) setPath(data.path);
                if (data.isTracking !== undefined) setIsTrackingStored(data.isTracking);
                if (data.importedActivityIds) setImportedActivityIds(data.importedActivityIds);
                if (data.logs) setLogs(data.logs);

                persistToStorage({
                    total: data.totalDistance,
                    path: data.path,
                    isTracking: data.isTracking,
                    importedIds: data.importedActivityIds,
                    logs: data.logs
                });
            }
        });

        return () => unsubscribe();
    }, [userDocRef, persistToStorage]);

    const syncToFirestore = useCallback(async (data: any) => {
        await setDoc(userDocRef, { ...data, lastActive: Date.now() }, { merge: true });
    }, [userDocRef]);

    return {
        totalStoredDistance,
        setTotalStoredDistance,
        path,
        setPath,
        importedActivityIds,
        setImportedActivityIds,
        logs,
        setLogs,
        isTrackingStored,
        setIsTrackingStored,
        persistToStorage,
        syncToFirestore
    };
};
