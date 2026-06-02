import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import TravelAgencyLanding from './TravelAgencyLanding.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TravelAgencyLanding />
  </StrictMode>,
);
