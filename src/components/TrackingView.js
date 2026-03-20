import React, { useState, useEffect } from 'react';
import { Search, MapPin, Package, Clock, ArrowRight } from 'lucide-react';
import ShipmentMap from './ShipmentMap';
import StatusTimeline from './StatusTimeline';
import { motion, AnimatePresence } from 'framer-motion';

const TrackingView = ({ shipments, externalSearchId }) => {
  const [searchId, setSearchId] = useState('');
  const [activeShipment, setActiveShipment] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (externalSearchId) {
        handleSearch(externalSearchId);
    }
  }, [externalSearchId]);

  const handleSearch = (id = searchId) => {
    const found = shipments.find(s => s.id.toUpperCase() === id.toUpperCase());
    if (found) {
      setActiveShipment(found);
      setError('');
    } else {
      setActiveShipment(null);
      setError('Shipment not found. Please check your tracking number.');
    }
  };

  return (
    <div className="tracking-container">
      {!activeShipment && (
        <div className="empty-search-state" style={{ textAlign: 'center', padding: '100px 0', background: 'white', borderRadius: '8px' }}>
            <Package size={64} color="#ccc" style={{ marginBottom: '20px' }} />
            <h2 style={{ color: '#666' }}>Enter your tracking number above to see details</h2>
            <p style={{ color: '#999' }}>Real-time updates for your shipments</p>
        </div>
      )}

      {error && <div className="error-box" style={{ background: '#fee2e2', color: '#dc2626', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>{error}</div>}

      <AnimatePresence>
        {activeShipment && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="shipment-details"
            style={{ background: 'white', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}
          >
            <div className="details-header" style={{ borderBottom: '1px solid #eee', paddingBottom: '20px', marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h2 style={{ color: 'var(--primary)', marginBottom: '5px' }}>Tracking Details</h2>
                    <span style={{ color: '#999', fontSize: '1.2rem' }}>ID: {activeShipment.id}</span>
                </div>
                <div className="status-badge" style={{ background: 'var(--primary)', color: 'white', padding: '10px 20px', borderRadius: '30px', fontWeight: 'bold' }}>
                    {activeShipment.status}
                </div>
            </div>

            <div className="details-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
              <div className="info-column">
                <div className="location-info" style={{ marginBottom: '40px' }}>
                   <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <div className="loc">
                            <p style={{ color: '#999', fontSize: '0.8rem', textTransform: 'uppercase' }}>Origin</p>
                            <h3 style={{ fontSize: '1.2rem' }}>{activeShipment.origin}</h3>
                        </div>
                        <ArrowRight color="var(--primary)" />
                        <div className="loc" style={{ textAlign: 'right' }}>
                            <p style={{ color: '#999', fontSize: '0.8rem', textTransform: 'uppercase' }}>Destination</p>
                            <h3 style={{ fontSize: '1.2rem' }}>{activeShipment.destination}</h3>
                        </div>
                   </div>
                </div>

                <div className="timeline-section">
                    <h4 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}><Clock size={18} /> Shipment Progress</h4>
                    <StatusTimeline history={activeShipment.history} />
                </div>
              </div>

              <div className="map-column">
                 <div className="map-wrapper" style={{ height: '400px', borderRadius: '12px', overflow: 'hidden', border: '1px solid #eee' }}>
                    <ShipmentMap location={activeShipment.currentLocation} />
                 </div>
                 <div className="current-loc" style={{ marginTop: '20px', display: 'flex', alignItems: 'center', gap: '10px', color: '#666' }}>
                    <MapPin size={18} color="var(--accent)" />
                    <span>Current: <strong>{activeShipment.currentLocation.name}</strong></span>
                 </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TrackingView;
