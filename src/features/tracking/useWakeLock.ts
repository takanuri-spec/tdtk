import { useRef, useCallback } from 'react';
import { Capacitor } from '@capacitor/core';

export const useWakeLock = () => {
    const wakeLock = useRef<any>(null);

    const requestWakeLock = useCallback(async () => {
        if (Capacitor.isNativePlatform() || !('wakeLock' in navigator)) return;
        try {
            wakeLock.current = await (navigator as any).wakeLock.request('screen');
        } catch (err) {
            console.error('Wake Lock error:', err);
        }
    }, []);

    const releaseWakeLock = useCallback(async () => {
        if (!wakeLock.current) return;
        try {
            await wakeLock.current.release();
            wakeLock.current = null;
        } catch (err) {
            console.error('Wake Lock release error:', err);
        }
    }, []);

    return { requestWakeLock, releaseWakeLock };
};
