import React from 'react';
import ReactDOM from 'react-dom/client';
// import './index.css'; // Removed as redundant
import App from './App';
import './utils/axios';
import 'leaflet/dist/leaflet.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
