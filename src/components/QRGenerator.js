import React, { useState } from 'react';
import QRCode from 'react-qr-code';

const QRGenerator = ({ user }) => {
  const [qrValue, setQrValue] = useState('');
  const [generated, setGenerated] = useState(false);

  const handleGenerate = () => {
    if (qrValue.trim()) {
      setGenerated(true);
    } else {
      alert('Please enter a value to generate QR code');
    }
  };

  const handleDownload = () => {
    const svg = document.getElementById('qr-code-svg');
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
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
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
                setGenerated(false);
              }}
              placeholder="Enter text, URL, or any data to generate QR code..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
              rows="4"
            />
          </div>

          <div className="flex gap-4 mb-8">
            <button
              onClick={handleGenerate}
              disabled={!qrValue.trim()}
              className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
            >
              Generate QR Code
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

          {generated && qrValue.trim() && (
            <div className="flex flex-col items-center">
              <div className="bg-white p-6 rounded-lg shadow-lg border-2 border-gray-200">
                <QRCode
                  id="qr-code-svg"
                  value={qrValue}
                  size={256}
                  style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
                  viewBox="0 0 256 256"
                />
              </div>
              <p className="mt-4 text-sm text-gray-600 text-center max-w-md">
                Scan this QR code with your device camera or any QR code scanner
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QRGenerator;
