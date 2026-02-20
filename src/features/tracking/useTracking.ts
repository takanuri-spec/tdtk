import { useState, useRef, useCallback, useEffect } from 'react';
import { calculateDistanceKm } from '../../lib';
import { useTrackingStorage } from './useTrackingStorage';
import { useGpsWatcher } from './useGpsWatcher';
import { useWakeLock } from './useWakeLock';
import { type ActivityLog, type PathPoint } from './schemas';
export type { ActivityLog, PathPoint };

export const useTracking = () => {
    const {
        totalStoredDistance,
        setTotalStoredDistance,
        path,
        setPath,
        importedActivityIds,
        setImportedActivityIds,
        logs,
        setLogs,
        isTrackingStored: isTracking,
        setIsTrackingStored: setIsTracking,
        persistToStorage,
        syncToFirestore
    } = useTrackingStorage();

    const [sessionDistance, setSessionDistance] = useState(0);
    const lastPos = useRef<PathPoint | null>(null);

    const { requestWakeLock, releaseWakeLock } = useWakeLock();

    const handlePosition = useCallback((lat: number, lng: number, _accuracy: number, time: number) => {
        const now = time || Date.now();

        if (lastPos.current) {
            const dist = calculateDistanceKm(lastPos.current.lat, lastPos.current.lng, lat, lng);
            const timeDiff = now - lastPos.current.time!;
            const isJump = timeDiff > 60000;

            if (dist > 0.005 || (isJump && dist > 0)) {
                setSessionDistance(prev => {
                    const newVal = prev + dist;
                    persistToStorage({ session: newVal } as any); // session is local only
                    return newVal;
                });

                const newPos = { lat, lng, time: now };
                lastPos.current = newPos;
                // Note: lastPos storage persistence could be added to useTrackingStorage if needed

                setPath(prev => {
                    const newPath = [...prev, { lat, lng }];
                    persistToStorage({ path: newPath });
                    if (newPath.length % 5 === 0) {
                        syncToFirestore({ path: newPath });
                    }
                    return newPath;
                });
            }
        } else {
            const newPos = { lat, lng, time: now };
            lastPos.current = newPos;
            setPath(prev => {
                const newPath = [...prev, { lat, lng }];
                persistToStorage({ path: newPath });
                return newPath;
            });
        }
    }, [persistToStorage, syncToFirestore, setPath]);

    const { gpsError, currentPosition, startWatch, stopWatch } = useGpsWatcher({
        onPosition: handlePosition,
        onWakeLockRequest: requestWakeLock
    });

    useEffect(() => {
        if (isTracking) {
            startWatch(true);
        }
    }, [isTracking, startWatch]);

    // Visibility recovery logic (browser only)
    useEffect(() => {
        if (typeof window === 'undefined' || !isTracking) return;
        const handleVisibilityChange = () => {
            if (document.visibilityState === 'visible') {
                requestWakeLock();
            }
        };
        document.addEventListener('visibilitychange', handleVisibilityChange);
        return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
    }, [isTracking, requestWakeLock]);

    const startTracking = async () => {
        setIsTracking(true);
        setSessionDistance(0);
        lastPos.current = null;
        persistToStorage({ isTracking: true });
        startWatch(false);
        syncToFirestore({ isTracking: true, lastSessionStart: Date.now() });
    };

    const stopTracking = async () => {
        stopWatch();
        setIsTracking(false);
        releaseWakeLock();

        const newTotal = totalStoredDistance + sessionDistance;
        const newLog: ActivityLog = {
            id: `gps-${Date.now()}`,
            timestamp: Date.now(),
            distance: sessionDistance,
            type: 'gps'
        };
        const newLogs = [newLog, ...logs];

        setTotalStoredDistance(newTotal);
        setLogs(newLogs);
        setSessionDistance(0);
        lastPos.current = null;

        persistToStorage({ isTracking: false, total: newTotal, logs: newLogs });
        syncToFirestore({ isTracking: false, totalDistance: newTotal, path, logs: newLogs });
    };

    const addManualDistance = async (km: number, activityIds: string[] = []) => {
        const newTotal = totalStoredDistance + km;
        const newImportedIds = [...importedActivityIds, ...activityIds];
        const newLog: ActivityLog = {
            id: activityIds.length > 0 ? `hc-${Date.now()}` : `manual-${Date.now()}`,
            timestamp: Date.now(),
            distance: km,
            type: activityIds.length > 0 ? 'health_connect' : 'manual',
            activityIds: activityIds.length > 0 ? activityIds : undefined
        };
        const newLogs = [newLog, ...logs];

        setTotalStoredDistance(newTotal);
        setImportedActivityIds(newImportedIds);
        setLogs(newLogs);

        persistToStorage({ total: newTotal, importedIds: newImportedIds, logs: newLogs });
        syncToFirestore({
            totalDistance: newTotal,
            importedActivityIds: newImportedIds,
            logs: newLogs
        });
    };

    const deleteLog = async (id: string) => {
        const logToDelete = logs.find(l => l.id === id);
        if (!logToDelete) return;
        const newLogs = logs.filter(l => l.id !== id);
        const newTotal = totalStoredDistance - logToDelete.distance;
        setTotalStoredDistance(newTotal);
        setLogs(newLogs);
        persistToStorage({ total: newTotal, logs: newLogs });
        syncToFirestore({ totalDistance: newTotal, logs: newLogs });
    };

    const updateLog = async (id: string, newKm: number) => {
        const logIndex = logs.findIndex(l => l.id === id);
        if (logIndex === -1) return;
        const oldLog = logs[logIndex];
        const newTotal = totalStoredDistance + (newKm - oldLog.distance);
        const newLogs = [...logs];
        newLogs[logIndex] = { ...oldLog, distance: newKm };
        setTotalStoredDistance(newTotal);
        setLogs(newLogs);
        persistToStorage({ total: newTotal, logs: newLogs });
        syncToFirestore({ totalDistance: newTotal, logs: newLogs });
    };

    const toggleTracking = () => isTracking ? stopTracking() : startTracking();

    return {
        isTracking,
        sessionDistance,
        totalDistance: totalStoredDistance + sessionDistance,
        toggleTracking,
        addManualDistance,
        currentPosition,
        gpsError,
        path,
        importedActivityIds,
        logs,
        deleteLog,
        updateLog
    };
};

