
import React, { useRef, useState } from 'react';

interface FileUploaderProps {
  onFileSelect: (file: File) => void;
  onManualSubmit: (text: string) => void;
  isLoading: boolean;
}

const FileUploader: React.FC<FileUploaderProps> = ({ onFileSelect, onManualSubmit, isLoading }) => {
  const [dragActive, setDragActive] = useState(false);
  const [mode, setMode] = useState<'upload' | 'manual'>('upload');
  const [manualText, setManualText] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) onFileSelect(e.target.files[0]);
  };

  const handleBoxClick = () => {
    if (mode === 'upload' && !isLoading) {
      inputRef.current?.click();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 pt-16 pb-12 animate-in slide-in-from-bottom duration-1000">
      <div className="text-center mb-10">
        <h2 className="text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
          Analyze Your <span className="gradient-text">Customer Pulse</span>
        </h2>
        <p className="text-slate-500 text-lg max-w-2xl mx-auto">
          Enterprise sentiment engine powered by Gemini AI. Transform raw text into strategic board-ready reports.
        </p>
      </div>

      {/* Mode Switcher */}
      <div className="flex justify-center mb-8">
        <div className="bg-white p-1 rounded-xl border border-slate-200 shadow-sm flex">
            <button 
                onClick={() => setMode('upload')}
                className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${mode === 'upload' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-500 hover:text-slate-800'}`}
            >
                <i className="fas fa-file-upload mr-2"></i> File Upload
            </button>
            <button 
                onClick={() => setMode('manual')}
                className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${mode === 'manual' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-500 hover:text-slate-800'}`}
            >
                <i className="fas fa-keyboard mr-2"></i> Manual Entry
            </button>
        </div>
      </div>

      {mode === 'upload' ? (
        <div 
          className={`relative group transition-all duration-300 border-2 border-dashed rounded-3xl p-16 flex flex-col items-center justify-center bg-white cursor-pointer ${dragActive ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-blue-400 hover:bg-slate-50 shadow-xl shadow-slate-200/50'}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={handleBoxClick}
        >
          <input 
            ref={inputRef}
            type="file" 
            className="hidden" 
            onChange={handleChange}
            accept=".csv,.txt,.json,.pdf,.docx,.xlsx"
            disabled={isLoading}
          />
          
          <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-400/50 mb-6 group-hover:scale-110 transition-transform">
            <i className="fas fa-cloud-upload-alt text-white text-3xl"></i>
          </div>

          <h3 className="text-xl font-bold text-slate-900 mb-2 text-center">Click or Drag repository here</h3>
          <p className="text-slate-400 mb-8 text-center max-w-xs">AI will automatically parse structure and analyze sentiment flow.</p>

          <button 
            className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl active:scale-95 flex items-center gap-3 pointer-events-none"
          >
            {isLoading ? <><i className="fas fa-circle-notch fa-spin"></i> Initializing...</> : <><i className="fas fa-plus"></i> Select Feedback File</>}
          </button>

          {dragActive && (
            <div className="absolute inset-0 rounded-3xl bg-blue-500 bg-opacity-5 pointer-events-none border-2 border-blue-500 animate-pulse"></div>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-8 space-y-6 animate-in fade-in zoom-in duration-300">
            <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Customer Feedback Content</label>
                <textarea 
                    value={manualText}
                    onChange={(e) => setManualText(e.target.value)}
                    placeholder="Paste customer reviews, survey responses, or meeting transcripts here..."
                    className="w-full h-64 p-6 bg-slate-50 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none text-slate-800"
                ></textarea>
            </div>
            <div className="flex justify-end gap-4">
                <button 
                    onClick={() => setManualText('')}
                    className="px-6 py-3 text-slate-500 font-bold hover:text-slate-800 transition-colors"
                >
                    Clear Text
                </button>
                <button 
                    disabled={isLoading || !manualText.trim()}
                    onClick={() => onManualSubmit(manualText)}
                    className="px-10 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3"
                >
                    {isLoading ? <><i className="fas fa-circle-notch fa-spin"></i> Analyzing...</> : <><i className="fas fa-magic"></i> Run Intelligence Engine</>}
                </button>
            </div>
        </div>
      )}

      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center text-blue-600 mb-4"><i className="fas fa-bolt"></i></div>
          <h4 className="font-bold text-slate-900 mb-1">Ultra Fast</h4>
          <p className="text-sm text-slate-500">Processing complex datasets in milliseconds.</p>
        </div>
        <div className="flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center text-purple-600 mb-4"><i className="fas fa-shield-alt"></i></div>
          <h4 className="font-bold text-slate-900 mb-1">Secure & Private</h4>
          <p className="text-sm text-slate-500">Enterprise data encryption standard.</p>
        </div>
        <div className="flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center text-emerald-600 mb-4"><i className="fas fa-chart-line"></i></div>
          <h4 className="font-bold text-slate-900 mb-1">Growth Insights</h4>
          <p className="text-sm text-slate-500">Actionable board-ready recommendations.</p>
        </div>
      </div>
    </div>
  );
};

export default FileUploader;
