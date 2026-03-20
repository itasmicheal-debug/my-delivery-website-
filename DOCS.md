# Express Delivery - Project Documentation

## Introduction
The Express Delivery tracking platform is a modern, responsive web application built for seamless package management and real-time tracking.

## Core Features

### 1. Package Tracking
- Users canEnter their unique tracking number (e.g., `EXP-123456`) to get real-time status updates.
- **Live Google Map Integration**: Visual representation of the package's current coordinates.
- **Shipment Timeline**: A clear visual history of the package progress (Picked, Sorting, Transit, Delivered).

### 2. Admin Portal
- Dashboard for shipping administrators.
- **Create Shipments**: Form to add new packages with sender/recipient details and starting location.
- **Update Shipments**: Real-time updates for location (coordinates) and status descriptions.
- **Manage Users**: Review active shipments and delivery performance.

### 3. Tech Specs
- **React 19**: Powered by the latest React features.
- **Mobile First**: Fully responsive layout for all devices.
- **Animated UI**: Smooth transitions using Framer Motion.
- **Google Maps API**: Accurate geospatial visualization.

## Setup & Configuration
1.  **Dependencies**: Install with `npm install`.
2.  **API Keys**: Add your Google Maps API key in the configuration.
3.  **Run Dev**: `npm start`.

## UI/UX Design System
- **Colors**: Deep Navy/Blue palette with high-contrast accent colors (Cyan/Orange).
- **Typography**: Clean, modern sans-serif fonts (Inter/Roboto).
- **Components**: Reusable card-based layout with glassmorphism effects.
