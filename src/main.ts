import { injectSpeedInsights } from '@vercel/speed-insights';
import './style.css';

// Initialize Vercel Speed Insights
injectSpeedInsights();

// Main application code
document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <h1>Welcome to TG</h1>
    <p>Vercel Speed Insights is now enabled on this app.</p>
    <p>Performance metrics will be tracked automatically.</p>
  </div>
`;
