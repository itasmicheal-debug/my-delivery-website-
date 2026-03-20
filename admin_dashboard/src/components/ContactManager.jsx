import React, { useState, useEffect } from 'react';
import { Edit, Save, X, Mail, Phone, MapPin, Globe, Building } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ContactManager = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [contactData, setContactData] = useState({
    email: 'support@swiftexpress.com',
    phone: '+1 (555) 123-4567',
    address: '123 Delivery Lane, Logistics City, LC 12345',
    website: 'www.swiftexpress.com',
    businessName: 'Swift Express Delivery'
  });

  const [formData, setFormData] = useState(contactData);

  useEffect(() => {
    // Load contact data from localStorage or use defaults
    const saved = localStorage.getItem('contact_data');
    if (saved) {
      setContactData(JSON.parse(saved));
      setFormData(JSON.parse(saved));
    }
  }, []);

  const handleEdit = () => {
    setFormData(contactData);
    setIsEditing(true);
  };

  const handleSave = () => {
    setContactData(formData);
    localStorage.setItem('contact_data', JSON.stringify(formData));
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(contactData);
    setIsEditing(false);
  };

  const handleChange = (field, value) => {
    setFormData({...formData, [field]: value});
  };

  return (
    <div className="contact-manager">
      <div className="contact-header">
        <div className="header-info">
          <h2><Building size={28} /> Contact Information Manager</h2>
          <p>Update and manage your business contact details</p>
        </div>
        {!isEditing && (
          <button className="btn btn-primary" onClick={handleEdit}>
            <Edit size={20} /> Edit Contact Details
          </button>
        )}
      </div>

      <AnimatePresence>
        {isEditing && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass-card contact-form-overlay"
          >
            <form onSubmit={(e) => { e.preventDefault(); handleSave(); }} className="contact-form">
              <h3>Edit Contact Information</h3>
              
              <div className="form-grid">
                <div className="form-group">
                  <label><Building size={16} /> Business Name</label>
                  <input 
                    type="text" 
                    className="input-field"
                    value={formData.businessName}
                    onChange={(e) => handleChange('businessName', e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label><Mail size={16} /> Email Address</label>
                  <input 
                    type="email" 
                    className="input-field"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label><Phone size={16} /> Phone Number</label>
                  <input 
                    type="tel" 
                    className="input-field"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label><Globe size={16} /> Website</label>
                  <input 
                    type="url" 
                    className="input-field"
                    value={formData.website}
                    onChange={(e) => handleChange('website', e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group full-width">
                <label><MapPin size={16} /> Business Address</label>
                <textarea 
                  className="input-field"
                  rows="3"
                  value={formData.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  required
                />
              </div>

              <div className="form-actions">
                <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                  <X size={18} /> Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  <Save size={18} /> Save Changes
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="contact-display glass-card">
        <h3>Current Contact Information</h3>
        <div className="contact-grid">
          <div className="contact-item">
            <div className="contact-icon">
              <Building size={24} />
            </div>
            <div className="contact-content">
              <span className="contact-label">Business Name</span>
              <span className="contact-value">{contactData.businessName}</span>
            </div>
          </div>
          
          <div className="contact-item">
            <div className="contact-icon">
              <Mail size={24} />
            </div>
            <div className="contact-content">
              <span className="contact-label">Email</span>
              <span className="contact-value">{contactData.email}</span>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">
              <Phone size={24} />
            </div>
            <div className="contact-content">
              <span className="contact-label">Phone</span>
              <span className="contact-value">{contactData.phone}</span>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">
              <MapPin size={24} />
            </div>
            <div className="contact-content">
              <span className="contact-label">Address</span>
              <span className="contact-value">{contactData.address}</span>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">
              <Globe size={24} />
            </div>
            <div className="contact-content">
              <span className="contact-label">Website</span>
              <span className="contact-value">{contactData.website}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactManager;