import React from 'react';
import { 
  Link2, 
  Wifi, 
  User, 
  Mail, 
  Phone, 
  MessageSquare,
  FileText
} from 'lucide-react';

const TABS = [
  { id: 'url', label: 'URL / Text', icon: Link2 },
  { id: 'wifi', label: 'Wi-Fi', icon: Wifi },
  { id: 'vcard', label: 'Contact', icon: User },
  { id: 'email', label: 'Email', icon: Mail },
  { id: 'phone', label: 'Phone', icon: Phone },
  { id: 'sms', label: 'SMS', icon: MessageSquare }
];

const QrForm = ({ contentType, setContentType, formData, updateFormData }) => {
  const handleInputChange = (field, value) => {
    updateFormData(contentType, { [field]: value });
  };

  return (
    <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/50 dark:border-slate-800/50 shadow-xl transition-all duration-300">
      <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2">
        <span className="p-2 rounded-xl bg-blue-500/10 text-blue-500 dark:bg-blue-400/10 dark:text-blue-400">
          <FileText className="w-5 h-5" />
        </span>
        1. Choose Content Type
      </h2>

      {/* Content Type Tabs Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mb-8">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = contentType === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setContentType(tab.id)}
              className={`flex flex-col items-center justify-center py-3 px-2 rounded-2xl border transition-all duration-200 cursor-pointer ${
                isActive 
                  ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/20 scale-105' 
                  : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200/60 dark:border-slate-700/50 text-slate-600 dark:text-slate-400 hover:border-blue-400 dark:hover:border-blue-500/50 hover:bg-white dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-5 h-5 mb-1.5" />
              <span className="text-[11px] font-medium text-center">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Dynamic Content Input Form */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-2">
          Enter Details
        </h3>

        {/* URL / Text Form */}
        {contentType === 'url' && (
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">
              URL or Plain Text
            </label>
            <textarea
              required
              rows={4}
              value={formData.url.text || ''}
              onChange={(e) => handleInputChange('text', e.target.value)}
              placeholder="https://example.com or enter your text message here..."
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 placeholder:text-slate-400 dark:placeholder:text-slate-600"
            />
          </div>
        )}

        {/* Wi-Fi Form */}
        {contentType === 'wifi' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                SSID (Network Name)
              </label>
              <input
                type="text"
                required
                value={formData.wifi.ssid || ''}
                onChange={(e) => handleInputChange('ssid', e.target.value)}
                placeholder="Enter Wi-Fi network name"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={formData.wifi.password || ''}
                onChange={(e) => handleInputChange('password', e.target.value)}
                disabled={formData.wifi.encryption === 'none'}
                placeholder={formData.wifi.encryption === 'none' ? 'No password required' : 'Enter Wi-Fi password'}
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 disabled:opacity-50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Network Security
              </label>
              <select
                value={formData.wifi.encryption || 'WPA'}
                onChange={(e) => handleInputChange('encryption', e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
              >
                <option value="WPA">WPA / WPA2</option>
                <option value="WEP">WEP</option>
                <option value="none">Unsecured (None)</option>
              </select>
            </div>
            <div className="md:col-span-2 flex items-center gap-2 mt-2">
              <input
                type="checkbox"
                id="wifi-hidden"
                checked={formData.wifi.hidden || false}
                onChange={(e) => handleInputChange('hidden', e.target.checked)}
                className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300"
              />
              <label htmlFor="wifi-hidden" className="text-sm font-medium text-slate-600 dark:text-slate-400 cursor-pointer">
                This is a hidden network
              </label>
            </div>
          </div>
        )}

        {/* Contact (vCard) Form */}
        {contentType === 'vcard' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                First Name
              </label>
              <input
                type="text"
                value={formData.vcard.firstName || ''}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                placeholder="John"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Last Name
              </label>
              <input
                type="text"
                value={formData.vcard.lastName || ''}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                placeholder="Doe"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Phone Number
              </label>
              <input
                type="tel"
                value={formData.vcard.phone || ''}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                placeholder="+1 (555) 000-0000"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={formData.vcard.email || ''}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="john@example.com"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Company / Organization
              </label>
              <input
                type="text"
                value={formData.vcard.company || ''}
                onChange={(e) => handleInputChange('company', e.target.value)}
                placeholder="Google"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Job Title
              </label>
              <input
                type="text"
                value={formData.vcard.title || ''}
                onChange={(e) => handleInputChange('title', e.target.value)}
                placeholder="Software Engineer"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Website
              </label>
              <input
                type="url"
                value={formData.vcard.website || ''}
                onChange={(e) => handleInputChange('website', e.target.value)}
                placeholder="https://example.com"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Postal Address
              </label>
              <input
                type="text"
                value={formData.vcard.address || ''}
                onChange={(e) => handleInputChange('address', e.target.value)}
                placeholder="1600 Amphitheatre Pkwy, Mountain View, CA"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
              />
            </div>
          </div>
        )}

        {/* Email Form */}
        {contentType === 'email' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Recipient Email
              </label>
              <input
                type="email"
                required
                value={formData.email.email || ''}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="recipient@example.com"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Subject
              </label>
              <input
                type="text"
                value={formData.email.subject || ''}
                onChange={(e) => handleInputChange('subject', e.target.value)}
                placeholder="Hello there!"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Email Body
              </label>
              <textarea
                rows={3}
                value={formData.email.body || ''}
                onChange={(e) => handleInputChange('body', e.target.value)}
                placeholder="Enter email body message here..."
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 placeholder:text-slate-400 dark:placeholder:text-slate-600"
              />
            </div>
          </div>
        )}

        {/* Phone Form */}
        {contentType === 'phone' && (
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">
              Phone Number
            </label>
            <input
              type="tel"
              required
              value={formData.phone.phone || ''}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              placeholder="+1 (555) 000-0000"
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
            />
          </div>
        )}

        {/* SMS Form */}
        {contentType === 'sms' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Recipient Phone Number
              </label>
              <input
                type="tel"
                required
                value={formData.sms.phone || ''}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                placeholder="+1 (555) 000-0000"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                Message Text
              </label>
              <textarea
                rows={3}
                value={formData.sms.message || ''}
                onChange={(e) => handleInputChange('message', e.target.value)}
                placeholder="Enter SMS message text here..."
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 placeholder:text-slate-400 dark:placeholder:text-slate-600"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QrForm;
