import React, { useEffect, useRef, useState } from 'react';
import { Loader } from '@googlemaps/js-api-loader';

/**
 * NEXUS Evacuation Map Component — Defensive Version
 */
const EvacuationMap = ({ incidents = [], googleMapsApiKey }) => {
  const mapRef = useRef(null);
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    // 1. Initial validation
    if (!googleMapsApiKey) {
      setLoadError("API Key Missing");
      return;
    }

    if (!mapRef.current) return;

    // 2. Initialize Loader
    const loader = new Loader({
      apiKey: googleMapsApiKey,
      version: 'weekly',
      libraries: ['places']
    });

    // 3. Load API
    loader.load().then(() => {
      // Small delay to ensure global namespace is populated in all browsers
      setTimeout(() => {
        if (!mapRef.current) return;
        
        try {
          if (!window.google || !window.google.maps) {
            throw new Error("Google Maps namespace not found after load.");
          }

          const google = window.google;
          const map = new google.maps.Map(mapRef.current, {
            center: { lat: 28.6139, lng: 77.2090 },
            zoom: 17,
            styles: [
              { "elementType": "geometry", "stylers": [{ "color": "#0E0E0E" }] },
              { "elementType": "labels.text.stroke", "stylers": [{ "color": "#131313" }] },
              { "elementType": "labels.text.fill", "stylers": [{ "color": "#603E39" }] },
              { "featureType": "road", "elementType": "geometry", "stylers": [{ "color": "#201F1F" }] },
              { "featureType": "road", "elementType": "labels.text.fill", "stylers": [{ "color": "#EBBBB4" }] },
              { "featureType": "water", "elementType": "geometry", "stylers": [{ "color": "#131313" }] },
              { "featureType": "poi", "elementType": "geometry", "stylers": [{ "color": "#1C1B1B" }] },
              { "featureType": "poi", "elementType": "labels.text.fill", "stylers": [{ "color": "#B18780" }] },
              { "featureType": "transit", "elementType": "geometry", "stylers": [{ "color": "#2A2A2A" }] },
            ],
            disableDefaultUI: true
          });

          // Add Markers
          incidents.forEach(inc => {
            if (inc.status !== 'resolved') {
              new google.maps.Marker({
                position: { 
                  lat: 28.6139 + (Math.random() - 0.5) * 0.002, 
                  lng: 77.2090 + (Math.random() - 0.5) * 0.002 
                },
                map,
                title: `INCIDENT: ${inc.type}`,
                icon: {
                  path: google.maps.SymbolPath.CIRCLE,
                  scale: 10,
                  fillColor: "#FF5540",
                  fillOpacity: 0.9,
                  strokeWeight: 0
                }
              });
            }
          });
        } catch (err) {
          console.error("Map Init Failed:", err);
          setLoadError(err.message);
        }
      }, 100);
    }).catch(e => {
      console.error("Loader Error:", e);
      setLoadError("Check your internet connection or API Key.");
    });
  }, [googleMapsApiKey, incidents]);

  if (loadError) {
    return (
      <div style={{ 
        width: '100%', 
        height: '100%', 
        background: '#0E0E0E', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Tactical Radar Background */}
        <div className="radar-grid" style={{
          position: 'absolute',
          width: '800px',
          height: '800px',
          border: '1px solid rgba(255, 85, 64, 0.1)',
          borderRadius: '50%',
          background: 'repeating-radial-gradient(circle, transparent, transparent 40px, rgba(255, 85, 64, 0.05) 41px)'
        }} />
        
        <div className="radar-sweep" style={{
          position: 'absolute',
          width: '400px',
          height: '400px',
          background: 'conic-gradient(from 0deg, transparent 0%, rgba(255, 85, 64, 0.1) 100%)',
          borderRadius: '50%',
          animation: 'sweep 4s linear infinite',
          transformOrigin: 'center'
        }} />

        <div style={{ zIndex: 10, textAlign: 'center' }}>
          <div style={{ 
            fontFamily: 'var(--mono)', 
            fontSize: '10px', 
            letterSpacing: '0.2em', 
            color: 'var(--primary-container)',
            marginBottom: '8px'
          }}>
            [ OFFLINE_MODE / RADAR_ACTIVE ]
          </div>
          <div style={{ color: '#666', fontSize: '11px', textTransform: 'uppercase' }}>
            NEXUS Tactical Overlay (Maps API Limited)
          </div>
        </div>

        {/* Dynamic Incident Markers on Radar */}
        {incidents.map((inc, i) => (
          <div key={i} style={{
            position: 'absolute',
            left: `${50 + (Math.sin(i * 1.5) * 30)}%`,
            top: `${50 + (Math.cos(i * 1.5) * 30)}%`,
            width: '8px',
            height: '8px',
            background: 'var(--primary-container)',
            boxShadow: '0 0 15px var(--primary-container)',
            animation: 'pulseMarker 2s infinite'
          }} />
        ))}

        <style>{`
          @keyframes sweep {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes pulseMarker {
            0% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.5); opacity: 0.5; }
            100% { transform: scale(1); opacity: 1; }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div 
      ref={mapRef} 
      style={{ width: '100%', height: '100%', background: '#0E0E0E' }} 
    />
  );
};

export default EvacuationMap;
