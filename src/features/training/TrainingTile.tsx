import { useState } from 'react';
import type { TrainingItem, TrainingRecord } from './types';
import './TrainingTile.css';

/** 日付をフォーマットする関数 (YYYY年M月D日（曜日）) */
const formatDate = (isoString: string): string => {
    const date = new Date(isoString);
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const weekdays = ['日', '月', '火', '水', '木', '金', '土'];
    const weekday = weekdays[date.getDay()];
    return `${year}年${month}月${day}日（${weekday}）`;
};

interface TrainingTileProps {
    readonly item: TrainingItem;
    readonly completedCount: number;
    readonly records: ReadonlyArray<TrainingRecord>;
    readonly onComplete: () => void;
}

/**
 * トレーニング項目を表示するタイルコンポーネント
 * - 「了」ボタン: 確認ダイアログ後に完了カウントを増やす
 * - 「記」ボタン: これまでの完了日付を表示
 */
export const TrainingTile = ({
    item,
    completedCount,
    records,
    onComplete,
}: TrainingTileProps) => {
    const [showHistory, setShowHistory] = useState(false);

    const handleComplete = () => {
        const confirmed = window.confirm(
            `「${item.title}」を完了として記録しますか？`
        );
        if (confirmed) {
            onComplete();
        }
    };

    const handleToggleHistory = () => {
        setShowHistory((prev) => !prev);
    };

    // 最新順にソート
    const sortedRecords = [...records].sort(
        (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
    );

    return (
        <div className="training-tile">
            <div className="training-tile-header">
                <h3 className="training-tile-title">{item.title}</h3>
                <span className="training-tile-count">{completedCount}回</span>
            </div>

            <div className="training-tile-info">
                <span className="training-tile-frequency">{item.frequency}</span>
                <p className="training-tile-details">{item.details}</p>
            </div>

            <div className="training-tile-actions">
                <button
                    className="training-btn-complete"
                    onClick={handleComplete}
                    aria-label={`${item.title}を完了としてマーク`}
                >
                    了
                </button>
                <button
                    className="training-btn-history"
                    onClick={handleToggleHistory}
                    aria-label={`${item.title}の履歴を表示`}
                >
                    記
                </button>
            </div>

            {showHistory && (
                <div className="training-tile-history">
                    {sortedRecords.length > 0 ? (
                        <ul className="training-history-list">
                            {sortedRecords.map((record, index) => (
                                <li key={`${record.completedAt}-${index}`} className="training-history-item">
                                    {formatDate(record.completedAt)}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="training-history-empty">まだ記録がありません</p>
                    )}
                </div>
            )}
        </div>
    );
};
