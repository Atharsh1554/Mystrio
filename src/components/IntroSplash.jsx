import React, { useState, useEffect } from 'react';

export const IntroSplash = () => {
  const [percent, setPercent] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 11) + 9;
      if (current >= 100) {
        current = 100;
        setPercent(100);
        clearInterval(interval);
        setTimeout(() => setExiting(true), 220);
        setTimeout(() => setDone(true), 960);
      } else {
        setPercent(current);
      }
    }, 55);

    return () => clearInterval(interval);
  }, []);

  if (done) return null;

  return (
    <div className={`uon-preloader ${exiting ? 'exiting' : ''}`} aria-hidden="true">
      {/* Split Top & Bottom Curtain Panels */}
      <div className="uon-preloader-curtain top" />
      <div className="uon-preloader-curtain bottom" />

      {/* Center Orbital Ring + Transparent M Mark */}
      <div className="uon-preloader-center">
        <div className="uon-preloader-ring-wrap">
          <div className="uon-preloader-ring-outer" />
          <div className="uon-preloader-ring-inner" />
          <img
            src="/favicon.png?v=2"
            alt="MYSTRIO"
            className="uon-preloader-mark"
          />
        </div>

        <div className="uon-preloader-brand">MYSTRIO</div>

        <div className="uon-preloader-line">
          <div
            className="uon-preloader-line-fill"
            style={{ width: `${percent}%` }}
          />
        </div>

        <div className="uon-preloader-percent">
          {String(percent).padStart(2, '0')}%
        </div>
      </div>
    </div>
  );
};
