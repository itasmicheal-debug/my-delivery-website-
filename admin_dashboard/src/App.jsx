import React, { useState, useEffect } from 'react';
import './index.css';
import AdminView from './components/AdminView';
import { Package, ShieldCheck, RefreshCw } from 'lucide-react';

const initialShipments = [
  {
    id: 'EXP-847291',
    sender: 'John Doe',
    recipient: 'Alice Smith',
    status: 'In Transit',
    origin: 'New York, NY',
    destination: 'Los Angeles, CA',
    currentLocation: { lat: 39.8283, lng: -98.5795, name: 'Kansas City (Hub)' },
    history: [
      { date: '2025-03-18 09:00', status: 'Package Picked Up', location: 'New York, NY' },
      { date: '2025-03-19 14:30', status: 'Departed Sorting Facility', location: 'New Jersey' },
      { date: '2025-03-20 08:00', status: 'In Transit', location: 'Kansas City (Hub)' },
    ]
  }
];

function App() {
  const [shipments, setShipments] = useState(() => {
    const saved = localStorage.getItem('shipments_data');
    return saved ? JSON.parse(saved) : initialShipments;
  });

  useEffect(() => {
    localStorage.setItem('shipments_data', JSON.stringify(shipments));
  }, [shipments]);

  const addShipment = (newShipment) => {
    const updated = [...shipments, { 
      ...newShipment, 
      history: [{ 
        date: new Date().toLocaleString(), 
        status: 'Registered', 
        location: newShipment.origin 
      }] 
    }];
    setShipments(updated);
  };

  const updateShipment = (updated) => {
    const newList = shipments.map(s => s.id === updated.id ? updated : s);
    setShipments(newList);
  };

  return (
    <div className="App">
      <nav className="glass-card main-nav">
        <div className="container nav-content">
          <div className="logo flex-center">
            <ShieldCheck size={32} color="var(--primary)" />
            <span>EXPRESS<span>ADMIN</span></span>
          </div>
          <div className="nav-info">
            <div className="status-indicator">
              <RefreshCw size={14} className="spin" /> Connected to Database
            </div>
          </div>
        </div>
      </nav>

      <main className="container main-content">
        <AdminView 
          shipments={shipments} 
          addShipment={addShipment} 
          updateShipment={updateShipment} 
        />
      </main>

      <footer className="container footer">
        <p>&copy; 2025 Express Delivery Admin Systems v1.0</p>
      </footer>

      <style>{`
        .App { min-height: 100vh; display: flex; flex-direction: column; background: #f5f5f5; }
        .main-nav { position: sticky; top: 0; z-index: 100; margin-bottom: 40px; border-bottom: 4px solid var(--accent); background: var(--primary); padding: 0 20px; color: white; }
        .nav-content { display: flex; justify-content: space-between; align-items: center; height: 80px; max-width: 1200px; margin: 0 auto; width: 100%; }
        .logo { font-size: 1.5rem; font-weight: 800; gap: 10px; cursor: pointer; }
        .logo span span { color: var(--accent); }
        .status-indicator { display: flex; align-items: center; gap: 8px; font-size: 0.8rem; color: #4ade80; background: rgba(255, 255, 255, 0.1); padding: 6px 12px; border-radius: 4px; }
        
        .main-content { flex: 1; padding-bottom: 60px; max-width: 1200px; margin: 0 auto; width: 100%; }
        .admin-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 40px; background: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.05); }
        .admin-header h1 { color: var(--primary); }
        
        .search-bar { background: white; padding: 15px 25px; border-radius: 8px; margin-bottom: 24px; display: flex; align-items: center; gap: 15px; border: 1px solid #ddd; }
        .search-bar input { border: none; outline: none; width: 100%; font-size: 1rem; }
        
        .admin-table-container { background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,0.05); }
        .admin-table { width: 100%; border-collapse: collapse; }
        .admin-table th { background: #eee; padding: 15px 20px; text-align: left; color: #666; font-size: 0.85rem; text-transform: uppercase; }
        .admin-table td { padding: 20px; border-bottom: 1px solid #eee; }
        
        .status-pill { padding: 5px 12px; border-radius: 4px; font-size: 0.75rem; font-weight: 700; }
        .status-pill.registered { background: #e5e7eb; color: #4b5563; }
        .status-pill.in-transit { background: #dbeafe; color: #2563eb; }
        .status-pill.delivered { background: #dcfce7; color: #166534; }
        
        .form-overlay { background: white; padding: 40px; border-radius: 8px; border-top: 5px solid var(--accent); margin-bottom: 40px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
        .input-field { width: 100%; padding: 12px 15px; border: 1px solid #ddd; border-radius: 4px; margin-top: 5px; }
        .btn-primary { background: var(--primary); color: white; padding: 12px 25px; border-radius: 4px; font-weight: bold; border: none; cursor: pointer; }
        .btn-primary:hover { background: var(--primary-hover); }
        .btn-secondary { background: #eee; padding: 12px 25px; border-radius: 4px; border: none; cursor: pointer; margin-right: 10px; }
        
        /* Dropdown Fix */
        .select-field { background-color: white !important; color: #333 !important; }
      `}</style>
    </div>
  );
}

export default App;
