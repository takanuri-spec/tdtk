import { journeyWaypoints } from './journeyData';
import './JourneyTimeline.css';

interface Props {
    currentKm: number;
}

export const JourneyTimeline: React.FC<Props> = ({ currentKm }) => {
    return (
        <div className="journey-timeline-container">
            <h2 className="timeline-title">伊能忠敬・測量の軌跡</h2>
            <div className="timeline-list">
                {journeyWaypoints.map((wp, index) => {
                    const isReached = currentKm >= wp.km;
                    const isNextGoal = !isReached && (index === 0 || currentKm >= journeyWaypoints[index - 1].km);

                    return (
                        <div
                            key={`${wp.iteration}-${wp.oldName}-${index}`}
                            className={`timeline-item ${isReached ? 'reached' : ''} ${isNextGoal ? 'next-goal' : ''}`}
                        >
                            <div className="timeline-marker">
                                <div className="marker-dot">
                                    {isReached && <span className="check-icon">✓</span>}
                                </div>
                                {index < journeyWaypoints.length - 1 && <div className="marker-line" />}
                            </div>

                            <div className="timeline-content">
                                <div className="wp-header">
                                    <span className="wp-iteration">{wp.iteration}</span>
                                    {wp.year && <span className="wp-year">{wp.year}</span>}
                                </div>
                                <h3 className="wp-name">{wp.oldName}</h3>
                                <p className="wp-modern">（{wp.modernName}）</p>
                                {wp.description && <p className="wp-description">{wp.description}</p>}
                                <div className="wp-distance">{wp.km.toLocaleString()} km 地点</div>

                                {isNextGoal && (
                                    <div className="next-goal-badge">今の目標</div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
