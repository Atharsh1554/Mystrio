import React, { useState, useEffect } from 'react';
import { Cookie } from 'lucide-react';

const STORAGE_KEY = 'mystrio_cookie_consent';

export const CookieConsent = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        const timer = setTimeout(() => setVisible(true), 1400);
        return () => clearTimeout(timer);
      }
    } catch {
      const timer = setTimeout(() => setVisible(true), 1400);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleChoice = (choice) => {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // ignore storage errors in restricted contexts
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      className="uon-cookie-popup"
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
    >
      <div className="uon-cookie-header">
        <Cookie size={20} className="uon-cookie-icon" />
        <h4>Cookies &amp; Privacy</h4>
      </div>

      <p>
        We use cookies to improve your browsing experience, remember your preferences, and analyze
        site performance across MYSTRIO platforms.
      </p>

      <div className="uon-cookie-actions">
        <button
          type="button"
          className="uon-cookie-btn-allow"
          onClick={() => handleChoice('allowed')}
        >
          Allow
        </button>
        <button
          type="button"
          className="uon-cookie-btn-decline"
          onClick={() => handleChoice('declined')}
        >
          Do Not Allow
        </button>
      </div>
    </aside>
  );
};
