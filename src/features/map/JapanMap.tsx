import React, { useEffect, useState, useMemo } from 'react';
import { MapContainer, TileLayer, Polyline, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './JapanMap.css';
import { journeyWaypoints } from '../tracking/journeyData';
import { interpolatePositionOnPath } from '../../lib/geo';
import mapIconTadataka from '../../assets/map_icon_tadataka.png';
import mapIconUser from '../../assets/map_icon_user.png';

const TadatakaIcon = L.icon({
    iconUrl: mapIconTadataka,
    iconSize: [45, 45],
    iconAnchor: [22, 22],
    popupAnchor: [0, -22]
});

const UserIcon = L.icon({
    iconUrl: mapIconUser,
    iconSize: [45, 45],
    iconAnchor: [22, 22],
    popupAnchor: [0, -22]
});

interface JapanMapProps {
    progressKm: number;
    userPath: { lat: number; lng: number }[];
    currentPosition: GeolocationCoordinates | null;
}

const ChangeView: React.FC<{ center: [number, number], zoom: number }> = ({ center, zoom }) => {
    const map = useMap();
    useEffect(() => {
        map.setView(center, zoom);
    }, [center, zoom, map]);
    return null;
};

export const JapanMap: React.FC<JapanMapProps> = ({ progressKm, userPath, currentPosition }) => {
    const [isFullScreen, setIsFullScreen] = useState(false);

    const tadatakaPos = useMemo(() =>
        interpolatePositionOnPath(journeyWaypoints, progressKm),
        [progressKm]);

    const { reachedPath, futurePath } = useMemo(() => {
        const reached: [number, number][] = [];
        const future: [number, number][] = [];
        let splitAdded = false;

        journeyWaypoints.forEach((wp) => {
            if (wp.km <= progressKm) {
                reached.push([wp.lat, wp.lng]);
            } else {
                if (!splitAdded) {
                    reached.push([tadatakaPos.lat, tadatakaPos.lng]);
                    future.push([tadatakaPos.lat, tadatakaPos.lng]);
                    splitAdded = true;
                }
                future.push([wp.lat, wp.lng]);
            }
        });
        return { reachedPath: reached, futurePath: future };
    }, [progressKm, tadatakaPos]);

    const center = useMemo<[number, number]>(() =>
        currentPosition
            ? [currentPosition.latitude, currentPosition.longitude]
            : [tadatakaPos.lat, tadatakaPos.lng],
        [currentPosition, tadatakaPos]);

    const userPathPositions = useMemo(() => userPath.map(p => [p.lat, p.lng] as [number, number]), [userPath]);
    const reachedPathPositions = useMemo(() => reachedPath, [reachedPath]);
    const futurePathPositions = useMemo(() => futurePath, [futurePath]);

    return (
        <div className={`map-wrapper ${isFullScreen ? 'is-fullscreen' : ''}`}>
            <button
                className="fullscreen-toggle-btn"
                onClick={() => setIsFullScreen(!isFullScreen)}
            >
                {isFullScreen ? '地図を閉じる' : '全画面表示'}
            </button>
            <MapContainer
                center={center}
                zoom={13}
                style={{ height: '100%', width: '100%' }}
                zoomControl={false}
                preferCanvas={true}
            >
                <ChangeView center={center} zoom={13} />
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
                />

                <Polyline
                    positions={futurePathPositions}
                    color="#a8a29e"
                    weight={4}
                    dashArray="8, 12"
                    opacity={0.4}
                />
                <Polyline
                    positions={reachedPathPositions}
                    color="#1e293b"
                    weight={5}
                    opacity={0.8}
                />
                <Polyline
                    positions={userPathPositions}
                    color="var(--color-accent)"
                    weight={6}
                    opacity={0.9}
                />

                <Marker position={[tadatakaPos.lat, tadatakaPos.lng]} icon={TadatakaIcon}>
                    <Popup>忠敬の現在位置 ({(progressKm || 0).toFixed(1)}km)</Popup>
                </Marker>

                {currentPosition && (
                    <Marker position={[currentPosition.latitude, currentPosition.longitude]} icon={UserIcon}>
                        <Popup>現在地</Popup>
                    </Marker>
                )}
            </MapContainer>
        </div>
    );
};
