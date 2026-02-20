import { TRAINING_ITEMS } from './trainingData';
import { useTrainingRecords } from './useTrainingRecords';
import { TrainingTile } from './TrainingTile';
import { TrainingAnalytics } from './TrainingAnalytics';
import './TrainingView.css';

/**
 * 修練タブのメインビューコンポーネント
 * - 8つのトレーニング項目をタイル形式で表示
 */
export const TrainingView = () => {
    const { records, addRecord, getRecordsById, getCountById } = useTrainingRecords();

    return (
        <div className="training-view">
            <header className="training-view-header">
                <h2 className="training-view-title">修練</h2>
                <p className="training-view-subtitle">日々の鍛錬を記録する</p>
            </header>

            <div className="training-grid">
                {TRAINING_ITEMS.map((item) => (
                    <TrainingTile
                        key={item.id}
                        item={item}
                        completedCount={getCountById(item.id)}
                        records={getRecordsById(item.id)}
                        onComplete={() => addRecord(item.id)}
                    />
                ))}
            </div>

            <TrainingAnalytics records={records} />
        </div>
    );
};
