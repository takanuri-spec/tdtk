import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { getRecentDistances, requestHealthPermissions } from '../../lib';
import type { HealthActivity } from '../../lib';
import './HealthConnectModal.css';

interface HealthConnectModalProps {
    onClose: () => void;
    onAddDistance: (km: number, activityIds: string[]) => void;
    importedIds: string[];
}

export const HealthConnectModal: React.FC<HealthConnectModalProps> = ({ onClose, onAddDistance, importedIds }) => {
    const [activities, setActivities] = useState<HealthActivity[]>([]);
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const importedSet = useMemo(() => new Set(importedIds), [importedIds]);

    const fetchHealthData = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const permitted = await requestHealthPermissions();
            if (!permitted) {
                setError('ヘルスコネクトへのアクセス権限がありません。');
                return;
            }

            const data = await getRecentDistances(7);
            setActivities(data);
        } catch (e) {
            setError('データの取得に失敗しました。');
            console.error(e);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchHealthData();
    }, [fetchHealthData]);

    const toggleSelect = (id: string) => {
        if (importedSet.has(id)) return;
        setSelectedIds(prev => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };

    const toggleSelectAll = () => {
        const importableActivities = activities.filter(a => !importedSet.has(a.id));
        if (selectedIds.size === importableActivities.length) {
            setSelectedIds(new Set());
        } else {
            setSelectedIds(new Set(importableActivities.map(a => a.id)));
        }
    };

    const handleBatchAdd = () => {
        const selectedList = activities.filter(a => selectedIds.has(a.id));
        const total = selectedList.reduce((sum, a) => sum + a.distance, 0);
        const ids = selectedList.map(a => a.id);

        if (total > 0) {
            onAddDistance(total, ids);
            onClose();
        }
    };

    const selectedTotal = useMemo(() =>
        activities
            .filter(a => selectedIds.has(a.id))
            .reduce((sum, a) => sum + a.distance, 0),
        [activities, selectedIds]);

    const importableActivities = useMemo(() =>
        activities.filter(a => !importedSet.has(a.id)),
        [activities, importedSet]);

    return (
        <div className="health-modal-overlay">
            <div className="health-modal-content">
                <h3 className="health-modal-title">ヘルスコネクトから一括追加</h3>

                {loading && <p>読み込み中...</p>}
                {error && <p style={{ color: 'var(--color-danger)' }}>{error}</p>}

                {!loading && !error && activities.length > 0 && (
                    <div className="health-modal-controls">
                        <button
                            className="select-all-btn"
                            onClick={toggleSelectAll}
                            disabled={importableActivities.length === 0}
                        >
                            {selectedIds.size === importableActivities.length ? '全選択解除' : 'すべて選択'}
                        </button>
                        <span style={{ fontSize: '14px' }}>選択済み: {selectedIds.size} 件</span>
                    </div>
                )}

                <div className="activity-list">
                    {activities.map((act) => {
                        const isImported = importedSet.has(act.id);
                        const isSelected = selectedIds.has(act.id);
                        return (
                            <div
                                key={act.id}
                                className={`activity-item ${isSelected ? 'is-selected' : ''} ${isImported ? 'is-imported' : ''}`}
                                onClick={() => toggleSelect(act.id)}
                            >
                                <input
                                    type="checkbox"
                                    className="activity-checkbox"
                                    checked={isSelected || isImported}
                                    disabled={isImported}
                                    readOnly
                                />
                                <div className="activity-info">
                                    <div className="activity-meta">
                                        <span>{new Date(act.startDate).toLocaleString('ja-JP', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                                        {isImported && <span className="imported-badge">追加済み</span>}
                                    </div>
                                    <div className="activity-distance">{act.distance.toFixed(2)} km</div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {!loading && !error && activities.length === 0 && (
                    <p>記録が見つかりませんでした。</p>
                )}

                <footer className="health-modal-footer">
                    <button
                        className="health-submit-btn"
                        onClick={handleBatchAdd}
                        disabled={selectedIds.size === 0}
                    >
                        {selectedIds.size > 0
                            ? `${selectedTotal.toFixed(2)} km を追加`
                            : (importableActivities.length > 0 ? '項目を選択してください' : '追加できる記録がありません')}
                    </button>
                    <button className="health-cancel-btn" onClick={onClose}>
                        閉じる
                    </button>
                </footer>
            </div>
        </div>
    );
};
