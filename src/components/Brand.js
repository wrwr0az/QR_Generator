import React from 'react';
import { Link } from 'react-router-dom';

export const BrandMark = ({ className = 'h-8 w-8' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <rect width="32" height="32" rx="8" fill="#2B44E8" />
    <g fill="none" stroke="#fff" strokeWidth="2.4">
      <rect x="6.2" y="6.2" width="7.6" height="7.6" rx="1.6" />
      <rect x="18.2" y="6.2" width="7.6" height="7.6" rx="1.6" />
      <rect x="6.2" y="18.2" width="7.6" height="7.6" rx="1.6" />
    </g>
    <rect x="19" y="19" width="3" height="3" fill="#FFD23F" />
    <rect x="23" y="23" width="3" height="3" fill="#fff" />
  </svg>
);

const Brand = ({ to = '/' }) => (
  <Link
    to={to}
    className="flex min-w-0 items-center gap-2.5 rounded-lg"
    aria-label="QR Code Generator home"
  >
    <BrandMark className="h-8 w-8 shrink-0" />
    <span className="truncate font-display text-[17px] font-bold tracking-tight sm:text-lg">
      QR Code Generator
    </span>
  </Link>
);

export default Brand;
