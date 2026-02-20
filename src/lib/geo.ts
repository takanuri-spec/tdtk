export const calculateDistanceKm = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
    const R = 6371; // Earth's radius in km
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lng2 - lng1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(lat1)) *
        Math.cos(deg2rad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
};

export const isNearWaypoint = (lat1: number, lng1: number, lat2: number, lng2: number, thresholdKm: number = 0.5): boolean => {
    return calculateDistanceKm(lat1, lng1, lat2, lng2) < thresholdKm;
};

function deg2rad(degrees: number): number {
    return (degrees * Math.PI) / 180;
}

/**
 * Interpolates a position (lat, lng) at a given distance (km) along a series of waypoints.
 */
export function interpolatePositionOnPath(
    waypoints: { km: number; lat: number; lng: number }[],
    distance: number
): { lat: number; lng: number } {
    if (waypoints.length === 0) return { lat: 0, lng: 0 };
    if (distance <= waypoints[0].km) return { lat: waypoints[0].lat, lng: waypoints[0].lng };
    if (distance >= waypoints[waypoints.length - 1].km) {
        const last = waypoints[waypoints.length - 1];
        return { lat: last.lat, lng: last.lng };
    }

    for (let i = 0; i < waypoints.length - 1; i++) {
        const start = waypoints[i];
        const end = waypoints[i + 1];

        if (distance >= start.km && distance <= end.km) {
            const range = end.km - start.km;
            if (range === 0) return { lat: start.lat, lng: start.lng };

            const ratio = (distance - start.km) / range;
            return {
                lat: start.lat + (end.lat - start.lat) * ratio,
                lng: start.lng + (end.lng - start.lng) * ratio
            };
        }
    }

    const last = waypoints[waypoints.length - 1];
    return { lat: last.lat, lng: last.lng };
}
