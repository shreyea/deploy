import React from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { issuesData, issueColors } from '../data/dummyData';
import './IssueMap.css';

const IssueMap = () => {
  // Center of the map (Goa - Panaji coordinates)
  const center = [15.4909, 73.8278];

  return (
    <div className="map-section">
      <h2 className="section-title">Issue Heat Map - Goa Region</h2>
      <div className="map-container">
        <MapContainer
          center={center}
          zoom={11}
          style={{ height: '100%', width: '100%', borderRadius: '8px' }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          
          {issuesData.map((issue) => (
            <CircleMarker
              key={issue.id}
              center={[issue.lat, issue.lng]}
              radius={issue.severity === 'critical' ? 12 : issue.severity === 'high' ? 10 : 8}
              pathOptions={{
                color: issueColors[issue.type],
                fillColor: issueColors[issue.type],
                fillOpacity: issue.severity === 'critical' ? 0.8 : 0.6,
                weight: issue.severity === 'critical' ? 3 : 2,
              }}
            >
              <Popup>
                <div className="popup-content">
                  <h3 style={{ 
                    color: issueColors[issue.type], 
                    margin: '0 0 10px 0',
                    fontSize: '16px',
                    fontWeight: 'bold'
                  }}>
                    {issue.type}
                  </h3>
                  <p style={{ margin: '5px 0' }}>
                    <strong>📍 Location:</strong> {issue.location || 'N/A'}
                  </p>
                  <p style={{ margin: '5px 0' }}>
                    <strong>📊 Status:</strong> 
                    <span style={{ 
                      textTransform: 'capitalize',
                      color: issue.status === 'critical' ? '#dc3545' : 
                             issue.status === 'resolved' ? '#28a745' : '#ffc107',
                      fontWeight: 'bold',
                      marginLeft: '5px'
                    }}>
                      {issue.status}
                    </span>
                  </p>
                  <p style={{ margin: '5px 0' }}>
                    <strong>📅 Date:</strong> {new Date(issue.date).toLocaleDateString('en-IN')}
                  </p>
                  <p style={{ margin: '5px 0' }}>
                    <strong>⚠️ Severity:</strong> 
                    <span style={{ 
                      textTransform: 'uppercase',
                      color: issue.severity === 'critical' ? '#dc3545' : 
                             issue.severity === 'high' ? '#fd7e14' : 
                             issue.severity === 'medium' ? '#ffc107' : '#28a745',
                      fontWeight: 'bold',
                      marginLeft: '5px'
                    }}>
                      {issue.severity}
                    </span>
                  </p>
                  <p style={{ margin: '8px 0 0 0', fontSize: '11px', color: '#6c757d' }}>
                    Coordinates: {issue.lat.toFixed(4)}, {issue.lng.toFixed(4)}
                  </p>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>
      
      <div className="map-legend">
        <h3>Issue Types</h3>
        <div className="legend-items">
          {Object.entries(issueColors).map(([type, color]) => (
            <div key={type} className="legend-item">
              <span className="legend-color" style={{ backgroundColor: color }}></span>
              <span className="legend-label">{type}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default IssueMap;
