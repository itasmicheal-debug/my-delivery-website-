import React, { useState, useEffect } from 'react';
import './App.css';
import TrackingView from './components/TrackingView';
import { Package, Search, Calculator, Send, Menu, X, Truck, Globe, Shield, Clock } from 'lucide-react';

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
  const [shipments, setShipments] = useState([]);
  const [trackingId, setTrackingId] = useState('');
  const [activeTab, setActiveTab] = useState('track');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    fetchShipments();
    const interval = setInterval(fetchShipments, 3000); // Polling for live updates
    return () => clearInterval(interval);
  }, []);

  const fetchShipments = async () => {
    try {
        const res = await fetch('http://localhost:5000/api/shipments');
        const data = await res.json();
        setShipments(data);
    } catch (err) {
        console.error('API Error:', err);
    }
  };

  const handleTrack = () => {
    if (trackingId.trim()) {
      // Trigger tracking in TrackingView component
      // The TrackingView component will handle the actual search
    }
  };

  return (
    <div className="App">
      <nav className="main-nav">
        <div className="nav-container">
          <div className="logo-container">
            <div className="logo-text">
              Swift<span className="logo-express">Express</span>
            </div>
            <div className="logo-subtext">Delivery</div>
          </div>
          
          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#tracking">Track</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
          
          <div className="nav-actions">
            <button className="track-btn">Track Package</button>
            <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
          
          {mobileMenuOpen && (
            <div className="mobile-menu">
              <a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a>
              <a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
              <a href="#tracking" onClick={() => setMobileMenuOpen(false)}>Track</a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
              <button className="track-btn-mobile" onClick={() => setMobileMenuOpen(false)}>Track Package</button>
            </div>
          )}
        </div>
      </nav>

      <header className="hero-section" id="home">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">Swift Express Delivery</h1>
              <p className="hero-subtitle">Fast, Reliable, and Secure Package Delivery Worldwide</p>
              <div className="hero-features">
                <div className="feature-item">
                  <Truck size={20} />
                  <span>Same Day Delivery</span>
                </div>
                <div className="feature-item">
                  <Globe size={20} />
                  <span>Global Coverage</span>
                </div>
                <div className="feature-item">
                  <Shield size={20} />
                  <span>100% Secure</span>
                </div>
                <div className="feature-item">
                  <Clock size={20} />
                  <span>Real-time Tracking</span>
                </div>
              </div>
            </div>
            
            <div className="hero-image">
              <div className="hero-background-image"></div>
            </div>
          </div>
          
          <div className="tracking-section">
            <div className="tracking-container">
              <div className="tracking-tabs">
                <button 
                  className={`tab-btn ${activeTab === 'rate' ? 'active' : ''}`}
                  onClick={() => setActiveTab('rate')}
                >
                  <Calculator size={20} />
                  RATE & TRANSIT TIMES
                </button>
                <button 
                  className={`tab-btn ${activeTab === 'track' ? 'active' : ''}`}
                  onClick={() => setActiveTab('track')}
                >
                  <Search size={20} />
                  TRACK PACKAGE
                </button>
                <button 
                  className={`tab-btn ${activeTab === 'ship' ? 'active' : ''}`}
                  onClick={() => setActiveTab('ship')}
                >
                  <Send size={20} />
                  SHIP NOW
                </button>
              </div>

              <div className="tracking-input-group">
                <input 
                  type="text" 
                  className="tracking-input" 
                  placeholder="Enter tracking number..."
                  value={trackingId}
                  onChange={(e) => setTrackingId(e.target.value)}
                />
                <button className="tracking-search-btn" onClick={handleTrack}>TRACK</button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="services-section" id="services">
          <div className="container">
            <h2 className="section-title">Our Services</h2>
            <div className="services-hero-image">
              <img 
                src="/WhatsApp Image 2026-03-20 at 2.39.22 PM.jpeg" 
                alt="Swift Express Delivery Operations" 
                className="services-main-image"
              />
              <div className="services-content-overlay">
                <div className="services-grid-overlay">
                  <div className="service-card-overlay">
                    <div className="service-icon-overlay">📦</div>
                    <h3>Express Delivery</h3>
                    <p>Get your packages delivered within 24 hours to any destination.</p>
                  </div>
                  <div className="service-card-overlay">
                    <div className="service-icon-overlay">✈️</div>
                    <h3>International Shipping</h3>
                    <p>Seamless delivery to over 200 countries worldwide.</p>
                  </div>
                  <div className="service-card-overlay">
                    <div className="service-icon-overlay">🔒</div>
                    <h3>Secure Handling</h3>
                    <p>Advanced security measures to protect your valuable items.</p>
                  </div>
                  <div className="service-card-overlay">
                    <div className="service-icon-overlay">📱</div>
                    <h3>Real-time Tracking</h3>
                    <p>Monitor your shipment every step of the way with live updates.</p>
                  </div>
                </div>
                <div className="services-stats-overlay">
                  <div className="stat-box">
                    <span className="stat-number">15M+</span>
                    <span className="stat-label">Packages Delivered</span>
                  </div>
                  <div className="stat-box">
                    <span className="stat-number">200+</span>
                    <span className="stat-label">Countries Served</span>
                  </div>
                  <div className="stat-box">
                    <span className="stat-number">99.9%</span>
                    <span className="stat-label">Success Rate</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="tracking-section-full">
          <div className="container">
            <TrackingView shipments={shipments} externalSearchId={trackingId} />
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="container">
            <div className="about-content">
              <div className="about-text">
                <h2 className="section-title">About Swift Express</h2>
                <p>Swift Express Delivery is a leading logistics company dedicated to providing fast, reliable, and secure package delivery services worldwide. With over 15 years of experience in the industry, we have built a reputation for excellence and customer satisfaction.</p>
                <div className="about-stats">
                  <div className="stat-item">
                    <span className="stat-number">10M+</span>
                    <span className="stat-label">Packages Delivered</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">200+</span>
                    <span className="stat-label">Countries Served</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">99.9%</span>
                    <span className="stat-label">On-time Delivery</span>
                  </div>
                </div>
              </div>
              <div className="about-image">
                <div className="stats-circle">
                  <div className="circle-inner">
                    <span>Trusted by</span>
                    <span className="big-number">5000+</span>
                    <span>Businesses</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container">
            <h2 className="section-title">Get In Touch</h2>
            <div className="contact-content">
              <div className="contact-info">
                <div className="contact-item">
                  <span className="contact-label">Email</span>
                  <span className="contact-value">support@swiftexpress.com</span>
                </div>
                <div className="contact-item">
                  <span className="contact-label">Phone</span>
                  <span className="contact-value">+1 (555) 123-4567</span>
                </div>
                <div className="contact-item">
                  <span className="contact-label">Address</span>
                  <span className="contact-value">123 Delivery Lane, Logistics City, LC 12345</span>
                </div>
              </div>
              <div className="contact-form">
                <form>
                  <input type="text" placeholder="Your Name" />
                  <input type="email" placeholder="Your Email" />
                  <textarea placeholder="Your Message"></textarea>
                  <button type="submit">Send Message</button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Swift Express</h3>
              <p>Your trusted partner for fast and reliable delivery services worldwide.</p>
              <div className="social-icons">
                <a href="#"><span>📘</span></a>
                <a href="#"><span>🐦</span></a>
                <a href="#"><span>📷</span></a>
                <a href="#"><span>💼</span></a>
              </div>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#tracking">Track Package</a></li>
                <li><a href="#about">About Us</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Services</h4>
              <ul>
                <li>Express Delivery</li>
                <li>International Shipping</li>
                <li>Same Day Delivery</li>
                <li>Cargo Services</li>
                <li>Warehousing</li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Support</h4>
              <ul>
                <li>Help Center</li>
                <li>Track Your Package</li>
                <li>Shipping Rates</li>
                <li>Delivery Times</li>
                <li>FAQ</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 Swift Express Delivery. All rights reserved.</p>
            <div className="footer-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        .App { min-height: 100vh; display: flex; flex-direction: column; }
      `}</style>
    </div>
  );
}

export default App;