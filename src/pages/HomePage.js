import React, { useState, useEffect } from 'react';
import { signOut, onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase/config';
import { useNavigate, Link } from 'react-router-dom';
import QRCode from 'react-qr-code';
import { saveQRRecord } from '../services/firestoreService';

const HomePage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [qrValue, setQrValue] = useState('');
  const [generated, setGenerated] = useState(false);
  const [showStyles, setShowStyles] = useState(false);
  
  // QR Code styling options
  const [bgColor, setBgColor] = useState('#FFFFFF');
  const [fgColor, setFgColor] = useState('#000000');
  const [level, setLevel] = useState('L');
  const [size, setSize] = useState(256);

  // Static demo text for preview
  const demoText = 'https://example.com';

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  const handleGenerate = async () => {
    if (qrValue.trim()) {
      try {
        // Save the record to Firestore
        await saveQRRecord(user.uid, qrValue.trim());
        setGenerated(true);
      } catch (error) {
        console.error('Error saving QR record:', error);
        setGenerated(true);
        alert('QR code generated, but failed to save record. Please try again.');
      }
    } else {
      alert('Please enter a value to generate QR code');
    }
  };

  const handleDownload = () => {
    // Use the generated QR code if available, otherwise use demo
    let qrId = generated ? 'qr-code-generated' : 'qr-code-demo';
    let svg = document.getElementById(qrId);
    
    // Fallback to mobile demo if desktop demo not found
    if (!svg) {
      qrId = 'qr-code-demo-mobile';
      svg = document.getElementById(qrId);
    }
    
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.download = `qr-code-${Date.now()}.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
    };

    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  };

  const handleReset = () => {
    setQrValue('');
    setGenerated(false);
    // Reset styles to defaults
    setBgColor('#FFFFFF');
    setFgColor('#000000');
    setLevel('L');
    setSize(256);
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (error) {
      console.error('Error signing out:', error);
      alert('Error signing out: ' + error.message);
    }
  };

  return (
    <div>
      {/* Navigation Bar */}
      <nav className="bg-white shadow-md px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">
            QR Code Generator
          </h1>
          <div className="flex items-center gap-4">
            <Link
              to="/logs"
              className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors"
            >
              My Logs
            </Link>
            <div className="flex items-center gap-2">
              {user.photoURL && (
                <img
                  src={user.photoURL}
                  alt={user.displayName || 'User'}
                  className="w-10 h-10 rounded-full"
                />
              )}
              <span className="text-gray-700 font-medium">
                {user.displayName || user.email}
              </span>
            </div>
            <button
              onClick={handleSignOut}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Side - Form */}
            <div className="bg-white rounded-lg shadow-xl p-8">
              <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
                Generate QR Code
              </h2>

            <div className="mb-6">
              <label
                htmlFor="qr-input"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Enter text or URL
              </label>
              <textarea
                id="qr-input"
                value={qrValue}
                onChange={(e) => {
                  setQrValue(e.target.value);
                  // Hide generated QR code when text changes
                  if (generated) {
                    setGenerated(false);
                  }
                }}
                placeholder="Enter text, URL, or any data to generate QR code..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                rows="4"
              />
            </div>

            {/* Styling Options */}
            <div className="mb-6">
              <button
                onClick={() => setShowStyles(!showStyles)}
                className="w-full flex items-center justify-between px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <span className="text-sm font-medium text-gray-700">
                  QR Code Styling Options
                </span>
                <svg
                  className={`w-5 h-5 text-gray-500 transition-transform ${showStyles ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {showStyles && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg space-y-4">
                  {/* Size */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Size: {size}px
                    </label>
                    <input
                      type="range"
                      min="128"
                      max="512"
                      step="8"
                      value={size}
                      onChange={(e) => {
                        setSize(Number(e.target.value));
                      }}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>128px</span>
                      <span>512px</span>
                    </div>
                  </div>

                  {/* Background Color */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Background Color
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        type="color"
                        value={bgColor}
                        onChange={(e) => {
                          setBgColor(e.target.value);
                        }}
                        className="w-16 h-10 rounded border border-gray-300 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={bgColor}
                        onChange={(e) => {
                          setBgColor(e.target.value);
                        }}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        placeholder="#FFFFFF"
                      />
                    </div>
                  </div>

                  {/* Foreground Color */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Foreground Color
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        type="color"
                        value={fgColor}
                        onChange={(e) => {
                          setFgColor(e.target.value);
                        }}
                        className="w-16 h-10 rounded border border-gray-300 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={fgColor}
                        onChange={(e) => {
                          setFgColor(e.target.value);
                        }}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        placeholder="#000000"
                      />
                    </div>
                  </div>

                  {/* Error Correction Level */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Error Correction Level
                    </label>
                    <select
                      value={level}
                      onChange={(e) => {
                        setLevel(e.target.value);
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    >
                      <option value="L">L - Low (~7% recovery)</option>
                      <option value="M">M - Medium (~15% recovery)</option>
                      <option value="Q">Q - Quartile (~25% recovery)</option>
                      <option value="H">H - High (~30% recovery)</option>
                    </select>
                    <p className="mt-1 text-xs text-gray-500">
                      Higher levels allow more damage before the QR code becomes unreadable
                    </p>
                  </div>
                </div>
              )}
            </div>

              <div className="flex gap-4 mb-8">
                <button
                  onClick={handleGenerate}
                  disabled={!qrValue.trim()}
                  className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
                >
                  {generated ? 'Regenerate & Save' : 'Generate QR Code'}
                </button>
                {generated && (
                  <>
                    <button
                      onClick={handleDownload}
                      className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                    >
                      Download
                    </button>
                    <button
                      onClick={handleReset}
                      className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
                    >
                      Reset
                    </button>
                  </>
                )}
              </div>

              {/* Generated QR Code (shown after generation) */}
              {generated && (
                <div className="flex flex-col items-center mt-8 pt-8 border-t border-gray-200">
                  <h3 className="text-xl font-semibold text-gray-700 mb-4">Generated QR Code</h3>
                  <div 
                    className="p-6 rounded-lg shadow-lg border-2 border-indigo-300"
                    style={{ backgroundColor: bgColor }}
                  >
                    <QRCode
                      id="qr-code-generated"
                      value={qrValue}
                      size={size}
                      bgColor={bgColor}
                      fgColor={fgColor}
                      level={level}
                      style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
                      viewBox={`0 0 ${size} ${size}`}
                    />
                  </div>
                  <p className="mt-4 text-sm text-gray-600 text-center max-w-md">
                    This QR code has been saved to your history
                  </p>
                </div>
              )}
            </div>

            {/* Right Side - Demo Preview (Desktop/Large Screens) */}
            <div className="hidden lg:block">
              <div className="bg-white rounded-lg shadow-xl p-8 sticky top-8">
                <h3 className="text-xl font-semibold text-gray-700 mb-4 text-center">
                  Live Preview
                </h3>
                <div className="flex flex-col items-center">
                  <div 
                    className="p-6 rounded-lg shadow-lg border-2 border-gray-200"
                    style={{ backgroundColor: bgColor }}
                  >
                    <QRCode
                      id="qr-code-demo"
                      value={demoText}
                      size={Math.min(size, 300)}
                      bgColor={bgColor}
                      fgColor={fgColor}
                      level={level}
                      style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
                      viewBox={`0 0 ${Math.min(size, 300)} ${Math.min(size, 300)}`}
                    />
                  </div>
                  <p className="mt-4 text-xs text-gray-500 text-center">
                    Preview updates in real-time with your styling
                  </p>
                </div>
              </div>
            </div>

            {/* Mobile Demo Preview (Small Screens) */}
            <div className="lg:hidden bg-white rounded-lg shadow-xl p-8">
              <h3 className="text-xl font-semibold text-gray-700 mb-4 text-center">
                Live Preview
              </h3>
              <div className="flex flex-col items-center">
                <div 
                  className="p-6 rounded-lg shadow-lg border-2 border-gray-200"
                  style={{ backgroundColor: bgColor }}
                >
                  <QRCode
                    id="qr-code-demo-mobile"
                    value={demoText}
                    size={Math.min(size, 250)}
                    bgColor={bgColor}
                    fgColor={fgColor}
                    level={level}
                    style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
                    viewBox={`0 0 ${Math.min(size, 250)} ${Math.min(size, 250)}`}
                  />
                </div>
                <p className="mt-4 text-xs text-gray-500 text-center">
                  Preview updates in real-time with your styling
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
