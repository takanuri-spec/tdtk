import { useState } from 'react';
import { useTracking, getCurrentWaypoint, JourneyTimeline, ActivityLogView } from './features/tracking';
import { HealthConnectModal } from './features/tracking/HealthConnectModal';
import { JapanMap } from './features/map';
import { TrainingView } from './features/training';
import { speak } from './lib';
import headerLogo from './assets/header_logo.png';
import './App.css';

type TabType = 'tracking' | 'timeline' | 'history' | 'training';

export const App = () => {
  const {
    isTracking, totalDistance, sessionDistance, toggleTracking,
    addManualDistance, currentPosition, gpsError, path,
    importedActivityIds, logs, deleteLog, updateLog
  } = useTracking();
  const currentWaypoint = getCurrentWaypoint(totalDistance);
  const [showDebug, setShowDebug] = useState(false);
  const [showHealthModal, setShowHealthModal] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('tracking');

  const handleToggle = () => {
    toggleTracking();
    if (!isTracking) {
      speak("測量を開始します。");
      return;
    }
    speak("測量を終了します。本日もお疲れ様でした。");
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'tracking':
        return (
          <>
            <section className="map-section">
              <JapanMap progressKm={totalDistance} userPath={path} currentPosition={currentPosition} />
            </section>

            <section className="stats-section">
              <div className="stat-card">
                <span className="stat-label">累計距離</span>
                <span className="stat-value">{totalDistance.toFixed(2)} <small>km</small></span>
              </div>
              <div className="stat-card">
                <span className="stat-label">今回</span>
                <span className="stat-value u-text-accent">{sessionDistance.toFixed(2)} <small>km</small></span>
              </div>
            </section>

            <div className="action-area">
              <button
                className={`tracking-btn ${isTracking ? 'is-active' : ''}`}
                onClick={handleToggle}
              >
                {isTracking ? '測量停止' : '測量開始'}
              </button>

              <button className="debug-toggle-btn" onClick={() => setShowDebug(!showDebug)}>
                {showDebug ? 'デバッグ非表示' : 'デバッグ表示'}
              </button>

              {isTracking && (
                <p className="wakelock-note">※測量中は画面が消灯しません</p>
              )}
            </div>

            {showDebug && (
              <section className="debug-section">
                <h3>GPS Debug Info</h3>
                {gpsError && <div className="debug-error">Error: {gpsError}</div>}
                {currentPosition ? (
                  <div className="debug-grid">
                    <span>Lat: {currentPosition.latitude.toFixed(6)}</span>
                    <span>Lng: {currentPosition.longitude.toFixed(6)}</span>
                    <span>Acc: {currentPosition.accuracy.toFixed(1)}m</span>
                  </div>
                ) : (
                  <div>Waiting for GPS data...</div>
                )}
              </section>
            )}
          </>
        );
      case 'timeline':
        return <JourneyTimeline currentKm={totalDistance} />;
      case 'history':
        return (
          <ActivityLogView
            logs={logs}
            onDelete={deleteLog}
            onUpdate={updateLog}
            onHealthSync={() => setShowHealthModal(true)}
          />
        );
      case 'training':
        return <TrainingView />;
      default:
        return null;
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <div className="header-top-spacer" />
        <div className="header-flex">
          <img src={headerLogo} alt="タダタカはどこに行ったのか" className="header-logo" />
          <section className="location-info-section">
            <div className="iteration-badge">{currentWaypoint.iteration}</div>
            <h2 className="location-name-old">{currentWaypoint.oldName}</h2>
            <p className="location-name-modern">{currentWaypoint.modernName}</p>
          </section>
        </div>
      </header>

      <main className="main-content">
        {renderContent()}
      </main>

      <nav className="bottom-nav">
        <button
          className={`nav-item ${activeTab === 'tracking' ? 'active' : ''}`}
          onClick={() => setActiveTab('tracking')}
        >
          <span className="material-symbols-outlined nav-icon">hiking</span>
        </button>
        <button
          className={`nav-item ${activeTab === 'timeline' ? 'active' : ''}`}
          onClick={() => setActiveTab('timeline')}
        >
          <span className="material-symbols-outlined nav-icon">book_2</span>
        </button>
        <button
          className={`nav-item ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          <span className="material-symbols-outlined nav-icon">steps</span>
        </button>
        <button
          className={`nav-item ${activeTab === 'training' ? 'active' : ''}`}
          onClick={() => setActiveTab('training')}
        >
          <span className="material-symbols-outlined nav-icon">exercise</span>
        </button>
      </nav>

      {showHealthModal && (
        <HealthConnectModal
          onClose={() => setShowHealthModal(false)}
          importedIds={importedActivityIds}
          onAddDistance={(km, ids) => {
            addManualDistance(km, ids);
            speak(`${km.toFixed(2)}キロメートルを道程に追加しました。`);
          }}
        />
      )}

      <footer className="footer">
        <p>© 2025 Ino's Journey Project</p>
      </footer>
    </div>
  );
};
