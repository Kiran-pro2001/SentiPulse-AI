
import React, { useState, useEffect } from 'react';

const LoadingScreen: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("Initializing neural networks...");

  const messages = [
    "Reading data streams...",
    "Extracting semantic tokens...",
    "Detecting customer emotional state...",
    "Identifying core themes and patterns...",
    "Synthesizing strategic action items...",
    "Generating visualization matrices...",
    "Finalizing enterprise report..."
  ];

  useEffect(() => {
    let currentMessage = 0;
    const interval = setInterval(() => {
      setProgress(p => Math.min(p + 0.8, 98));
      if (Math.random() > 0.7) {
        currentMessage = (currentMessage + 1) % messages.length;
        setMessage(messages[currentMessage]);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center">
      <div className="relative mb-12">
        <div className="w-32 h-32 border-4 border-blue-500/20 rounded-full"></div>
        <div className="absolute inset-0 w-32 h-32 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <i className="fas fa-brain text-4xl text-blue-500 animate-pulse"></i>
        </div>
      </div>

      <div className="max-w-md w-full space-y-6">
        <h2 className="text-2xl font-bold text-white tracking-tight">Processing Intelligence</h2>
        <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-500 transition-all duration-300 ease-out shadow-[0_0_15px_rgba(59,130,246,0.5)]"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="text-slate-400 font-mono text-xs uppercase tracking-[0.2em] animate-pulse-slow">
          {message}
        </p>
      </div>

      <div className="mt-20 flex gap-4 opacity-50">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: `${i * 0.1}s` }}></div>
        ))}
      </div>
    </div>
  );
};

export default LoadingScreen;
