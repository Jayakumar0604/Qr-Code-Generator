import React, { useEffect, useRef, useState } from 'react';
import { drawQrCanvas, generateQrSVG } from '../utils/qrRenderer';
import { Download, Copy, Eye, Check, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

const QrPreview = ({ text, options, onSaveToHistory }) => {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showLaser, setShowLaser] = useState(true);

  // Redraw canvas whenever text or rendering options change
  useEffect(() => {
    let active = true;
    
    if (canvasRef.current && text) {
      setIsDrawing(true);
      // If a logo is enabled, force Error Correction Level to 'H'
      const activeOptions = {
        ...options,
        errorCorrectionLevel: (options.logoPreset !== 'none' || options.logoFile) ? 'H' : options.errorCorrectionLevel
      };

      drawQrCanvas(canvasRef.current, text, activeOptions)
        .then(() => {
          if (active) setIsDrawing(false);
        })
        .catch((err) => {
          console.error('Canvas draw failed:', err);
          if (active) setIsDrawing(false);
        });
    }

    return () => {
      active = false;
    };
  }, [text, options]);

  const handleDownloadPNG = () => {
    if (!canvasRef.current) return;
    
    // Save to history list first
    const pngUrl = canvasRef.current.toDataURL('image/png');
    if (onSaveToHistory) {
      onSaveToHistory(pngUrl);
    }

    // Trigger local download link
    const link = document.createElement('a');
    link.href = pngUrl;
    link.download = `Qreative-QR-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Delightful celebration confetti
    confetti({
      particleCount: 100,
      spread: 60,
      colors: [options.fgColor, options.fgColorEnd || options.fgColor, '#10b981', '#3b82f6'],
      origin: { y: 0.7 }
    });
  };

  const handleDownloadSVG = () => {
    if (!text) return;
    
    // If a logo is enabled, force Error Correction Level to 'H'
    const activeOptions = {
      ...options,
      errorCorrectionLevel: (options.logoPreset !== 'none' || options.logoFile) ? 'H' : options.errorCorrectionLevel
    };

    const svgContent = generateQrSVG(text, activeOptions);
    const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `Qreative-QR-${Date.now()}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    // Celebratory confetti
    confetti({
      particleCount: 80,
      spread: 50,
      colors: [options.fgColor, options.fgColorEnd || options.fgColor, '#10b981'],
      origin: { y: 0.7 }
    });
  };

  const handleCopyToClipboard = () => {
    if (!canvasRef.current) return;
    
    try {
      canvasRef.current.toBlob((blob) => {
        if (blob) {
          const item = new ClipboardItem({ 'image/png': blob });
          navigator.clipboard.write([item])
            .then(() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            })
            .catch((err) => {
              console.error('Clipboard write permission issues:', err);
            });
        }
      });
    } catch (e) {
      console.error('Unable to copy blob image to clipboard:', e);
    }
  };

  return (
    <div className="lg:sticky lg:top-8 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/50 dark:border-slate-800/50 shadow-xl transition-all duration-300 flex flex-col items-center">
      <h2 className="w-full text-xl font-bold text-slate-800 dark:text-slate-100 mb-6 flex items-center justify-between">
        <span className="flex items-center gap-2">
          <span className="p-2 rounded-xl bg-blue-500/10 text-blue-500 dark:bg-blue-400/10 dark:text-blue-400">
            <Eye className="w-5 h-5" />
          </span>
          QR Code Preview
        </span>
        {text && (
          <button
            onClick={() => setShowLaser(!showLaser)}
            className={`text-xs font-semibold px-2.5 py-1 rounded-lg border cursor-pointer transition-colors duration-200 ${
              showLaser 
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400' 
                : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400'
            }`}
          >
            Scanner Overlay
          </button>
        )}
      </h2>

      {/* Main Preview Container */}
      <div className="relative w-64 h-64 md:w-72 md:h-72 bg-slate-50 dark:bg-slate-950 rounded-2xl flex items-center justify-center overflow-hidden border border-slate-200/40 dark:border-slate-800/40 p-4 mb-6 shadow-inner group">
        {!text ? (
          <div className="text-center p-6 space-y-2">
            <Sparkles className="w-10 h-10 text-slate-300 dark:text-slate-700 mx-auto animate-pulse" />
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Awaiting QR Data</p>
            <p className="text-xs text-slate-400 dark:text-slate-600">Enter details in the editor to draw the custom QR matrix.</p>
          </div>
        ) : (
          <>
            <canvas 
              ref={canvasRef} 
              className="w-full h-full max-w-full rounded-xl transition-all duration-300 group-hover:scale-[1.02]"
              style={{ display: isDrawing ? 'none' : 'block' }}
            />
            {isDrawing && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-50/80 dark:bg-slate-950/80">
                <div className="w-8 h-8 rounded-full border-3 border-blue-500/30 border-t-blue-500 animate-spin" />
              </div>
            )}
            
            {/* Holographic scanner overlay style */}
            {showLaser && !isDrawing && (
              <div className="absolute inset-4 pointer-events-none border border-emerald-500/20 rounded-xl">
                {/* 4 corner brackets */}
                <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-emerald-500" />
                <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-emerald-500" />
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-emerald-500" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-emerald-500" />
                
                {/* Sweeping laser line */}
                <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_8px_rgba(52,211,153,0.8)] animate-laser-sweep" />
              </div>
            )}
          </>
        )}
      </div>

      {/* Action Buttons */}
      <div className="w-full space-y-2.5">
        <button
          onClick={handleDownloadPNG}
          disabled={!text || isDrawing}
          className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 dark:disabled:bg-slate-800 disabled:text-slate-400 text-white font-bold shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 disabled:shadow-none cursor-pointer transition-all duration-200"
        >
          <Download className="w-5 h-5" />
          Download PNG Image
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={handleDownloadSVG}
            disabled={!text || isDrawing}
            className="flex items-center justify-center gap-1.5 py-3 rounded-2xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-800 disabled:bg-slate-200 dark:disabled:bg-slate-800 disabled:text-slate-400 border border-slate-200/50 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-semibold cursor-pointer transition-all duration-200"
            title="Download vector graphic SVG file"
          >
            <Sparkles className="w-4 h-4 text-amber-500" />
            Vector SVG
          </button>
          
          <button
            onClick={handleCopyToClipboard}
            disabled={!text || isDrawing}
            className="flex items-center justify-center gap-1.5 py-3 rounded-2xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-800 disabled:bg-slate-200 dark:disabled:bg-slate-800 disabled:text-slate-400 border border-slate-200/50 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-semibold cursor-pointer transition-all duration-200"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-500" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Image
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default QrPreview;
