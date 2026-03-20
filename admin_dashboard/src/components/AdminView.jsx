import React, { useState } from 'react';
import { Plus, Edit, Package, MapPin, Search, Save, Settings, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ContactManager from './ContactManager';

const AdminView = ({ shipments, addShipment, updateShipment }) => {
  const [activeTab, setActiveTab] = useState('shipments');
  const [isAdding, setIsAdding] = useState(false);
  const [editingShipment, setEditingShipment] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Form states
  const [formData, setFormData] = useState({
    id: 'EXP-' + Math.floor(100000 + Math.random() * 900000),
    sender: '',
    recipient: '',
    origin: '',
    destination: '',
    status: 'Registered',
    lat: '',
    lng: '',
    locationName: ''
  });

  const filteredShipments = shipments.filter(s => 
    s.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.recipient.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const newShipment = {
      id: formData.id,
      sender: formData.sender,
      recipient: formData.recipient,
      origin: formData.origin,
      destination: formData.destination,
      status: formData.status,
      currentLocation: { 
        lat: parseFloat(formData.lat) || 0, 
        lng: parseFloat(formData.lng) || 0, 
        name: formData.locationName 
      }
    };
    
    if (editingShipment) {
      updateShipment({
        ...newShipment,
        history: [
            ...editingShipment.history,
            { date: new Date().toLocaleString(), status: formData.status, location: formData.locationName }
        ]
      });
    } else {
      addShipment(newShipment);
    }
    
    setIsAdding(false);
    setEditingShipment(null);
    setFormData({
      id: 'EXP-' + Math.floor(100000 + Math.random() * 900000),
      sender: '',
      recipient: '',
      origin: '',
      destination: '',
      status: 'Registered',
      lat: '',
      lng: '',
      locationName: ''
    });
  };

  const startEdit = (shipment) => {
    setEditingShipment(shipment);
    setFormData({
      id: shipment.id,
      sender: shipment.sender,
      recipient: shipment.recipient,
      origin: shipment.origin,
      destination: shipment.destination,
      status: shipment.status,
      lat: shipment.currentLocation.lat,
      lng: shipment.currentLocation.lng,
      locationName: shipment.currentLocation.name
    });
    setIsAdding(true);
  };

  return (
    <div className="admin-container">
      <header className="admin-header">
        <div className="header-info">
          <h1>Admin Dashboard</h1>
          <p>Deliveries Oversight & Real-time Management</p>
        </div>
        <button 
            className="btn btn-primary" 
            onClick={() => {
                setIsAdding(true);
                setEditingShipment(null);
            }}
        >
          <Plus size={20} /> New Shipment
        </button>
      </header>

      <div className="admin-tabs glass-card">
        <div className="tab-buttons">
          <button 
            className={`tab-btn ${activeTab === 'shipments' ? 'active' : ''}`}
            onClick={() => setActiveTab('shipments')}
          >
            <Package size={20} /> Shipments
          </button>
          <button 
            className={`tab-btn ${activeTab === 'contacts' ? 'active' : ''}`}
            onClick={() => setActiveTab('contacts')}
          >
            <Settings size={20} /> Contact Management
          </button>
        </div>
      </div>

      {activeTab === 'shipments' && (
        <>
          <section className="admin-controls">
            <div className="search-bar glass-card">
              <Search size={20} />
              <input 
                type="text" 
                placeholder="Search by ID, Customer..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </section>

          <AnimatePresence>
            {isAdding && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="glass-card form-overlay"
              >
                <form onSubmit={handleSubmit} className="admin-form">
                  <h3>{editingShipment ? 'Update Shipment Details' : 'Register New Package'}</h3>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Shipment ID</label>
                      <input type="text" className="input-field" value={formData.id} readOnly />
                    </div>
                    <div className="form-group">
                      <label>Status</label>
                      <select 
                        className="input-field select-field"
                        value={formData.status}
                        onChange={(e) => setFormData({...formData, status: e.target.value})}
                      >
                        <option>Registered</option>
                        <option>Picked Up</option>
                        <option>Sorting</option>
                        <option>In Transit</option>
                        <option>Out for Delivery</option>
                        <option>Delivered</option>
                        <option>Hold</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Sender</label>
                      <input 
                        type="text" 
                        className="input-field" 
                        placeholder="Sender name"
                        value={formData.sender}
                        onChange={(e) => setFormData({...formData, sender: e.target.value})}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Recipient</label>
                      <input 
                        type="text" 
                        className="input-field" 
                        placeholder="Recipient name"
                        value={formData.recipient}
                        onChange={(e) => setFormData({...formData, recipient: e.target.value})}
                        required
                      />
                    </div>
                  </div>

                  <div className="location-section">
                    <h4><MapPin size={18} /> Location Metadata</h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>Location Name</label>
                        <input 
                          type="text" 
                          className="input-field" 
                          placeholder="e.g. London Hub"
                          value={formData.locationName}
                          onChange={(e) => setFormData({...formData, locationName: e.target.value})}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>Lat</label>
                        <input type="text" className="input-field" placeholder="0.0" value={formData.lat} onChange={(e) => setFormData({...formData, lat: e.target.value})} />
                      </div>
                      <div className="form-group">
                        <label>Lng</label>
                        <input type="text" className="input-field" placeholder="0.0" value={formData.lng} onChange={(e) => setFormData({...formData, lng: e.target.value})} />
                      </div>
                    </div>
                  </div>

                  <div className="form-actions">
                    <button type="button" className="btn btn-secondary" onClick={() => setIsAdding(false)}>Cancel</button>
                    <button type="submit" className="btn btn-primary">
                        <Save size={18} /> Confirm Changes
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="shipment-list-view glass-card">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Status</th>
                  <th>Customers</th>
                  <th>Last Update</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredShipments.map((s) => (
                  <tr key={s.id}>
                    <td className="shipment-id">
                      <Package size={16} /> {s.id}
                    </td>
                    <td>
                      <span className={`status-pill ${s.status.replace(/\s+/g, '-').toLowerCase()}`}>
                        {s.status}
                      </span>
                    </td>
                    <td>
                      <div className="customer-info">
                        <strong>{s.sender}</strong>
                        <span>→ {s.recipient}</span>
                      </div>
                    </td>
                    <td>
                      <div className="last-location">
                        <MapPin size={14} /> {s.currentLocation.name}
                      </div>
                    </td>
                    <td>
                      <button className="icon-btn edit-btn" onClick={() => startEdit(s)}>
                        <Edit size={16} /> Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {activeTab === 'contacts' && (
        <ContactManager />
      )}
    </div>
  );
};

export default AdminView;
