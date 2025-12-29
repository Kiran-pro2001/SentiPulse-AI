
import React, { useState } from 'react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const navItems = ['Dashboard', 'Reports', 'Team', 'Settings'];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 glass border-b border-slate-200 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('Dashboard')}>
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                <i className="fas fa-brain text-white text-xl"></i>
              </div>
              <span className="text-xl font-extrabold tracking-tight text-slate-900">
                SentiPulse<span className="text-blue-600">AI</span>
              </span>
            </div>
            
            <nav className="hidden md:flex space-x-1">
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => setActiveTab(item)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                    activeTab === item 
                      ? 'text-blue-600 bg-blue-50' 
                      : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                  }`}
                >
                  {item}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-4 relative">
              {/* Notifications Dropdown */}
              <div className="relative">
                <button 
                  onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); }}
                  className={`p-2 rounded-full transition-colors ${showNotifications ? 'bg-slate-100 text-blue-600' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`}
                >
                  <i className="fas fa-bell"></i>
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
                {showNotifications && (
                  <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="p-4 border-b border-slate-50 font-bold text-slate-900 flex justify-between">
                        <span>Notifications</span>
                        <span className="text-blue-600 text-xs cursor-pointer">Mark all as read</span>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                        <div className="p-4 hover:bg-slate-50 cursor-pointer border-b border-slate-50">
                            <p className="text-sm font-semibold text-slate-800">New Analysis Ready</p>
                            <p className="text-xs text-slate-500">Your "Customer_Feedback.csv" is processed.</p>
                        </div>
                        <div className="p-4 hover:bg-slate-50 cursor-pointer">
                            <p className="text-sm font-semibold text-slate-800">System Update</p>
                            <p className="text-xs text-slate-500">Gemini 3 models are now active.</p>
                        </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Profile Dropdown */}
              <div className="relative">
                <button 
                  onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }}
                  className="flex items-center gap-2 p-1 pl-3 border border-slate-200 rounded-full hover:bg-slate-50 transition-all"
                >
                  <span className="text-xs font-bold text-slate-700 hidden sm:inline">Enterprise Admin</span>
                  <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden border border-slate-300">
                    <img src="https://picsum.photos/seed/admin/32/32" alt="Avatar" />
                  </div>
                </button>
                {showProfile && (
                  <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="p-4 border-b border-slate-50">
                        <p className="font-bold text-slate-900">Johnathan Doe</p>
                        <p className="text-xs text-slate-500">j.doe@enterprise.com</p>
                    </div>
                    <div className="p-2">
                        <button className="w-full text-left px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg flex items-center gap-2">
                            <i className="fas fa-user-circle w-4"></i> Profile Details
                        </button>
                        <button className="w-full text-left px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg flex items-center gap-2">
                            <i className="fas fa-credit-card w-4"></i> Billing & Usage
                        </button>
                        <hr className="my-2 border-slate-50" />
                        <button className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg flex items-center gap-2">
                            <i className="fas fa-sign-out-alt w-4"></i> Sign Out
                        </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow bg-[#f8fafc]">
        {children}
      </main>

      <footer className="bg-white border-t border-slate-200 py-8 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-slate-500">
              © 2025 SentiPulse AI Enterprise. Highly Confidential.
            </div>
            <div className="flex gap-6 text-sm text-slate-500">
              <a href="#" className="hover:text-blue-600 transition-colors">Security Overview</a>
              <a href="#" className="hover:text-blue-600 transition-colors">API Documentation</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Support Portal</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
