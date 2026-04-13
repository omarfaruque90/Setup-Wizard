import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Fix for "Cannot set property fetch of #<Window>"
// This happens when polyfills try to monkey-patch fetch in a read-only environment
(window as any).global = window;

if (typeof FormData !== 'undefined' && !FormData.prototype.keys) {
  (FormData.prototype as any).keys = function* () {
    return;
  };
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
