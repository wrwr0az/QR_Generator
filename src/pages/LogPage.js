import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import QRCode from 'react-qr-code';
import { getUserQRRecords } from '../services/firestoreService';
import { Spinner } from '../components/LoadingScreen';

const toDate = (record) => {
  const t = record.timestamp;
  if (t && t.toDate) return t.toDate();
  if (record.createdAt) return new Date(record.createdAt);
  return null;
};

const formatDate = (date) =>
  date
    ? date.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
    : 'Unknown date';

const CopyButton = ({ text }) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch (e) {
      console.error('Copy failed', e);
    }
  };
  return (
    <button type="button" onClick={copy} className="btn-ghost !min-h-[40px] !px-3 text-sm" aria-label="Copy text">
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
};

const LogPage = ({ user }) => {
  const navigate = useNavigate();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');

  const loadRecords = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      setRecords(await getUserQRRecords(user.uid));
    } catch (err) {
      console.error('Error loading records:', err);
      setError(err.message || 'Couldn’t load your history.');
    } finally {
      setLoading(false);
    }
  }, [user.uid]);

  useEffect(() => {
    loadRecords();
  }, [loadRecords]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? records.filter((r) => (r.text || '').toLowerCase().includes(q)) : records;
  }, [records, query]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-[clamp(1.75rem,5vw,2.5rem)] font-extrabold leading-[1.1] tracking-tight">
            History
          </h1>
          <p className="mt-2 text-muted">
            {loading || error
              ? 'Every code you save shows up here.'
              : `${records.length} saved ${records.length === 1 ? 'code' : 'codes'}. Open one to restyle or download it again.`}
          </p>
        </div>
        {records.length > 0 && (
          <div className="w-full sm:w-64">
            <label htmlFor="history-search" className="sr-only">Search history</label>
            <input
              id="history-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="text-input !py-2.5"
            />
          </div>
        )}
      </div>

      {loading ? (
        <div className="panel flex flex-col items-center gap-3 py-16">
          <Spinner />
          <p className="text-sm text-muted">Loading your history…</p>
        </div>
      ) : error ? (
        <div className="panel mx-auto max-w-md p-6 text-center">
          <p className="font-display text-lg font-bold">History didn’t load</p>
          <p className="mt-2 break-words text-sm text-muted">{error}</p>
          <button type="button" onClick={loadRecords} className="btn-primary mt-5">
            Try again
          </button>
        </div>
      ) : records.length === 0 ? (
        <div className="panel flex flex-col items-center px-6 py-14 text-center">
          <p className="font-display text-xl font-bold">No saved codes yet</p>
          <p className="mt-2 max-w-sm text-muted">
            Make a code and choose “Save to history” to keep it here.
          </p>
          <Link to="/home" className="btn-primary mt-6">
            Make a QR code
          </Link>
        </div>
      ) : filtered.length === 0 ? (
        <div className="panel px-6 py-12 text-center text-muted">
          Nothing matches “{query}”.
        </div>
      ) : (
        <ul className="panel divide-y divide-line overflow-hidden">
          {filtered.map((record) => (
            <li key={record.id} className="flex items-center gap-3 p-3 sm:gap-4 sm:p-4">
              <button
                type="button"
                onClick={() => navigate('/home', { state: { text: record.text } })}
                className="flex min-w-0 flex-1 items-center gap-3 rounded-xl text-left sm:gap-4"
                aria-label={`Open ${record.text} in the editor`}
              >
                <span className="shrink-0 rounded-lg border border-line bg-white p-1.5">
                  {record.text && record.text.length < 1200 ? (
                    <QRCode value={record.text} size={44} level="L" style={{ display: 'block' }} aria-hidden="true" />
                  ) : (
                    <span className="block h-11 w-11 rounded bg-line" />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold text-ink" title={record.text}>
                    {record.text}
                  </span>
                  <span className="mt-0.5 block text-sm text-muted">{formatDate(toDate(record))}</span>
                </span>
              </button>
              <CopyButton text={record.text} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default LogPage;
