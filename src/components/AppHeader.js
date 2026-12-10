import React, { useEffect, useRef, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/config';
import Brand from './Brand';

const tabClass = ({ isActive }) =>
  `flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors sm:flex-none ${
    isActive ? 'bg-white text-ink shadow-sm' : 'text-muted hover:text-ink'
  }`;

const Avatar = ({ user, className = 'h-9 w-9' }) => {
  const [failed, setFailed] = useState(false);
  const initial = (user.displayName || user.email || '?').trim().charAt(0).toUpperCase();
  if (user.photoURL && !failed) {
    return (
      <img
        src={user.photoURL}
        alt=""
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`${className} rounded-full object-cover`}
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className={`${className} flex items-center justify-center rounded-full bg-cobalt-soft font-display font-bold text-cobalt`}
    >
      {initial}
    </span>
  );
};

const AccountMenu = ({ user }) => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <div className="relative shrink-0" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Account menu"
        className="flex items-center gap-2 rounded-full p-0.5 pr-0.5 transition-colors hover:bg-ink/5 sm:pr-3"
      >
        <Avatar user={user} />
        <span className="hidden max-w-[160px] truncate text-sm font-semibold md:block">
          {user.displayName || user.email}
        </span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-[calc(100%+8px)] z-30 w-[min(18rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-line bg-white shadow-[0_12px_32px_-12px_rgba(22,26,35,.25)]"
        >
          <div className="flex items-center gap-3 border-b border-line p-4">
            <Avatar user={user} className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              {user.displayName && (
                <p className="truncate text-sm font-semibold">{user.displayName}</p>
              )}
              <p className="truncate text-sm text-muted">{user.email}</p>
            </div>
          </div>
          <button
            type="button"
            role="menuitem"
            onClick={handleSignOut}
            className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-semibold text-red-600 hover:bg-red-50"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 17l5-5-5-5M20 12H9M12 21H5a2 2 0 01-2-2V5a2 2 0 012-2h7" />
            </svg>
            Sign out
          </button>
        </div>
      )}
    </div>
  );
};

const AppHeader = ({ user }) => (
  <header className="sticky top-0 z-20 border-b border-line bg-paper/90 backdrop-blur supports-[backdrop-filter]:bg-paper/75">
    <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
      <Brand to="/home" />
      <nav aria-label="Main" className="hidden rounded-xl bg-ink/[.06] p-1 sm:flex">
        <NavLink to="/home" className={tabClass}>Create</NavLink>
        <NavLink to="/logs" className={tabClass}>History</NavLink>
      </nav>
      {user && <AccountMenu user={user} />}
    </div>
    {/* Phones: tabs get their own full-width row so nothing has to squeeze */}
    <nav aria-label="Main" className="mx-4 mb-3 flex rounded-xl bg-ink/[.06] p-1 sm:hidden">
      <NavLink to="/home" className={tabClass}>Create</NavLink>
      <NavLink to="/logs" className={tabClass}>History</NavLink>
    </nav>
  </header>
);

export const SimpleHeader = () => (
  <header className="border-b border-line bg-paper">
    <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
      <Brand to="/" />
      <NavLink to="/" className="btn-secondary shrink-0 !min-h-[40px] !px-4 text-sm">
        Back to app
      </NavLink>
    </div>
  </header>
);

export default AppHeader;
