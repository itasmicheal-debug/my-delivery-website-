const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// In-memory shipment data (replaces localStorage for cross-tab sync)
let shipments = [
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

// Routes
app.get('/api/shipments', (req, res) => {
  res.json(shipments);
});

app.post('/api/shipments', (req, res) => {
  const newShipment = req.body;
  shipments.push(newShipment);
  res.status(201).json(newShipment);
});

app.put('/api/shipments/:id', (req, res) => {
  const { id } = req.params;
  const updatedShipment = req.body;
  shipments = shipments.map(s => s.id === id ? updatedShipment : s);
  res.json(updatedShipment);
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
