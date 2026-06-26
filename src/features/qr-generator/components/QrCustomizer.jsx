import React, { useRef } from 'react';
import { 
  Palette, 
  Grid3X3, 
  Image as ImageIcon, 
  Sliders, 
  Upload, 
  Trash2 
} from 'lucide-react';

const PRESET_PALETTES = [
  { name: 'Midnight', fgType: 'solid', fgColor: '#0f172a', fgColorEnd: '', gradientType: 'linear' },
  { name: 'Classic Black', fgType: 'solid', fgColor: '#000000', fgColorEnd: '', gradientType: 'linear' },
  { name: 'Cyberpunk', fgType: 'gradient', fgColor: '#ec4899', fgColorEnd: '#8b5cf6', gradientType: 'linear' },
  { name: 'Sunset Glow', fgType: 'gradient', fgColor: '#f97316', fgColorEnd: '#ec4899', gradientType: 'linear' },
  { name: 'Ocean Breeze', fgType: 'gradient', fgColor: '#06b6d4', fgColorEnd: '#3b82f6', gradientType: 'diagonal' },
  { name: 'Emerald Forest', fgType: 'gradient', fgColor: '#10b981', fgColorEnd: '#059669', gradientType: 'linear' }
];

const QrCustomizer = ({ options, setOptions }) => {
  const fileInputRef = useRef(null);

  const updateOption = (key, value) => {
    setOptions(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handlePaletteSelect = (palette) => {
    setOptions(prev => ({
      ...prev,
      fgType: palette.fgType,
      fgColor: palette.fgColor,
      fgColorEnd: palette.fgColorEnd,
      gradientType: palette.gradientType
    }));
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setOptions(prev => ({
          ...prev,
          logoPreset: 'none',
          logoFile: event.target.result // Base64 Data URL
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const clearLogoFile = () => {
    if (fileInputRef.current) fileInputRef.current.value = '';
    updateOption('logoFile', null);
  };

  return (
    <div className="space-y-6">
      
      {/* 2. Color & Styling Card */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/50 dark:border-slate-800/50 shadow-xl">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2">
          <span className="p-2 rounded-xl bg-purple-500/10 text-purple-500 dark:bg-purple-400/10 dark:text-purple-400">
            <Palette className="w-5 h-5" />
          </span>
          2. Color & Theme
        </h2>

        {/* Quick Presets */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-500 dark:text-slate-400 mb-2.5">
            Quick Presets
          </label>
          <div className="flex flex-wrap gap-2">
            {PRESET_PALETTES.map((preset) => (
              <button
                key={preset.name}
                onClick={() => handlePaletteSelect(preset)}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/50 hover:border-slate-300 dark:hover:border-slate-600 transition-all duration-200 cursor-pointer text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                <span 
                  className="w-4.5 h-4.5 rounded-full border border-slate-200 dark:border-slate-700 block"
                  style={{
                    background: preset.fgType === 'gradient'
                      ? `linear-gradient(135deg, ${preset.fgColor}, ${preset.fgColorEnd})`
                      : preset.fgColor
                  }}
                />
                {preset.name}
              </button>
            ))}
          </div>
        </div>

        {/* Foreground Style Pickers */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-500 dark:text-slate-400 mb-2">
              Foreground Style
            </label>
            <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800/50">
              <button
                type="button"
                onClick={() => updateOption('fgType', 'solid')}
                className={`py-2 text-sm font-semibold rounded-xl cursor-pointer transition-all duration-200 ${
                  options.fgType === 'solid'
                    ? 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                Solid Color
              </button>
              <button
                type="button"
                onClick={() => updateOption('fgType', 'gradient')}
                className={`py-2 text-sm font-semibold rounded-xl cursor-pointer transition-all duration-200 ${
                  options.fgType === 'gradient'
                    ? 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                Color Gradient
              </button>
            </div>
          </div>

          {/* Color pickers row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                {options.fgType === 'gradient' ? 'Gradient Start' : 'QR Color'}
              </label>
              <div className="flex items-center gap-2 bg-white dark:bg-slate-950 p-2.5 rounded-2xl border border-slate-200 dark:border-slate-850">
                <input
                  type="color"
                  value={options.fgColor}
                  onChange={(e) => updateOption('fgColor', e.target.value)}
                  className="w-10 h-10 border-0 rounded-xl cursor-pointer p-0 overflow-hidden"
                />
                <input
                  type="text"
                  value={options.fgColor}
                  onChange={(e) => updateOption('fgColor', e.target.value)}
                  className="bg-transparent text-sm font-medium text-slate-700 dark:text-slate-300 focus:outline-none w-full"
                />
              </div>
            </div>

            {options.fgType === 'gradient' && (
              <div>
                <label className="block text-sm font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                  Gradient End
                </label>
                <div className="flex items-center gap-2 bg-white dark:bg-slate-950 p-2.5 rounded-2xl border border-slate-200 dark:border-slate-850">
                  <input
                    type="color"
                    value={options.fgColorEnd || '#3b82f6'}
                    onChange={(e) => updateOption('fgColorEnd', e.target.value)}
                    className="w-10 h-10 border-0 rounded-xl cursor-pointer p-0 overflow-hidden"
                  />
                  <input
                    type="text"
                    value={options.fgColorEnd || ''}
                    onChange={(e) => updateOption('fgColorEnd', e.target.value)}
                    className="bg-transparent text-sm font-medium text-slate-700 dark:text-slate-300 focus:outline-none w-full"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Gradient settings */}
          {options.fgType === 'gradient' && (
            <div>
              <label className="block text-sm font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                Gradient Type
              </label>
              <select
                value={options.gradientType}
                onChange={(e) => updateOption('gradientType', e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-205"
              >
                <option value="linear">Horizontal Linear</option>
                <option value="diagonal">Diagonal Linear</option>
                <option value="radial">Radial Circular</option>
              </select>
            </div>
          )}

          {/* Background color and opacity */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800/80">
            <div>
              <label className="block text-sm font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                Background Color
              </label>
              <div className="flex items-center gap-2 bg-white dark:bg-slate-950 p-2.5 rounded-2xl border border-slate-200 dark:border-slate-850">
                <input
                  type="color"
                  value={options.bgColor}
                  onChange={(e) => updateOption('bgColor', e.target.value)}
                  className="w-10 h-10 border-0 rounded-xl cursor-pointer p-0 overflow-hidden"
                />
                <input
                  type="text"
                  value={options.bgColor}
                  onChange={(e) => updateOption('bgColor', e.target.value)}
                  className="bg-transparent text-sm font-medium text-slate-700 dark:text-slate-300 focus:outline-none w-full"
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-sm font-medium text-slate-500 dark:text-slate-400">
                  Background Opacity
                </label>
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {Math.round(options.bgOpacity * 100)}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="1.0"
                step="0.1"
                value={options.bgOpacity}
                onChange={(e) => updateOption('bgOpacity', parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 3. Shape & Dot Design Card */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/50 dark:border-slate-800/50 shadow-xl">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2">
          <span className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500 dark:bg-emerald-400/10 dark:text-emerald-400">
            <Grid3X3 className="w-5 h-5" />
          </span>
          3. Custom Patterns & Eyes
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Dots Style */}
          <div>
            <label className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-3">
              QR Code Dots Style
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'square', label: 'Classic Square' },
                { id: 'rounded', label: 'Soft Rounded' },
                { id: 'dots', label: 'Circular Dots' },
                { id: 'classy', label: 'Diamonds' }
              ].map((style) => (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => updateOption('dotsStyle', style.id)}
                  className={`py-3 px-2 rounded-xl border text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    options.dotsStyle === style.id
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-700 dark:text-emerald-400 shadow-sm shadow-emerald-500/5'
                      : 'bg-white dark:bg-slate-950 border-slate-200/80 dark:border-slate-800/80 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  {style.label}
                </button>
              ))}
            </div>
          </div>

          {/* Corner Eyes Style */}
          <div>
            <label className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-3">
              Corner Finder Eyes Style
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'square', label: 'Standard Square' },
                { id: 'rounded', label: 'Smooth Rounded' },
                { id: 'fully-rounded', label: 'Target Circles' },
                { id: 'shield', label: 'Shield Shape' }
              ].map((style) => (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => updateOption('eyeStyle', style.id)}
                  className={`py-3 px-2 rounded-xl border text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    options.eyeStyle === style.id
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-700 dark:text-emerald-400 shadow-sm shadow-emerald-500/5'
                      : 'bg-white dark:bg-slate-950 border-slate-200/80 dark:border-slate-800/80 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  {style.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4. Logo Centerpiece Card */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/50 dark:border-slate-800/50 shadow-xl">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2">
          <span className="p-2 rounded-xl bg-pink-500/10 text-pink-500 dark:bg-pink-400/10 dark:text-pink-400">
            <ImageIcon className="w-5 h-5" />
          </span>
          4. Center Logo Overlay
        </h2>

        {/* Logo Presets Grid */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-500 dark:text-slate-400 mb-3">
            Select Preset Icon
          </label>
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
            {[
              { id: 'none', label: 'None' },
              { id: 'wifi', label: 'Wi-Fi' },
              { id: 'github', label: 'GitHub' },
              { id: 'youtube', label: 'YouTube' },
              { id: 'mail', label: 'Mail' },
              { id: 'globe', label: 'Web' },
              { id: 'phone', label: 'Phone' }
            ].map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  updateOption('logoPreset', preset.id);
                  updateOption('logoFile', null); // Reset upload
                }}
                className={`py-2 px-1 rounded-xl border text-xs font-semibold cursor-pointer transition-all duration-200 text-center ${
                  options.logoPreset === preset.id && !options.logoFile
                    ? 'bg-pink-50 dark:bg-pink-950/20 border-pink-500 text-pink-600 dark:text-pink-400 shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200/80 dark:border-slate-800/80 text-slate-600 dark:text-slate-400'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Custom Logo Upload */}
        <div className="space-y-4">
          <label className="block text-sm font-medium text-slate-500 dark:text-slate-400">
            Or Upload Custom Image
          </label>
          
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleLogoUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current.click()}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-pink-500 hover:bg-pink-600 text-white font-semibold shadow-lg shadow-pink-500/10 cursor-pointer transition-all duration-200"
            >
              <Upload className="w-4 h-4" />
              Upload Image
            </button>

            {options.logoFile && (
              <div className="flex items-center justify-between w-full sm:w-auto bg-slate-50 dark:bg-slate-950 px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-850 gap-4">
                <img 
                  src={options.logoFile} 
                  alt="Custom logo thumb" 
                  className="w-8 h-8 rounded-lg object-contain bg-white border"
                />
                <button
                  type="button"
                  onClick={clearLogoFile}
                  className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white transition-all duration-200 cursor-pointer"
                  title="Remove logo image"
                >
                  <Trash2 className="w-4.5 h-4.5" />
                </button>
              </div>
            )}
          </div>

          {/* Logo Sizing & Card styling options */}
          {(options.logoPreset !== 'none' || options.logoFile) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800/80">
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-sm font-medium text-slate-500 dark:text-slate-400">
                    Logo Display Size
                  </label>
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {Math.round(options.logoSize * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0.15"
                  max="0.30"
                  step="0.01"
                  value={options.logoSize}
                  onChange={(e) => updateOption('logoSize', parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>

              <div className="flex items-center gap-2 mt-4 md:mt-6">
                <input
                  type="checkbox"
                  id="logo-bg"
                  checked={options.logoBg}
                  onChange={(e) => updateOption('logoBg', e.target.checked)}
                  className="w-4.5 h-4.5 rounded text-pink-600 focus:ring-pink-500 border-slate-300 cursor-pointer"
                />
                <label htmlFor="logo-bg" className="text-sm font-semibold text-slate-600 dark:text-slate-400 cursor-pointer select-none">
                  Draw shielding backing card
                </label>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 5. Advanced Settings Card */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/50 dark:border-slate-800/50 shadow-xl">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2">
          <span className="p-2 rounded-xl bg-amber-500/10 text-amber-500 dark:bg-amber-400/10 dark:text-amber-400">
            <Sliders className="w-5 h-5" />
          </span>
          5. Advanced Parameters
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Margin Size */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-semibold text-slate-600 dark:text-slate-300">
                Outer Margin Size
              </label>
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {options.margin} cells
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="8"
              step="1"
              value={options.margin}
              onChange={(e) => updateOption('margin', parseInt(e.target.value))}
              className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          {/* Error Correction Level */}
          <div>
            <label className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">
              Error Correction Level
            </label>
            <select
              value={options.errorCorrectionLevel}
              onChange={(e) => updateOption('errorCorrectionLevel', e.target.value)}
              disabled={options.logoPreset !== 'none' || options.logoFile !== null}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none disabled:opacity-60 text-sm font-medium"
            >
              <option value="L">L (7% Recovery)</option>
              <option value="M">M (15% Recovery)</option>
              <option value="Q">Q (25% Recovery)</option>
              <option value="H">H (30% Recovery - Recommended for logos)</option>
            </select>
            {(options.logoPreset !== 'none' || options.logoFile !== null) && (
              <span className="text-[10px] text-amber-500 font-medium mt-1.5 block">
                Forced to High (H) to keep QR readable with center logo.
              </span>
            )}
          </div>

          {/* Export Resolution Size */}
          <div>
            <label className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">
              Export Resolution Size
            </label>
            <select
              value={options.size}
              onChange={(e) => updateOption('size', parseInt(e.target.value))}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none text-sm font-medium"
            >
              <option value="256">256 x 256 px</option>
              <option value="512">512 x 512 px (Normal)</option>
              <option value="1024">1024 x 1024 px (High Quality)</option>
            </select>
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default QrCustomizer;
