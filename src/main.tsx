import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
import './garden.css';
import './garden-features.css';

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
