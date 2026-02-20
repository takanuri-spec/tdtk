import { Capacitor } from '@capacitor/core';
import { Health } from '@capgo/capacitor-health';

export interface HealthActivity {
    id: string;
    startDate: string;
    endDate: string;
    distance: number; // in km
    type: string;
}

export const requestHealthPermissions = async () => {
    if (!Capacitor.isNativePlatform()) return false;

    try {
        const isAvail = await Health.isAvailable();
        if (!isAvail.available) return false;

        await Health.requestAuthorization({
            read: ['distance'],
            write: []
        });
        return true;
    } catch (e) {
        console.error('Health permission error', e);
        return false;
    }
};

export const getRecentDistances = async (days: number = 7): Promise<HealthActivity[]> => {
    if (!Capacitor.isNativePlatform()) return [];
    // ... (rest of function unchanged, just the signature)

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    const endDate = new Date();

    try {
        // Typing for @capgo/capacitor-health can be tricky, using any to bypass inconsistent definitions
        const result = await (Health as any).readSamples({
            dataType: 'distance',
            startDate: startDate.toISOString(),
            endDate: endDate.toISOString(),
        });

        // Some plugin versions return 'samples', others return 'data'
        const rawList = result.samples || result.data || [];

        if (rawList.length > 0) {
            console.log(`[HealthSync] Raw records: ${rawList.length}`);

            // 1. 完全一致（秒まで同じ開始時間）をまずMapで確実に除外
            const isoMap = new Map<string, any>();
            rawList.forEach((s: any) => {
                const dist = (s.value || 0) / 1000;
                if (dist < 0.1) return; // 100m未満除外

                const timeKey = new Date(s.startDate).toISOString();
                const existing = isoMap.get(timeKey);
                // 同じ時間のデータがあれば、距離が長い方を採用
                if (!existing || dist > (existing.value / 1000)) {
                    isoMap.set(timeKey, s);
                }
            });

            const uniqueTimeSamples = Array.from(isoMap.values())
                .map((s: any) => ({
                    ...s,
                    dist: (s.value || 0) / 1000,
                    startMs: new Date(s.startDate).getTime()
                }));

            // 2. 距離が大きい順に並べて、60分の衝突ウィンドウを適用
            uniqueTimeSamples.sort((a, b) => b.dist - a.dist);

            const finalSamples: any[] = [];
            const CLASH_WINDOW_MS = 60 * 60 * 1000; // 60分

            uniqueTimeSamples.forEach((current) => {
                const isDuplicate = finalSamples.some((selected: any) =>
                    Math.abs(selected.startMs - current.startMs) < CLASH_WINDOW_MS
                );

                if (!isDuplicate) {
                    finalSamples.push(current);
                }
            });

            console.log(`[HealthSync] After de-dupe: ${finalSamples.length}`);

            return finalSamples
                .map((item, index) => ({
                    id: `health-${index}-${item.startDate}`,
                    startDate: item.startDate,
                    endDate: item.endDate,
                    distance: item.dist,
                    type: 'Walking/Running'
                }))
                .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());
        }
        return [];
    } catch (e) {
        console.error('Failed to query health data', e);
        return [];
    }
}
