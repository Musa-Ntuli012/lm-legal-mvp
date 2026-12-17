import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App';
import AppErrorBoundary from './AppErrorBoundary';
import './styles.css';
import './skeleton-overrides.css';
import './ui-spec.css';
import './a09-members.css';
import './a10-audit.css';
import './a11-payments.css';
import './a12-payment-detail.css';
import './a13-settings.css';
import './a16-staff-invite.css';
import './public-ui.css';
import './pricing-ui.css';
import './legal-ui.css';
import './theme-a11y-overrides.css';

createRoot(document.getElementById('root')!).render(<React.StrictMode><AppErrorBoundary><App /></AppErrorBoundary></React.StrictMode>);
