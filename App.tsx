
import React, { useState, useCallback, useEffect } from 'react';
import Layout from './components/Layout';
import FileUploader from './components/FileUploader';
import Dashboard from './components/Dashboard';
import LoadingScreen from './components/LoadingScreen';
import { analyzeSentiment } from './services/geminiService';
import { SentimentReport, ProcessedFile } from './types';
import * as mammoth from 'mammoth';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [processedFile, setProcessedFile] = useState<ProcessedFile | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [usageCount, setUsageCount] = useState(0);
  const [showLimitModal, setShowLimitModal] = useState(false);

  // Initialize usage count from localStorage
  useEffect(() => {
    const savedCount = localStorage.getItem('sentipulse_usage_count');
    if (savedCount) {
      setUsageCount(parseInt(savedCount, 10));
    }
  }, []);

  const incrementUsage = () => {
    const newCount = usageCount + 1;
    setUsageCount(newCount);
    localStorage.setItem('sentipulse_usage_count', newCount.toString());
  };

  const handleAnalysis = async (text: string, name: string, type: string) => {
    if (usageCount >= 3) {
      setShowLimitModal(true);
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    try {
      if (!text || text.trim().length === 0) {
        throw new Error("Content appears to be empty or unreadable.");
      }
      const report = await analyzeSentiment(text, type);
      setProcessedFile({
        name,
        type,
        size: text.length,
        content: text,
        analysis: report
      });
      incrementUsage();
      setActiveTab('Dashboard');
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Analysis failed. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFileSelect = useCallback(async (file: File) => {
    if (usageCount >= 3) {
      setShowLimitModal(true);
      return;
    }
    try {
      let text = '';
      const lowerName = file.name.toLowerCase();
      if (lowerName.endsWith('.docx')) {
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });
        text = result.value;
      } else if (lowerName.endsWith('.pdf')) {
         text = await file.text();
      } else {
        text = await file.text();
      }
      await handleAnalysis(text, file.name, file.type);
    } catch (err: any) {
      setError(err.message || "File processing error.");
    }
  }, [usageCount]);

  const handleManualSubmit = (text: string) => {
    handleAnalysis(text, "Manual_Intelligence_Session", "text/plain");
  };

  const handleDownloadPdf = () => {
    const element = document.getElementById('report-content');
    if (!element) return;

    // Advanced html2pdf logic to fix horizontal and vertical cropping
    const opt = {
      margin: [10, 0, 10, 0],
      filename: `SentiPulse_Strategic_Audit_${processedFile?.name.split('.')[0]}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2, // Retina quality
        useCORS: true, 
        letterRendering: true,
        backgroundColor: '#FFFFFF',
        scrollY: 0,
        scrollX: 0,
        // The magic fix: lock viewport to content width so it doesn't get cut by browser window
        width: 800,
        windowWidth: 800 
      },
      jsPDF: { unit: 'px', format: [800, 1131], hotfixes: ['px_scaling'] },
      pagebreak: { mode: ['css', 'legacy'] }
    };

    // Use a slight delay to ensure UI stability before capture
    setTimeout(() => {
      // @ts-ignore
      window.html2pdf().from(element).set(opt).save();
    }, 150);
  };

  const renderContent = () => {
    if (activeTab === 'Reports' && !processedFile) {
        return (
            <div className="flex flex-col items-center justify-center py-32 text-slate-400">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                    <i className="fas fa-folder-open text-3xl opacity-20"></i>
                </div>
                <h3 className="text-xl font-bold text-slate-600">No Intelligence Reports Found</h3>
                <p className="max-w-xs text-center mt-2">Upload a data source or enter manual feedback to generate a strategic report.</p>
                <button 
                    onClick={() => setActiveTab('Dashboard')}
                    className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg"
                >
                    Get Started
                </button>
            </div>
        );
    }

    if (activeTab === 'Team') {
        return (
            <div className="max-w-7xl mx-auto px-4 py-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h2 className="text-3xl font-extrabold text-slate-900">Collaboration Space</h2>
                        <p className="text-slate-500">Manage analysts and stakeholders for this workspace.</p>
                    </div>
                    <button className="bg-slate-900 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-xl flex items-center gap-2">
                        <i className="fas fa-user-plus"></i> Invite Member
                    </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                        { name: 'Alex Rivera', role: 'Chief Data Officer' },
                        { name: 'Sarah Chen', role: 'Lead Analyst' },
                        { name: 'Marcus Thorne', role: 'Business Stakeholder' },
                        { name: 'Elena Vance', role: 'Product Manager' }
                    ].map((member, i) => (
                        <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 hover:shadow-md transition-shadow">
                            <img src={`https://i.pravatar.cc/150?u=${member.name}`} className="w-14 h-14 rounded-full border-2 border-slate-50 shadow-sm" alt={member.name} />
                            <div>
                                <p className="font-bold text-slate-900">{member.name}</p>
                                <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{member.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (activeTab === 'Settings') {
        return (
            <div className="max-w-3xl mx-auto px-4 py-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-3xl font-extrabold text-slate-900 mb-8">System Configuration</h2>
                <div className="space-y-6">
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden p-6 space-y-4">
                        <h3 className="font-bold text-slate-800">Intelligence Preferences</h3>
                        <div className="flex justify-between items-center border-t pt-4">
                            <p className="text-sm font-semibold">AI Model Fidelity</p>
                            <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-bold">Ultra-High</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <p className="text-sm font-semibold">Auto-Export to Cloud</p>
                            <span className="text-xs bg-slate-100 text-slate-500 px-3 py-1 rounded-full font-bold">Disabled</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <p className="text-sm font-semibold">Free Usage Remaining</p>
                            <span className={`text-xs px-3 py-1 rounded-full font-bold ${usageCount >= 3 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                                {Math.max(0, 3 - usageCount)} / 3 Sessions
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return processedFile ? (
      <Dashboard 
        report={processedFile.analysis!} 
        fileName={processedFile.name} 
        onReset={() => { setProcessedFile(null); setActiveTab('Dashboard'); }}
        onDownloadPdf={handleDownloadPdf}
      />
    ) : (
      <FileUploader onFileSelect={handleFileSelect} onManualSubmit={handleManualSubmit} isLoading={isAnalyzing} />
    );
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      <div className="relative min-h-[calc(100vh-140px)]">
        {isAnalyzing && <LoadingScreen />}
        
        {/* Usage Limit Modal */}
        {showLimitModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white rounded-[2rem] shadow-2xl p-10 max-w-lg w-full text-center space-y-6 animate-in zoom-in duration-300">
              <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto text-amber-500 text-3xl">
                <i className="fas fa-lock"></i>
              </div>
              <div>
                <h3 className="text-3xl font-black text-slate-900 tracking-tight">Limit Reached</h3>
                <p className="text-slate-500 mt-2 font-medium">You have successfully completed your 3 strategic sessions. To unlock unlimited analysis, premium models, and collaborative features, please reach out.</p>
              </div>
              
              <div className="space-y-3 pt-4">
                <a 
                  href="mailto:kk9840042@gmail.com" 
                  className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-black transition-all shadow-xl shadow-slate-200"
                >
                  <i className="fas fa-envelope"></i> Contact Owner
                </a>
                <a 
                  href="https://www.linkedin.com/in/kiran-kumar-sde/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-blue-700 transition-all shadow-xl shadow-blue-200"
                >
                  <i className="fab fa-linkedin"></i> Connect on LinkedIn
                </a>
              </div>
              
              <button 
                onClick={() => setShowLimitModal(false)}
                className="text-slate-400 text-xs font-black uppercase tracking-widest hover:text-slate-600 transition-colors"
              >
                Close for now
              </button>
            </div>
          </div>
        )}

        {error && (
          <div className="max-w-4xl mx-auto mt-8 px-4">
            <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-2xl flex items-center gap-4 shadow-sm animate-in zoom-in duration-300">
              <i className="fas fa-exclamation-triangle"></i>
              <div className="flex-grow text-sm font-bold">{error}</div>
              <button onClick={() => setError(null)} className="p-2 hover:bg-red-100 rounded-lg"><i className="fas fa-times"></i></button>
            </div>
          </div>
        )}
        {renderContent()}
      </div>
    </Layout>
  );
};

export default App;
