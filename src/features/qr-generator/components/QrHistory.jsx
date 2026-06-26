import React from 'react';
import { 
  History, 
  Trash2, 
  Download, 
  RotateCcw, 
  Link2, 
  Wifi, 
  User, 
  Mail, 
  Phone, 
  MessageSquare,
  ChevronRight
} from 'lucide-react';

const ICON_MAP = {
  url: Link2,
  wifi: Wifi,
  vcard: User,
  email: Mail,
  phone: Phone,
  sms: MessageSquare
};

const LABEL_MAP = {
  url: 'URL / Text',
  wifi: 'Wi-Fi Network',
  vcard: 'Contact Card',
  email: 'Email Draft',
  phone: 'Phone Call',
  sms: 'SMS Message'
};

const QrHistory = ({ history, setHistory, onLoadItem }) => {
  const handleDeleteItem = (id, e) => {
    e.stopPropagation();
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all saved QR codes from history?')) {
      setHistory([]);
    }
  };

  const handleDownload = (item, e) => {
    e.stopPropagation();
    const link = document.createElement('a');
    link.href = item.preview;
    link.download = `Saved-QR-${item.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatTimestamp = (ts) => {
    try {
      const date = new Date(ts);
      return date.toLocaleDateString(undefined, { 
        month: 'short', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit' 
      });
    } catch {
      return 'Recent';
    }
  };

  if (!history || history.length === 0) {
    return (
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/50 dark:border-slate-800/50 shadow-xl transition-all duration-300">
        <div className="text-center py-8">
          <History className="w-10 h-10 text-slate-300 dark:text-slate-700 mx-auto mb-3 animate-pulse" />
          <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">No Generation History</h3>
          <p className="text-xs text-slate-400 dark:text-slate-600 mt-1 max-w-[280px] mx-auto">
            Your generated and downloaded QR codes will appear here for quick access later.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/50 dark:border-slate-800/50 shadow-xl transition-all duration-300">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <span className="p-2 rounded-xl bg-blue-500/10 text-blue-500 dark:bg-blue-400/10 dark:text-blue-400">
            <History className="w-5 h-5" />
          </span>
          Generation History
        </h2>
        <button
          onClick={handleClearAll}
          className="text-xs font-semibold text-red-500 hover:text-red-600 dark:hover:text-red-400 flex items-center gap-1 cursor-pointer transition-colors duration-150 py-1 px-2.5 rounded-lg hover:bg-red-55/10"
        >
          Clear History
        </button>
      </div>

      {/* History Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[480px] overflow-y-auto pr-1">
        {history.map((item) => {
          const Icon = ICON_MAP[item.contentType] || Link2;
          return (
            <div
              key={item.id}
              onClick={() => onLoadItem(item)}
              className="flex items-center justify-between p-3.5 bg-slate-50 dark:bg-slate-950/40 hover:bg-white dark:hover:bg-slate-950 border border-slate-200/40 dark:border-slate-800/40 hover:border-blue-400/60 dark:hover:border-blue-500/40 rounded-2xl cursor-pointer transition-all duration-200 group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                {/* Thumbnail Preview */}
                <div className="w-12 h-12 bg-white rounded-lg p-1.5 border border-slate-200/60 flex items-center justify-center shrink-0">
                  <img src={item.preview} alt="QR Thumbnail" className="max-w-full max-h-full object-contain" />
                </div>

                {/* Details */}
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="p-0.5 bg-blue-500/10 text-blue-500 rounded text-[9px] font-bold uppercase tracking-wider shrink-0 flex items-center justify-center">
                      <Icon className="w-2.5 h-2.5" />
                    </span>
                    <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500">
                      {LABEL_MAP[item.contentType] || 'QR Code'}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 truncate max-w-[150px] sm:max-w-[200px]">
                    {item.text}
                  </p>
                  <span className="text-[10px] text-slate-400 dark:text-slate-600 block">
                    {formatTimestamp(item.timestamp)}
                  </span>
                </div>
              </div>

              {/* Action Tools */}
              <div className="flex items-center gap-1 shrink-0 opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                <button
                  onClick={(e) => handleDownload(item, e)}
                  className="p-2 rounded-xl bg-slate-200/50 hover:bg-slate-200 dark:bg-slate-800/50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-blue-500 dark:hover:text-blue-400 transition-all duration-150 cursor-pointer"
                  title="Download PNG image"
                >
                  <Download className="w-4 h-4" />
                </button>
                <button
                  onClick={(e) => handleDeleteItem(item.id, e)}
                  className="p-2 rounded-xl bg-slate-200/50 hover:bg-red-500/10 dark:bg-slate-800/50 dark:hover:bg-red-500/10 text-slate-600 dark:text-slate-400 hover:text-red-550 dark:hover:text-red-400 transition-all duration-150 cursor-pointer"
                  title="Remove from history"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <ChevronRight className="w-4 h-4 text-slate-300 dark:text-slate-700 ml-1" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default QrHistory;
