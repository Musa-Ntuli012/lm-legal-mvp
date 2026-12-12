import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App';
import './styles.css';
import './skeleton-overrides.css';
import './ui-spec.css';
import './public-ui.css';
import './pricing-ui.css';
import './legal-ui.css';

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
