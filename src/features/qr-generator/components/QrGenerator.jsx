import React, { useState, useEffect } from 'react';
import QrForm from './QrForm';
import QrCustomizer from './QrCustomizer';
import QrPreview from './QrPreview';
import QrHistory from './QrHistory';
import { useLocalStorage } from '../../../hooks/useLocalStorage';
import { 
  encodeWiFi, 
  encodeVCard, 
  encodeEmail, 
  encodeSMS, 
  encodePhone 
} from '../utils/dataEncoders';
import { Sun, Moon, Sparkles, QrCode } from 'lucide-react';

const INITIAL_FORM_DATA = {
  url: { text: '' },
  wifi: { ssid: '', password: '', encryption: 'WPA', hidden: false },
  vcard: { firstName: '', lastName: '', phone: '', email: '', company: '', title: '', website: '', address: '' },
  email: { email: '', subject: '', body: '' },
  phone: { phone: '' },
  sms: { phone: '', message: '' }
};

const INITIAL_OPTIONS = {
  errorCorrectionLevel: 'H',
  margin: 4,
  size: 512,
  dotsStyle: 'square',
  eyeStyle: 'square',
  fgType: 'solid',
  fgColor: '#0f172a',
  fgColorEnd: '',
  gradientType: 'linear',
  bgColor: '#ffffff',
  bgOpacity: 1.0,
  logoPreset: 'none',
  logoFile: null,
  logoSize: 0.22,
  logoBg: true
};

const QrGenerator = () => {
  const [contentType, setContentType] = useState('url');
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [options, setOptions] = useState(INITIAL_OPTIONS);
  const [theme, setTheme] = useLocalStorage('qr_theme', 'dark');
  const [history, setHistory] = useLocalStorage('qr_history', []);

  // Set dark theme class on document element
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Update specific fields inside formData
  const updateFormData = (type, fields) => {
    setFormData(prev => ({
      ...prev,
      [type]: {
        ...prev[type],
        ...fields
      }
    }));
  };

  // Convert raw form inputs into encoded QR code text strings
  const getEncodedText = () => {
    switch (contentType) {
      case 'url':
        return formData.url.text;
      case 'wifi':
        return encodeWiFi(formData.wifi);
      case 'vcard':
        return encodeVCard(formData.vcard);
      case 'email':
        return encodeEmail(formData.email);
      case 'phone':
        return encodePhone(formData.phone.phone);
      case 'sms':
        return encodeSMS(formData.sms);
      default:
        return '';
    }
  };

  const encodedText = getEncodedText();

  // Save successful generation snapshot to localStorage history
  const handleSaveToHistory = (pngPreviewUrl) => {
    // Check if item already exists in history to avoid spamming
    const isDuplicate = history.some(item => item.preview === pngPreviewUrl);
    if (isDuplicate) return;

    const newItem = {
      id: Date.now().toString(),
      text: encodedText,
      contentType,
      formData: JSON.parse(JSON.stringify(formData)),
      options: { ...options }, // Store customization settings
      preview: pngPreviewUrl,
      timestamp: Date.now()
    };
    
    // Cap history list at 10 items to save space
    setHistory(prev => [newItem, ...prev.slice(0, 9)]);
  };

  // Restores state when a user clicks a history item
  const handleLoadItem = (item) => {
    if (item.contentType) setContentType(item.contentType);
    if (item.formData) setFormData(item.formData);
    if (item.options) setOptions(item.options);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 pb-16">
      
      {/* Decorative gradient glowing backgrounds */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-blue-500/10 dark:bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-20 right-1/4 w-[400px] h-[400px] bg-purple-500/10 dark:bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Navigation Header */}
      <header className="border-b border-slate-200/40 dark:border-slate-800/40 bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl sticky top-0 z-50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <span className="p-2.5 rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/20">
              <QrCode className="w-5 h-5" />
            </span>
            <div>
              <h1 className="text-lg font-black tracking-tight bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
                QREATIVE QR
              </h1>
              <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 tracking-widest block uppercase">
                Premium Generator v2.0
              </span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-1 bg-slate-100 dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/60 rounded-xl px-2.5 py-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Unique Styles Allowed</span>
            </div>
            
            {/* Dark/Light mode toggle */}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 cursor-pointer transition-all duration-200"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Main Panel Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Page Titles */}
        <div className="text-center sm:text-left mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Design Your <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Perfect QR Code</span>
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
            Choose a preset content structure, select custom foreground gradients, style the corner eyes, embed logo centerpieces, and export high-resolution vector SVGs or PNG files.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Editor Inputs Panel */}
          <div className="lg:col-span-7 space-y-6">
            
            <QrForm 
              contentType={contentType} 
              setContentType={setContentType} 
              formData={formData} 
              updateFormData={updateFormData} 
            />

            <QrCustomizer 
              options={options} 
              setOptions={setOptions} 
            />

          </div>

          {/* Right Floating Live Preview & History Panel */}
          <div className="lg:col-span-5 space-y-6">
            
            <QrPreview 
              text={encodedText} 
              options={options} 
              onSaveToHistory={handleSaveToHistory} 
            />

            <QrHistory 
              history={history} 
              setHistory={setHistory} 
              onLoadItem={handleLoadItem} 
            />

          </div>

        </div>

      </main>

    </div>
  );
};

export default QrGenerator;
