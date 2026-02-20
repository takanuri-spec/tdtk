import React, { useMemo, useEffect, useRef } from 'react';
import type { TrainingRecord, TrainingId } from './types';
import { TRAINING_ITEMS } from './trainingData';
import './TrainingAnalytics.css';

interface TrainingAnalyticsProps {
    records: ReadonlyArray<TrainingRecord>;
}

type WeeklyData = {
    date: Date;
    counts: Record<TrainingId, number>;
    total: number;
};

const COLOR_MAP: Record<TrainingId, string> = {
    jog: '#ef4444',
    speed: '#f97316',
    long: '#f59e0b',
    upper: '#84cc16',
    core: '#10b981',
    lower: '#06b6d4',
    kettlebell: '#6366f1',
    flexible: '#d946ef',
};

const ORDERED_IDS: TrainingId[] = [
    'jog', 'speed', 'long', 'upper', 'core', 'lower', 'kettlebell', 'flexible'
];

export const TrainingAnalytics: React.FC<TrainingAnalyticsProps> = ({ records }) => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    // 1. デフラグ風ビュー用のデータ（単純な時系列順）
    const sortedRecords = useMemo(() => {
        return [...records].sort((a, b) => new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime());
    }, [records]);

    // 2. 週次積み上げグラフ用のデータ
    const weeklyData = useMemo<WeeklyData[]>(() => {
        if (records.length === 0) return [];

        // 全記録を週ごとにバケット化
        const weeks: Record<string, WeeklyData> = {};

        records.forEach(record => {
            const date = new Date(record.completedAt);
            // 月曜日計算
            const day = date.getDay();
            const diff = date.getDate() - day + (day === 0 ? -6 : 1);
            const monday = new Date(date);
            monday.setDate(diff);
            monday.setHours(0, 0, 0, 0);

            const key = monday.getTime().toString();

            if (!weeks[key]) {
                weeks[key] = {
                    date: monday,
                    counts: {
                        jog: 0, speed: 0, long: 0, upper: 0, core: 0, lower: 0, kettlebell: 0, flexible: 0
                    },
                    total: 0
                };
            }

            weeks[key].counts[record.id]++;
            weeks[key].total++;
        });

        const result = Object.values(weeks).sort((a, b) => a.date.getTime() - b.date.getTime());

        if (result.length === 0) return [];

        const filledResult: WeeklyData[] = [];
        const startWeek = result[0].date;
        const endWeek = new Date();
        const todayDay = endWeek.getDay();
        const todayDiff = endWeek.getDate() - todayDay + (todayDay === 0 ? -6 : 1);
        endWeek.setDate(todayDiff);
        endWeek.setHours(0, 0, 0, 0);

        let currentWeek = new Date(startWeek);
        const weeksMap = new Map(result.map(w => [w.date.getTime(), w]));

        while (currentWeek <= endWeek) {
            const time = currentWeek.getTime();
            if (weeksMap.has(time)) {
                filledResult.push(weeksMap.get(time)!);
            } else {
                filledResult.push({
                    date: new Date(currentWeek),
                    counts: {
                        jog: 0, speed: 0, long: 0, upper: 0, core: 0, lower: 0, kettlebell: 0, flexible: 0
                    },
                    total: 0
                });
            }
            currentWeek.setDate(currentWeek.getDate() + 7);
        }

        return filledResult;
    }, [records]);

    // 最大値を計算して正規化
    const maxWeeklyTotal = useMemo(() => {
        if (weeklyData.length === 0) return 0;
        return Math.max(...weeklyData.map(w => w.total));
    }, [weeklyData]);

    const getTitleById = (id: TrainingId) => TRAINING_ITEMS.find(item => item.id === id)?.title || id;

    // 初期ロード時に右端へスクロール
    useEffect(() => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollLeft = scrollContainerRef.current.scrollWidth;
        }
    }, [weeklyData]);

    if (records.length === 0) return null;

    return (
        <div className="training-analytics">
            {/* 1. デフラグ風 累積積み上げビュー */}
            <div className="analytics-section">
                <header className="analytics-header">
                    <h3 className="analytics-title">累積実績</h3>
                    <div className="analytics-total">{records.length}</div>
                </header>
                <div className="defrag-container">
                    {sortedRecords.map((record, index) => (
                        <div
                            key={`${record.id}-${index}`}
                            className="defrag-block"
                            style={{ backgroundColor: COLOR_MAP[record.id] }}
                            title={`${new Date(record.completedAt).toLocaleDateString()} - ${getTitleById(record.id)}`}
                        />
                    ))}
                </div>
            </div>

            {/* 2. 週次積み上げ棒グラフ */}
            <div className="analytics-section">
                <h3 className="analytics-title">週次推移</h3>
                <div className="weekly-chart-wrapper" ref={scrollContainerRef}>
                    <div className="weekly-chart">
                        {weeklyData.map((week) => {
                            const heightPercentage = maxWeeklyTotal > 0 ? (week.total / maxWeeklyTotal) * 100 : 0;
                            // 高さが0%の場合でも、合計0を表示するために最低限のコンテナを表示する必要があるかもしれないが、実績なしなら非表示で良い
                            // ただし今回は heightPercentage をバーの高さにしているので、0回なら何も表示されない。
                            // 0回の週も合計「0」を表示したい場合は調整が必要。
                            // ここでは週次推移のバーの上に数字を出したいので、div構造を変える。

                            return (
                                <div
                                    key={week.date.getTime()}
                                    className="weekly-bar-container"
                                    style={{ height: '100%' }} // Flexで高さを確保
                                >
                                    {/* 合計値表示 */}
                                    <div className="weekly-bar-total">
                                        {week.total > 0 ? week.total : ''}
                                    </div>

                                    {/* 実際のバー */}
                                    <div
                                        className="weekly-bar"
                                        style={{ height: `${Math.max(heightPercentage, 0)}%` }}
                                    >
                                        {ORDERED_IDS.map(id => {
                                            const count = week.counts[id];
                                            if (count === 0) return null;
                                            const segmentHeight = (count / week.total) * 100;
                                            return (
                                                <div
                                                    key={id}
                                                    className="weekly-segment"
                                                    style={{
                                                        height: `${segmentHeight}%`,
                                                        backgroundColor: COLOR_MAP[id]
                                                    }}
                                                    title={`${getTitleById(id)}: ${count}回`}
                                                />
                                            );
                                        })}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* 凡例 */}
            <div className="legend">
                {ORDERED_IDS.map(id => (
                    <div key={id} className="legend-item">
                        <span className="legend-color" style={{ backgroundColor: COLOR_MAP[id] }} />
                        <span>{getTitleById(id)}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};
