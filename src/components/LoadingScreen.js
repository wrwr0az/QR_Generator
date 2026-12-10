import React from 'react';

export const Spinner = ({ className = 'h-8 w-8' }) => (
  <span
    className={`inline-block animate-spin rounded-full border-[3px] border-line border-t-cobalt ${className}`}
    role="status"
    aria-label="Loading"
  />
);

const LoadingScreen = ({ label = 'Loading…' }) => (
  <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-paper">
    <Spinner className="h-10 w-10" />
    <p className="text-sm text-muted">{label}</p>
  </div>
);

export default LoadingScreen;
