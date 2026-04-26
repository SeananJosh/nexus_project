import React, { useEffect, useState } from "react";
import { listenToIncidents } from "./dashboard";
import EvacuationMap from "./EvacuationMap";
import "./Dashboard.css";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(error) { return { hasError: true }; }
  componentDidCatch(error, errorInfo) { console.error("NEXUS Component Crash:", error, errorInfo); }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ height: '100%', background: '#0E0E0E', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FF5540', fontFamily: 'var(--mono)', fontSize: '12px' }}>
          [ TACTICAL_OVERLAY_OFFLINE ]
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  const [incidents, setIncidents] = useState([]);
  const [sector, setSector] = useState("Hospitality");
  const [googleMapsApiKey, setGoogleMapsApiKey] = useState(import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "");
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [cctvAnalysis, setCctvAnalysis] = useState("");
  const [isScanning, setIsScanning] = useState(false);

  const speakAlert = (msg) => {
    if (!audioEnabled || !window.speechSynthesis) return;
    const utterance = new SpeechSynthesisUtterance(msg);
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  const scanFeed = () => {
    setIsScanning(true);
    setCctvAnalysis("Processing metadata via Vertex AI Vision...");
    setTimeout(() => {
      setIsScanning(false);
      setCctvAnalysis("🚨 ANOMALY: Unauthorized entry detected in Zone B. Rapid movement pattern identified.");
    }, 2000);
  };

  useEffect(() => {
    const unsubscribe = listenToIncidents((data) => {
      if (data.length > incidents.length) {
        const newInc = data[0];
        if (newInc.classification?.severity >= 4) {
          speakAlert(`Emergency Alert: Level ${newInc.classification.severity} ${newInc.classification.crisisType} reported.`);
        }
      }
      setIncidents(data);
    });
    return () => unsubscribe();
  }, [incidents.length, audioEnabled]);

  const activeIncidents = incidents.filter(i => i.status !== "resolved");
  const criticalCount = activeIncidents.filter(i => (i.classification?.severity >= 4)).length;

  const [crowdData, setCrowdData] = useState({
    density: 40,
    sos: 0,
    timeFactor: 10,
    weather: 0
  });

  const getRiskScore = () => {
    return (crowdData.density * 0.4) + (crowdData.sos * 20 * 0.3) + (crowdData.timeFactor * 0.2) + (crowdData.weather * 10 * 0.1);
  };

  const riskScore = Math.min(Math.round(getRiskScore()), 100);

  useEffect(() => {
    if (riskScore >= 90 && sector === "Crowds") {
      // Simulate auto-trigger
      console.log("⚠️ CRITICAL RISK DETECTED: Auto-escalating...");
    }
  }, [riskScore, sector]);

  const renderCrowdModule = () => (
    <div className="module-content">
      <div className="risk-engine-card">
        <div className="risk-header">
          <h3>Crowd Risk Engine</h3>
          <div className={`risk-meter-big score-${Math.floor(riskScore/20)}`}>
            {riskScore}%
          </div>
        </div>
        
        <div className="sim-controls">
          <div className="control-group">
            <label>Crowd Density ({crowdData.density}%)</label>
            <input type="range" min="0" max="100" value={crowdData.density} 
                   onChange={(e) => setCrowdData({...crowdData, density: parseInt(e.target.value)})}/>
          </div>
          <div className="control-group">
            <label>SOS Reports ({crowdData.sos})</label>
            <input type="range" min="0" max="5" value={crowdData.sos} 
                   onChange={(e) => setCrowdData({...crowdData, sos: parseInt(e.target.value)})}/>
          </div>
          <div className="control-group">
            <label>Time of Day (Night Impact: {crowdData.timeFactor}%)</label>
            <input type="range" min="0" max="100" value={crowdData.timeFactor} 
                   onChange={(e) => setCrowdData({...crowdData, timeFactor: parseInt(e.target.value)})}/>
          </div>
        </div>

        <div className="risk-alerts">
          {riskScore > 70 && <div className="alert-banner orange">⚠️ HIGH DENSITY ALERT — MONITORING ACTIVE</div>}
          {riskScore >= 90 && <div className="alert-banner red pulsing">🚨 EMERGENCY THRESHOLD BREACHED</div>}
        </div>
      </div>
      
      <div className="map-container" style={{ height: '400px' }}>
          <div className="map-mock heatmap">
             <div className="heat-overlay"></div>
             <div className="map-overlay">
               <span>VENUE HEATMAP — SECTOR {sector === 'Crowds' ? 'MAIN STAGE' : 'B'}</span>
             </div>
          </div>
      </div>
    </div>
  );

  const [hazardLevel, setHazardLevel] = useState("Low");
  const [hazardAlert, setHazardAlert] = useState(null);

  const simulateFlood = () => {
    setHazardLevel("EMERGENCY");
    setHazardAlert({
      title: "EXTREME FLOOD WARNING",
      msg: "NEXUS AI detects 95% flood probability in the next 30 mins. Evacuate to higher floors (Zone D) immediately.",
      type: "Natural Disaster"
    });
  };

  const [showReport, setShowReport] = useState(null);

  const generateReport = (incident) => {
    setShowReport({
      data: incident,
      title: `CRISIS COMPLIANCE REPORT: #${incident.id.slice(0, 8)}`,
      sections: [
        { h: "Incident Summary", p: `A ${incident.type} crisis was reported in Zone ${incident.zone || 'A'} Room ${incident.roomNumber}. Total duration: 42 minutes.` },
        { h: "Timeline of Intervention", p: "00:00 — SOS Received  •  00:03 — Gemini Classification (Severity 4)  •  00:05 — Staff Dispatched  •  00:42 — Resolution Confirmed." },
        { h: "NEXUS AI Recommendations", p: "Install additional seismic dampers in West Wing. Expand flood barrier Zone B. Update multilingual evacuation signage." }
      ]
    });
  };

  const renderReportModal = () => (
    <div className="report-modal-overlay">
      <div className="report-card-modal">
        <div className="report-header-modal">
          <h2>📄 {showReport.title}</h2>
          <button className="close-btn" onClick={() => setShowReport(null)}>×</button>
        </div>
        <div className="report-scroll-content">
          {showReport.sections.map((s, i) => (
            <div key={i} className="report-section-modal">
              <h3>{s.h}</h3>
              <p>{s.p}</p>
            </div>
          ))}
          <div className="report-footer-modal">
             <div className="stamp">VERIFIED BY NEXUS AI</div>
             <button className="print-btn" onClick={() => window.print()}>Export to PDF</button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderHospitalityModule = () => (
    <>
      {showReport && renderReportModal()}
      
      <div className="cctv-card">
        <div className="risk-header">
           <h3>👁️ CCTV Intelligence (Vertex AI)</h3>
           <button className="sim-btn" onClick={scanFeed} disabled={isScanning}>
             {isScanning ? 'SCANNING...' : 'SCAN CORRIDOR B'}
           </button>
        </div>
        <div className="cctv-preview">
           {cctvAnalysis || "TAP SCAN TO ANALYZE FEED"}
        </div>
      </div>

      <div className="metrics-grid">
        <div className="metric-card">
          <h4>Active Crisis</h4>
          <div className="value" style={{ color: activeIncidents.length > 0 ? 'var(--primary-container)' : 'inherit' }}>
            {activeIncidents.length}
          </div>
        </div>
        <div className="metric-card">
          <h4>Critical</h4>
          <div className="value">{criticalCount}</div>
        </div>
        <div className="metric-card">
          <h4>Responders</h4>
          <div className="value" style={{ color: 'var(--tertiary)' }}>12</div>
        </div>
      </div>

      <div className="hazard-prediction-bar">
        <div className="hazard-info">
          <span>🌦️ NEXUS HAZARD PREDICTION: <strong>{hazardLevel}</strong></span>
          <button className="sim-btn" onClick={simulateFlood}>Simulate Flood Warning</button>
        </div>
        {hazardAlert && (
          <div className="hazard-alert-banner pulsing-red">
            <strong>{hazardAlert.title}</strong>: {hazardAlert.msg}
          </div>
        )}
      </div>

      <div className="map-container">
        {googleMapsApiKey ? (
          <ErrorBoundary>
            <EvacuationMap incidents={activeIncidents} googleMapsApiKey={googleMapsApiKey} />
          </ErrorBoundary>
        ) : (
          <div className="map-mock">Radar Offline</div>
        )}
      </div>
    </>
  );

  const [nightMode, setNightMode] = useState(false);
  const [students, setStudents] = useState([
    { name: "Aarav Sharma", status: "Safe" },
    { name: "Isha Patel", status: "Unknown" },
    { name: "Ryan D'Souza", status: "Unsafe" },
    { name: "Priya Singh", status: "Safe" },
    { name: "Kevin Wright", status: "Unknown" },
  ]);

  const renderEducationModule = () => (
    <div className="module-content">
      <div className="edu-controls">
         <div className="night-mode-toggle" onClick={() => setNightMode(!nightMode)}>
            <div className={`toggle-icon ${nightMode ? 'active' : ''}`}>🌙</div>
            <span>Hostel Night Mode: <strong>{nightMode ? 'ACTIVE' : 'OFF'}</strong></span>
         </div>
      </div>

      <div className="edu-grid">
         <div className="campus-map">
            <h3>🏢 Campus Architecture</h3>
            <div className="buildings-grid">
               {['Block A', 'Block B', 'Hostel 1', 'Hostel 2', 'Lab Wing', 'Library'].map(b => (
                 <div key={b} className={`building-block ${b === 'Hostel 1' && activeIncidents.length > 0 ? 'danger-blink' : ''}`}>
                   {b}
                 </div>
               ))}
            </div>
         </div>

         <div className="roll-call">
            <h3>👥 Student Roll-Call</h3>
            <div className="student-list">
               {students.map((s, i) => (
                 <div key={i} className="student-row">
                    <span>{s.name}</span>
                    <span className={`status-dot ${s.status.toLowerCase()}`}>{s.status}</span>
                 </div>
               ))}
            </div>
            <div className="roll-summary">
               3 Safe | 1 Unsafe | 1 Unknown
            </div>
         </div>
      </div>
    </div>
  );

  const [simData, setSimData] = useState({ smoke: 10, gas: 150, seismic: 0 });

  const triggerCatastrophe = () => {
    // Manually push a catastrophic event
    console.log("💥 CATASTROPHIC EVENT TRIGGERED FOR DEMO");
  };

  const [expandedId, setExpandedId] = useState(null);

  return (
    <div className="dashboard-container">
      {/* ── Sidebar: Demo Controls ── */}
      <div className="demo-controls-sidebar">
        <h3>🛠️ Demo Controls</h3>
        <div className="control-group">
          <label>Smoke Level: {simData.smoke}%</label>
          <input type="range" value={simData.smoke} onChange={(e) => setSimData({...simData, smoke: e.target.value})} />
        </div>
        <div className="control-group">
          <label>Gas (ppm): {simData.gas}</label>
          <input type="range" min="0" max="1000" value={simData.gas} onChange={(e) => setSimData({...simData, gas: e.target.value})} />
        </div>
        <button className="critical-btn" onClick={triggerCatastrophe}>Trigger Level 5 Crisis</button>
        
        <div className="twilio-config">
           <label>Twilio Phone (Fallback)</label>
           <input type="text" placeholder="+1..." className="config-input" />
        </div>

        <button 
          className={`audio-toggle ${audioEnabled ? 'active' : ''}`}
          onClick={() => setAudioEnabled(!audioEnabled)}
        >
          {audioEnabled ? '🔊' : '🔇'} TTS Alerts: {audioEnabled ? 'ON' : 'OFF'}
        </button>
      </div>

      {/* ── Main Content ── */}
      <div className="dashboard-main">
        {/* ── Header Bar ── */}
        <header className="dashboard-header">
          <div>
            <h1>
              📊 NEXUS COMMAND
              {nightMode && <span className="night-tag">Night Ops</span>}
            </h1>
            <p>Sector Intelligence: <strong>{sector}</strong> • System Online</p>
          </div>
          
          <div className="system-config">
            <input 
              type="password" 
              placeholder="Google Maps API Key" 
              value={googleMapsApiKey}
              onChange={(e) => setGoogleMapsApiKey(e.target.value)}
              className="config-input"
            />
            <div className="sector-switcher">
              {["Hospitality", "Education", "Crowds"].map(s => (
                <button 
                  key={s}
                  className={`sector-btn ${sector === s ? 'active' : ''}`}
                  onClick={() => setSector(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* ── Main Layout: Content + Feed ── */}
        <div className="main-layout">
          {/* Left Column: Module View */}
          <div className="view-column">
            {sector === "Crowds" ? renderCrowdModule() : 
             sector === "Hospitality" ? renderHospitalityModule() : 
             sector === "Education" ? renderEducationModule() : (
              <div className="module-placeholder">Module UI Shell</div>
             )}
          </div>

          {/* Right Column: Live Response Feed */}
          <div className="feed-column">
            <section className="incident-feed">
              <h2>
                Live Response Feed
                <span className="count-badge">{activeIncidents.length}</span>
              </h2>
              {activeIncidents.length === 0 ? (
                <div className="empty-state">System Clear. Standing by.</div>
              ) : (
                <div className="incident-list">
                  {activeIncidents.map((item) => (
                    <div 
                      key={item.id} 
                      className={`incident-card ${expandedId === item.id ? 'expanded' : 'collapsed'}`}
                    >
                      <div className="incident-card-top" onClick={() => setExpandedId(expandedId === item.id ? null : item.id)} style={{ cursor: 'pointer' }}>
                        <div className={`severity-indicator severity-${item.classification?.severity || 1}`}>
                          {item.classification?.severity || "!"}
                        </div>
                        <div className="incident-title-block">
                          <h3>{item.classification?.type || item.type}</h3>
                          <p>Room {item.roomNumber} • Zone {item.zone || 'A'}</p>
                        </div>
                        <div className="card-actions">
                          <button className="report-gen-btn" onClick={(e) => { e.stopPropagation(); generateReport(item); }}>Report</button>
                        </div>
                      </div>

                      {expandedId === item.id && item.classification && (
                        <div className="ai-insights">
                          <div className="ai-insights-header">✨ NEXUS AI Recommendation</div>
                          <div className="action-card">
                            <strong>ACTION:</strong> {item.classification.recommendedAction}
                          </div>
                          
                          <div className="task-list">
                            <label>Staff Checklist:</label>
                            <div className="task-item"><input type="checkbox" readOnly checked /> Alert Floor Security</div>
                            <div className="task-item"><input type="checkbox" /> Verify Containment</div>
                            <div className="task-item"><input type="checkbox" /> Evacuate Neighbors</div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}


export default App;