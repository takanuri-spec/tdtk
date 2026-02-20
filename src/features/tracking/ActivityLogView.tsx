import React, { useState } from 'react';
import type { ActivityLog } from './useTracking';
import './ActivityLogView.css';

interface ActivityLogViewProps {
    logs: ActivityLog[];
    onDelete: (id: string) => void;
    onUpdate: (id: string, distance: number) => void;
    onHealthSync: () => void;
}

export const ActivityLogView: React.FC<ActivityLogViewProps> = ({
    logs,
    onDelete,
    onUpdate,
    onHealthSync
}) => {
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editValue, setEditValue] = useState<string>('');

    const getTypeLabel = (type: ActivityLog['type']) => {
        switch (type) {
            case 'gps': return '実測 (GPS)';
            case 'manual': return '手入力';
            case 'health_connect': return '連携 (HC)';
            default: return '記録';
        }
    };

    const handleEditStart = (log: ActivityLog) => {
        setEditingId(log.id);
        setEditValue(log.distance.toString());
    };

    const handleSave = () => {
        if (!editingId) return;
        const val = parseFloat(editValue);
        if (!isNaN(val) && val >= 0) {
            onUpdate(editingId, val);
        }
        setEditingId(null);
    };

    const handleDelete = (id: string) => {
        if (window.confirm('この記録を削除しますか？（累計距離も減少します）')) {
            onDelete(id);
        }
    };

    return (
        <div className="activity-log-container">
            <header className="activity-log-header">
                <h2 className="activity-log-title">測量記録 芳名帳</h2>
                <button className="sync-button" onClick={onHealthSync}>
                    他アプリ連携
                </button>
            </header>

            {logs.length === 0 ? (
                <div className="empty-state">
                    まだ記録がありません。右上の「連携」または測量から始めてみましょう。
                </div>
            ) : (
                <div className="log-list">
                    {logs.map((log) => (
                        <div key={log.id} className="log-item">
                            <div className="log-info-main">
                                <div className="log-info-meta">
                                    {new Date(log.timestamp).toLocaleString('ja-JP', {
                                        year: 'numeric', month: 'short', day: 'numeric',
                                        hour: '2-digit', minute: '2-digit'
                                    })}
                                </div>
                                <div className="log-data-row">
                                    <span className="log-type-tag">{getTypeLabel(log.type)}</span>
                                    {editingId === log.id ? (
                                        <div className="edit-container">
                                            <input
                                                type="number"
                                                className="edit-input"
                                                value={editValue}
                                                onChange={(e) => setEditValue(e.target.value)}
                                                autoFocus
                                            />
                                            <span className="log-unit">km</span>
                                        </div>
                                    ) : (
                                        <div className="log-distance">
                                            {log.distance.toFixed(2)} <span className="log-unit">km</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="log-actions">
                                {editingId === log.id ? (
                                    <>
                                        <button className="btn-icon btn-save" onClick={handleSave}>保存</button>
                                        <button className="btn-icon btn-cancel" onClick={() => setEditingId(null)}>取消</button>
                                    </>
                                ) : (
                                    <>
                                        <button className="btn-icon" onClick={() => handleEditStart(log)}>編集</button>
                                        <button className="btn-icon btn-delete" onClick={() => handleDelete(log.id)}>削除</button>
                                    </>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
