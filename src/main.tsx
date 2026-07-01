// Fix read-only fetch getter error in certain iframe / sandbox environments
let customFetch: any = null;

try {
  // Pre-emptively ensure FormData has keys iterator to prevent formdata-polyfill from executing
  if (typeof window !== "undefined") {
    if (typeof (window as any).FormData === "undefined") {
      (window as any).FormData = class FormData {};
    }
    if ((window as any).FormData.prototype) {
      if (!(window as any).FormData.prototype.keys) {
        (window as any).FormData.prototype.keys = function* () {};
      }
      if (!(window as any).FormData.prototype.entries) {
        (window as any).FormData.prototype.entries = function* () {};
      }
      if (!(window as any).FormData.prototype.values) {
        (window as any).FormData.prototype.values = function* () {};
      }
    }
  }
} catch (e) {
  console.warn("Failed to patch FormData prototype:", e);
}

try {
  if (typeof window !== "undefined") {
    const originalFetch = window.fetch;
    
    // Check if we can patch window directly
    const desc = Object.getOwnPropertyDescriptor(window, "fetch");
    if (!desc || desc.configurable) {
      Object.defineProperty(window, "fetch", {
        configurable: true,
        enumerable: true,
        get() {
          return customFetch || originalFetch;
        },
        set(newFetch) {
          customFetch = newFetch;
        }
      });
    }

    // Check Window.prototype as well
    if (typeof Window !== "undefined" && Window.prototype) {
      const protoDesc = Object.getOwnPropertyDescriptor(Window.prototype, "fetch");
      if (!protoDesc || protoDesc.configurable) {
        Object.defineProperty(Window.prototype, "fetch", {
          configurable: true,
          enumerable: true,
          get() {
            return customFetch || originalFetch;
          },
          set(newFetch) {
            customFetch = newFetch;
          }
        });
      }
    }
  }
} catch (e) {
  console.warn("Failed to configure fetch getter/setter on window/prototype:", e);
}

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
