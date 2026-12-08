import { useLocation, Link } from 'react-router-dom';
import { CheckCircle, Copy, Share2, Download, Sparkles, ArrowLeft, QrCode } from 'lucide-react';
import { useState } from 'react';
import QRCode from 'qrcode.react';
import BrandLogo from '../components/BrandLogo';

export default function RegistrationSuccess() {
  const location = useLocation();
  const { registration } = location.state || {};
  const [copied, setCopied] = useState(false);

  const referralLink = `${window.location.origin}/register?ref=${registration?.referralCode || ''}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOnWhatsApp = () => {
    const text = `Hey! I just registered for "Build Your First AI Project in 60 Minutes" workshop. You should too! Register here: ${referralLink}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const downloadQR = () => {
    const canvas = document.getElementById('qr-code') as HTMLCanvasElement;
    if (canvas) {
      const link = document.createElement('a');
      link.download = 'referral-qr.png';
      link.href = canvas.toDataURL();
      link.click();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-white border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <BrandLogo className="h-9 w-auto" />
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-text hover:text-text transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Workshop Home
          </Link>
        </div>
      </header>

      <div className="py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-100 rounded-full mb-4 ring-8 ring-primary-50">
              <CheckCircle className="h-10 w-10 text-primary-600" />
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary-700 bg-primary-50 px-3 py-1 rounded-full mb-3 block mx-auto">
              <Sparkles className="h-3.5 w-3.5" />
              Seat Confirmed
            </div>
            <h1 className="text-3xl font-bold mb-2">Congratulations! You're Registered</h1>
            <p className="text-muted-text">Your spot for the AI workshop is confirmed</p>
          </div>

          <div className="card mb-6">
            <div className="space-y-4">
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-text">Name</span>
                <span className="font-medium">{registration?.fullName || 'Student'}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-text">Registration ID</span>
                <span className="font-medium font-mono">{registration?.registrationCode || 'N/A'}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-text">Workshop</span>
                <span className="font-medium">Build Your First AI Project in 60 Minutes</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-muted-text">Status</span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary-50 text-primary-700">
                  <CheckCircle className="h-3.5 w-3.5" />
                  Confirmed
                </span>
              </div>
            </div>
          </div>

          <div className="card mb-6">
            <div className="flex items-center gap-2 mb-2">
              <QrCode className="h-5 w-5 text-primary-600" />
              <h2 className="text-xl font-semibold">Share with Friends</h2>
            </div>
            <p className="text-muted-text text-sm mb-4">
              Help your friends discover this workshop by sharing your referral link or QR code
            </p>

            <div className="bg-gray-50 p-4 rounded-lg border border-border mb-4">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={referralLink}
                  readOnly
                  className="flex-1 bg-transparent border-none text-sm focus:outline-none"
                />
                <button
                  onClick={copyToClipboard}
                  className="flex items-center gap-2 px-3 py-2 bg-white border border-border rounded-lg hover:bg-gray-50 text-sm font-medium"
                >
                  <Copy className="h-4 w-4" />
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={shareOnWhatsApp}
                className="flex-1 btn btn-primary flex items-center justify-center gap-2"
              >
                <Share2 className="h-4 w-4" />
                Share on WhatsApp
              </button>
              <button
                onClick={downloadQR}
                className="flex-1 btn btn-secondary flex items-center justify-center gap-2"
              >
                <Download className="h-4 w-4" />
                Download QR
              </button>
            </div>

            <div className="mt-6 flex justify-center">
              <div className="bg-white p-4 rounded-xl border border-border shadow-sm">
                <QRCode
                  id="qr-code"
                  value={referralLink}
                  size={150}
                  level="M"
                  includeMargin={true}
                />
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link to="/" className="text-primary-600 hover:underline font-medium">
              Return to Workshop Page
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
