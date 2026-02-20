import { useState, useRef, useCallback } from 'react';
import { Capacitor, registerPlugin } from '@capacitor/core';
import type { BackgroundGeolocationPlugin } from '@capacitor-community/background-geolocation';

const BackgroundGeolocation = registerPlugin<BackgroundGeolocationPlugin>('BackgroundGeolocation');

interface GpsWatcherProps {
    onPosition: (lat: number, lng: number, accuracy: number, time: number) => void;
    onWakeLockRequest: () => Promise<void>;
}

export const useGpsWatcher = ({ onPosition, onWakeLockRequest }: GpsWatcherProps) => {
    const [gpsError, setGpsError] = useState<string | null>(null);
    const [currentPosition, setCurrentPosition] = useState<GeolocationCoordinates | null>(null);
    const watchId = useRef<string | number | null>(null);

    const startWatch = useCallback(async (isRecovery = false) => {
        if (watchId.current !== null) {
            if (Capacitor.isNativePlatform()) {
                BackgroundGeolocation.removeWatcher({ id: watchId.current as string }).catch(console.warn);
            } else {
                navigator.geolocation.clearWatch(watchId.current as number);
            }
            watchId.current = null;
        }

        const handleCoords = (lat: number, lng: number, accuracy: number, time: number) => {
            setCurrentPosition({
                latitude: lat,
                longitude: lng,
                accuracy,
                altitude: null,
                altitudeAccuracy: null,
                heading: null,
                speed: null
            } as GeolocationCoordinates);
            setGpsError(null);
            onPosition(lat, lng, accuracy, time);
        };

        if (Capacitor.isNativePlatform()) {
            try {
                watchId.current = await BackgroundGeolocation.addWatcher(
                    {
                        backgroundMessage: "測量記録中...",
                        backgroundTitle: "伊能忠敬の軌跡",
                        requestPermissions: true,
                        stale: false,
                        distanceFilter: 5
                    },
                    (location: any, error?: any) => {
                        if (error) {
                            if (error.code === "NOT_AUTHORIZED") BackgroundGeolocation.openSettings();
                            setGpsError(JSON.stringify(error));
                            return;
                        }
                        if (location) handleCoords(location.latitude, location.longitude, location.accuracy, location.time || Date.now());
                    }
                );
            } catch (e) {
                setGpsError('Native Geolocation Error: ' + JSON.stringify(e));
            }
        } else if ('geolocation' in navigator) {
            watchId.current = navigator.geolocation.watchPosition(
                pos => handleCoords(pos.coords.latitude, pos.coords.longitude, pos.coords.accuracy, pos.timestamp),
                err => setGpsError(err.message),
                { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 }
            );
            if (!isRecovery) onWakeLockRequest();
        } else {
            setGpsError('Geolocation is not supported.');
        }
    }, [onPosition, onWakeLockRequest]);

    const stopWatch = useCallback(async () => {
        if (watchId.current !== null) {
            if (Capacitor.isNativePlatform()) {
                BackgroundGeolocation.removeWatcher({ id: watchId.current as string }).catch(console.warn);
            } else {
                navigator.geolocation.clearWatch(watchId.current as number);
            }
            watchId.current = null;
        }
    }, []);

    return {
        gpsError,
        currentPosition,
        startWatch,
        stopWatch
    };
};
