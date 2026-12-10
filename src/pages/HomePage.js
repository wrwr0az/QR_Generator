import React, { useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import QRCode from 'react-qr-code';
import { saveQRRecord } from '../services/firestoreService';
import Viewfinder from '../components/Viewfinder';
import { Spinner } from '../components/LoadingScreen';

// Max bytes a QR code can hold in byte mode, per error-correction level.
const CAPACITY = { L: 2953, M: 2331, Q: 1663, H: 1273 };

const LEVELS = [
  { value: 'L', name: 'Low', hint: 'Recovers ~7% damage. Holds the most text.' },
  { value: 'M', name: 'Medium', hint: 'Recovers ~15% damage. A good default.' },
  { value: 'Q', name: 'Quartile', hint: 'Recovers ~25% damage.' },
  { value: 'H', name: 'High', hint: 'Recovers ~30% damage. Best for print or logos.' },
];

const PRESETS = [
  { name: 'Classic', fg: '#000000', bg: '#FFFFFF' },
  { name: 'Cobalt', fg: '#2B44E8', bg: '#FFFFFF' },
  { name: 'Forest', fg: '#14532D', bg: '#F0FDF4' },
  { name: 'Plum', fg: '#581C87', bg: '#FAF5FF' },
  { name: 'Inverted', fg: '#FFFFFF', bg: '#161A23' },
];

const HEX = /^#([0-9a-f]{6})$/i;
const DEFAULTS = { fg: '#000000', bg: '#FFFFFF', level: 'M', size: 512 };

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};

const ColorField = ({ id, label, value, onChange }) => {
  const [draft, setDraft] = useState(value);
  const [lastValue, setLastValue] = useState(value);
  if (value !== lastValue) {
    setLastValue(value);
    setDraft(value);
  }
  const invalid = !HEX.test(draft);

  return (
    <div className="min-w-0">
      <label htmlFor={id} className="field-label">{label}</label>
      <div
        className={`flex items-center gap-2 rounded-xl border bg-white p-1.5 focus-within:ring-4 ${
          invalid ? 'border-red-400 focus-within:ring-red-100' : 'border-line focus-within:border-cobalt focus-within:ring-cobalt/15'
        }`}
      >
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value.toUpperCase())}
          aria-label={`${label} picker`}
          className="h-9 w-9 shrink-0 cursor-pointer rounded-lg border border-line bg-transparent p-0.5"
        />
        <input
          id={id}
          type="text"
          value={draft}
          spellCheck="false"
          autoCapitalize="characters"
          maxLength={7}
          onChange={(e) => {
            let v = e.target.value.trim();
            if (v && !v.startsWith('#')) v = `#${v}`;
            setDraft(v.toUpperCase());
            if (HEX.test(v)) onChange(v.toUpperCase());
          }}
          aria-invalid={invalid}
          className="w-full min-w-0 bg-transparent px-1 font-medium uppercase tracking-wide text-ink focus:outline-none"
        />
      </div>
    </div>
  );
};

