import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Render aplikasi React dengan mode ketat untuk membantu menemukan issue
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

