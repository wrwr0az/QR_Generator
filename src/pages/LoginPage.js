import React, { Suspense, lazy, useCallback, useState } from 'react';
import { signInWithPopup } from 'firebase/auth';
import { Link, useNavigate } from 'react-router-dom';
import QRCode from 'react-qr-code';
import { auth, googleProvider } from '../firebase/config';
import { BrandMark } from '../components/Brand';
import Viewfinder from '../components/Viewfinder';
import { Spinner } from '../components/LoadingScreen';

// three.js is only needed here, so it loads in its own chunk.
const QRScene3D = lazy(() => import('../components/QRScene3D'));

const FlatCard = () => (
  <div className="flex h-full w-full items-center justify-center">
    <div className="w-full max-w-[340px] rotate-[-3deg] rounded-[28px] border border-line bg-white p-7 shadow-[0_30px_60px_-30px_rgba(22,26,35,.35)]">
      <Viewfinder>
        <div className="bg-white p-2">
          <QRCode
            value="https://qr-generator-9ef5c.web.app"
            fgColor="#161A23"
            size={256}
            style={{ height: 'auto', width: '100%', display: 'block' }}
            viewBox="0 0 256 256"
          />
        </div>
      </Viewfinder>
    </div>
  </div>
);

const GoogleIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

const LoginPage = () => {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const handleSceneError = useCallback(() => setWebglFailed(true), []);

  const signInWithGoogle = async () => {
    setBusy(true);
    setError(null);
    try {
      await signInWithPopup(auth, googleProvider);
      navigate('/home');
    } catch (err) {
      console.error('Error signing in with Google:', err);
      if (err.code !== 'auth/popup-closed-by-user' && err.code !== 'auth/cancelled-popup-request') {
        setError(
          err.code === 'auth/popup-blocked'
            ? 'Your browser blocked the sign-in window. Allow pop-ups for this site and try again.'
            : 'Sign-in didn’t finish. Try again.'
        );
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen min-h-[100dvh] flex-col">
      <main className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-6 px-5 py-10 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="max-w-xl">
          <div className="flex items-center gap-2.5">
            <BrandMark className="h-9 w-9" />
            <span className="font-display text-lg font-bold tracking-tight">QR Code Generator</span>
          </div>

          <h1 className="mt-10 font-display text-[clamp(2.25rem,8vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.02em]">
            Turn any link into something people can scan.
          </h1>
          <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-muted">
            Create QR codes for links, text and contact details, pick your colors, and download
            print-ready PNGs. Every code you save stays in your history.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:max-w-sm">
            <button
              type="button"
              onClick={signInWithGoogle}
              disabled={busy}
              className="btn border border-line bg-white !min-h-[52px] text-ink shadow-[0_1px_0_rgba(22,26,35,.04)] hover:border-ink/40"
            >
              {busy ? <Spinner className="h-5 w-5 border-2" /> : <GoogleIcon />}
              {busy ? 'Waiting for Google…' : 'Continue with Google'}
            </button>
            <div aria-live="polite">
              {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
            </div>
            <p className="text-sm text-muted">
              By continuing you agree to the{' '}
              <Link to="/terms" className="font-semibold text-ink underline underline-offset-4">Terms</Link> and{' '}
              <Link to="/privacy" className="font-semibold text-ink underline underline-offset-4">Privacy Policy</Link>.
            </p>
          </div>
        </div>

        <div className="relative -mx-5 h-[340px] sm:mx-0 sm:h-[420px] lg:h-[560px]">
          {webglFailed ? (
            <FlatCard />
          ) : (
            <Suspense fallback={<FlatCard />}>
              <QRScene3D className="absolute inset-0" onError={handleSceneError} />
            </Suspense>
          )}
          <p className="pointer-events-none absolute inset-x-0 bottom-1 text-center text-sm text-muted">
            <span className="hidden [@media(hover:hover)]:inline">Move your cursor over the code</span>
            <span className="[@media(hover:hover)]:hidden">Drag across the code</span>
          </p>
        </div>
      </main>
    </div>
  );
};

export default LoginPage;