const HomePage = ({ user }) => {
  const location = useLocation();
  const [qrValue, setQrValue] = useState(location.state?.text || '');
  const [fgColor, setFgColor] = useState(DEFAULTS.fg);
  const [bgColor, setBgColor] = useState(DEFAULTS.bg);
  const [level, setLevel] = useState(DEFAULTS.level);
  const [size, setSize] = useState(DEFAULTS.size);
  const [status, setStatus] = useState({ type: 'idle' }); // idle | saving | saved | error
  const [savedValue, setSavedValue] = useState(null);
  const [scanKey, setScanKey] = useState(0);
  const svgWrapRef = useRef(null);

  const trimmed = qrValue.trim();
  const bytes = useMemo(() => new TextEncoder().encode(qrValue).length, [qrValue]);
  const tooLong = bytes > CAPACITY[level];
  const canRender = trimmed.length > 0 && !tooLong;
  const lowContrast = contrast(fgColor, bgColor) < 3;
  const lighterForeground = luminance(fgColor) > luminance(bgColor);
  const alreadySaved = savedValue === trimmed && status.type === 'saved';

  const handleSave = async () => {
    if (!canRender || status.type === 'saving') return;
    setStatus({ type: 'saving' });
    try {
      await saveQRRecord(user.uid, trimmed);
      setSavedValue(trimmed);
      setStatus({ type: 'saved' });
      setScanKey((k) => k + 1);
    } catch (error) {
      console.error('Error saving QR record:', error);
      setStatus({ type: 'error', message: 'Couldn’t save to your history. Check your connection and try again.' });
    }
  };

  const handleDownload = () => {
    const svg = svgWrapRef.current?.querySelector('svg');
    if (!svg) return;
    const clone = svg.cloneNode(true);
    clone.setAttribute('width', size);
    clone.setAttribute('height', size);
    const svgData = new XMLSerializer().serializeToString(clone);

    const margin = Math.round(size * 0.08);
    const canvas = document.createElement('canvas');
    canvas.width = size + margin * 2;
    canvas.height = size + margin * 2;
    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.onload = () => {
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, margin, margin, size, size);
      const link = document.createElement('a');
      link.download = `qr-code-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    };
    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  };

  const handleClear = () => {
    setQrValue('');
    setFgColor(DEFAULTS.fg);
    setBgColor(DEFAULTS.bg);
    setLevel(DEFAULTS.level);
    setSize(DEFAULTS.size);
    setStatus({ type: 'idle' });
    setSavedValue(null);
  };

  const levelInfo = LEVELS.find((l) => l.value === level);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="mb-6 sm:mb-8">
        <h1 className="font-display text-[clamp(1.75rem,5vw,2.5rem)] font-extrabold leading-[1.1] tracking-tight">
          Make a QR code
        </h1>
        <p className="mt-2 max-w-[60ch] text-muted">
          Paste a link or type any text. The preview updates as you go.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-8">
        {/* Content */}
        <section className="panel min-w-0 p-4 sm:p-6 lg:col-start-1 lg:row-start-1" aria-labelledby="content-heading">
          <div className="mb-2 flex items-baseline justify-between gap-3">
            <label id="content-heading" htmlFor="qr-input" className="text-sm font-semibold">
              Link or text
            </label>
            <span className={`text-xs tabular-nums ${tooLong ? 'font-semibold text-red-600' : 'text-muted'}`}>
              {bytes.toLocaleString()} / {CAPACITY[level].toLocaleString()}
            </span>
          </div>
          <textarea
            id="qr-input"
            value={qrValue}
            onChange={(e) => {
              setQrValue(e.target.value);
              if (status.type !== 'saving') setStatus({ type: 'idle' });
            }}
            placeholder="https://your-website.com"
            rows={4}
            className="text-input resize-y break-words"
            aria-describedby="qr-input-help"
          />
          <p id="qr-input-help" className={`mt-2 text-sm ${tooLong ? 'text-red-600' : 'text-muted'}`}>
            {tooLong
              ? `That’s too much text for one QR code at ${levelInfo.name} error correction. Shorten it or choose a lower level.`
              : 'Links, Wi-Fi details, contact info or plain text all work.'}
          </p>
        </section>

        {/* Preview + actions */}
        <section
          className="panel min-w-0 p-4 sm:p-6 lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start"
          aria-labelledby="preview-heading"
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 id="preview-heading" className="font-display text-lg font-bold">Preview</h2>
            {alreadySaved && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-signal/30 px-2.5 py-1 text-xs font-semibold text-ink">
                <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-8 8a1 1 0 01-1.4 0l-4-4a1 1 0 011.4-1.4L8 12.6l7.3-7.3a1 1 0 011.4 0z" clipRule="evenodd" />
                </svg>
                Saved to history
              </span>
            )}
          </div>

          <Viewfinder scanKey={scanKey} className="mx-auto w-full max-w-[320px]">
            <div ref={svgWrapRef} className="aspect-square w-full p-3" style={{ backgroundColor: bgColor }}>
              {canRender ? (
                <QRCode
                  value={qrValue}
                  bgColor={bgColor}
                  fgColor={fgColor}
                  level={level}
                  size={256}
                  title="QR code preview"
                  style={{ height: '100%', width: '100%', display: 'block' }}
                  viewBox="0 0 256 256"
                />
              ) : (
                <div className="relative h-full w-full">
                  <QRCode
                    value="https://example.com"
                    bgColor={bgColor}
                    fgColor={fgColor}
                    level={level}
                    size={256}
                    style={{ height: '100%', width: '100%', display: 'block', opacity: 0.12 }}
                    viewBox="0 0 256 256"
                    aria-hidden="true"
                  />
                  <p className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm font-semibold text-muted">
                    {tooLong ? 'Too much text to fit' : 'Your code appears here'}
                  </p>
                </div>
              )}
            </div>
          </Viewfinder>

          {lowContrast && canRender && (
            <p className="mt-4 rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900">
              These colors are close together, so some phones may not scan this code. Try a darker foreground.
            </p>
          )}
          {!lowContrast && lighterForeground && canRender && (
            <p className="mt-4 rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900">
              Light-on-dark codes look great but a few older scanners can’t read them.
            </p>
          )}

          <div className="mt-5 grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2">
            <button
              type="button"
              onClick={handleSave}
              disabled={!canRender || status.type === 'saving' || alreadySaved}
              className="btn-primary w-full"
            >
              {status.type === 'saving' ? (
                <>
                  <Spinner className="h-4 w-4 border-2 border-white/40 border-t-white" /> Saving…
                </>
              ) : alreadySaved ? (
                'Saved'
              ) : (
                'Save to history'
              )}
            </button>
            <button type="button" onClick={handleDownload} disabled={!canRender} className="btn-secondary w-full">
              <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v11m0 0l-4-4m4 4l4-4M4 20h16" />
              </svg>
              Download PNG
            </button>
          </div>

          <div aria-live="polite" className="min-h-0">
            {status.type === 'error' && (
              <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{status.message}</p>
            )}
          </div>

          {(qrValue || fgColor !== DEFAULTS.fg || bgColor !== DEFAULTS.bg) && (
            <button type="button" onClick={handleClear} className="btn-ghost mt-2 w-full !min-h-[40px] text-sm">
              Start over
            </button>
          )}
        </section>

        {/* Style */}
        <section className="panel min-w-0 p-4 sm:p-6 lg:col-start-1 lg:row-start-2" aria-labelledby="style-heading">
          <h2 id="style-heading" className="font-display text-lg font-bold">Style</h2>

          <div className="mt-4">
            <p className="field-label">Color presets</p>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => {
                const active = p.fg === fgColor && p.bg === bgColor;
                return (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => {
                      setFgColor(p.fg);
                      setBgColor(p.bg);
                    }}
                    aria-pressed={active}
                    className={`flex min-h-[40px] items-center gap-2 rounded-full border py-1 pl-1 pr-3.5 text-sm font-medium transition-colors ${
                      active ? 'border-ink bg-ink text-white' : 'border-line bg-white hover:border-ink/40'
                    }`}
                  >
                    <span
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-black/10"
                      style={{ backgroundColor: p.bg }}
                      aria-hidden="true"
                    >
                      <span className="h-3.5 w-3.5 rounded-[3px]" style={{ backgroundColor: p.fg }} />
                    </span>
                    {p.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2">
            <ColorField id="fg-color" label="Code color" value={fgColor} onChange={setFgColor} />
            <ColorField id="bg-color" label="Background" value={bgColor} onChange={setBgColor} />
          </div>

          <fieldset className="mt-5">
            <legend className="field-label">Error correction</legend>
            <div className="grid grid-cols-4 gap-1 rounded-xl bg-ink/[.06] p-1">
              {LEVELS.map((l) => (
                <label
                  key={l.value}
                  className={`flex min-h-[40px] cursor-pointer items-center justify-center rounded-lg text-sm font-semibold transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-cobalt ${
                    level === l.value ? 'bg-white text-ink shadow-sm' : 'text-muted hover:text-ink'
                  }`}
                >
                  <input
                    type="radio"
                    name="level"
                    value={l.value}
                    checked={level === l.value}
                    onChange={() => setLevel(l.value)}
                    className="sr-only"
                  />
                  <span className="sm:hidden">{l.value}</span>
                  <span className="hidden sm:inline">{l.name}</span>
                </label>
              ))}
            </div>
            <p className="mt-2 text-sm text-muted">
              <span className="font-semibold text-ink sm:hidden">{levelInfo.name}: </span>
              {levelInfo.hint}
            </p>
          </fieldset>

          <div className="mt-5">
            <div className="mb-2 flex items-baseline justify-between gap-3">
              <label htmlFor="size" className="text-sm font-semibold">Download size</label>
              <span className="text-sm tabular-nums text-muted">{size} × {size} px</span>
            </div>
            <input
              id="size"
              type="range"
              min="128"
              max="1024"
              step="32"
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="h-2 w-full cursor-pointer accent-cobalt"
            />
            <div className="mt-1 flex justify-between text-xs text-muted">
              <span>Small</span>
              <span>Print quality</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePage;
