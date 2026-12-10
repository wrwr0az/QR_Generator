import React from 'react';

const Corner = ({ className }) => (
  <span
    aria-hidden="true"
    className={`pointer-events-none absolute h-7 w-7 border-ink ${className}`}
  />
);

/**
 * Camera-viewfinder frame drawn around a QR code. `scanKey` changes
 * replay a single scan sweep (used to confirm a save).
 */
const Viewfinder = ({ children, scanKey, className = '' }) => (
  <div className={`relative p-4 sm:p-5 ${className}`}>
    <Corner className="left-0 top-0 rounded-tl-xl border-l-[3px] border-t-[3px]" />
    <Corner className="right-0 top-0 rounded-tr-xl border-r-[3px] border-t-[3px]" />
    <Corner className="bottom-0 left-0 rounded-bl-xl border-b-[3px] border-l-[3px]" />
    <Corner className="bottom-0 right-0 rounded-br-xl border-b-[3px] border-r-[3px]" />
    <div className="relative overflow-hidden rounded-lg">
      {children}
      {scanKey ? (
        <span
          key={scanKey}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1 animate-scan bg-signal opacity-0 shadow-[0_0_18px_4px_rgba(255,210,63,.75)]"
        />
      ) : null}
    </div>
  </div>
);

export default Viewfinder;
