import React, { useEffect, useRef, useState } from 'react';
import { Loader } from '@googlemaps/js-api-loader';

/**
 * NEXUS Guest Evacuation Map
 * Shows safe zones and navigation routes for guests during an emergency.
 */
const EvacuationMap = ({ userLocation, safeZones = [], incidentLocation, googleMapsApiKey }) => {
  const mapRef = useRef(null);
  const [loadError, setLoadError] = useState(null);
  const [map, setMap] = useState(null);
  const directionsServiceRef = useRef(null);
  const directionsRendererRef = useRef(null);

  useEffect(() => {
    if (!googleMapsApiKey) {
      setLoadError("API Key Missing");
      return;
    }

    if (!mapRef.current) return;

    const loader = new Loader({
      apiKey: googleMapsApiKey,
      version: 'weekly',
      libraries: ['places', 'geometry']
    });

    loader.load().then(() => {
      setTimeout(() => {
        if (!mapRef.current) return;
        
        try {
          const google = window.google;
          if (!google || !google.maps) throw new Error("Google Maps not loaded");

          const mapInstance = new google.maps.Map(mapRef.current, {
            center: userLocation || { lat: 28.6139, lng: 77.2090 },
            zoom: 18,
            mapTypeId: 'roadmap',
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

          setMap(mapInstance);
          directionsServiceRef.current = new google.maps.DirectionsService();
          directionsRendererRef.current = new google.maps.DirectionsRenderer({
            map: mapInstance,
            suppressMarkers: true,
            polylineOptions: {
              strokeColor: "#FF5540",
              strokeWeight: 6,
              strokeOpacity: 0.8
            }
          });

          // Add User Location Marker
          if (userLocation) {
            new google.maps.Marker({
              position: userLocation,
              map: mapInstance,
              title: "You",
              icon: {
                path: google.maps.SymbolPath.CIRCLE,
                scale: 8,
                fillColor: "#4099FF",
                fillOpacity: 1,
                strokeColor: "#FFFFFF",
                strokeWeight: 2,
              }
            });
          }

          // Add Safe Zone Markers
          safeZones.forEach(zone => {
            const marker = new google.maps.Marker({
              position: zone.location,
              map: mapInstance,
              title: zone.name,
              icon: {
                path: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z',
                fillColor: "#40FF88",
                fillOpacity: 1,
                strokeWeight: 0,
                scale: 2,
                anchor: new google.maps.Point(12, 24)
              }
            });

            // If user clicks a safe zone, show route
            marker.addListener('click', () => {
                showRoute(userLocation, zone.location);
            });
          });

          // Show initial route to nearest safe zone if possible
          if (userLocation && safeZones.length > 0) {
            showRoute(userLocation, safeZones[0].location);
          }

        } catch (err) {
          console.error("Map Init Failed:", err);
          setLoadError(err.message);
        }
      }, 100);
    }).catch(e => {
      setLoadError("Check connection.");
    });
  }, [googleMapsApiKey, userLocation]);

  const showRoute = (origin, destination) => {
    if (!directionsServiceRef.current || !directionsRendererRef.current) return;

    directionsServiceRef.current.route(
      {
        origin: origin,
        destination: destination,
        travelMode: window.google.maps.TravelMode.WALKING,
      },
      (result, status) => {
        if (status === window.google.maps.DirectionsStatus.OK) {
          directionsRendererRef.current.setDirections(result);
        } else {
          console.error("Directions Failed:", status);
        }
      }
    );
  };

  if (loadError) {
    return (
      <div className="map-fallback">
        <div className="radar-grid" />
        <div className="radar-sweep" />
        <div className="fallback-text">
          <p>[ RADAR_ACTIVE ]</p>
          <small>GPS Signal Weak - Follow Physical Signs</small>
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={mapRef} 
      className="pwa-map-surface"
      style={{ width: '100%', height: '100%', borderRadius: '16px', overflow: 'hidden' }} 
    />
  );
};

export default EvacuationMap;
