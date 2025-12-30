import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { ThemeProvider } from './themeprovider';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
   <ThemeProvider>
  <React.StrictMode>
    <App />
  </React.StrictMode>
  </ThemeProvider>
);
reportWebVitals();

// step 3: wrap whole app with provider
