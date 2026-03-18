
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import GPACalculator from './components/GPACalculator';
import AITutor from './components/AITutor';
import Resources from './components/Resources';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'gpa': return <GPACalculator />;
      case 'tutor': return <AITutor />;
      case 'resources': return <Resources />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 flex-row-reverse" dir="rtl">
      {/* Mobile Toggle */}
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="md:hidden fixed bottom-6 left-6 z-50 w-14 h-14 bg-emerald-600 text-white rounded-full shadow-2xl flex items-center justify-center text-xl"
      >
        <i className={`fas ${isSidebarOpen ? 'fa-times' : 'fa-bars'}`}></i>
      </button>

      {/* Sidebar */}
      <div className={`${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'} md:translate-x-0 fixed md:relative z-40 transition-transform duration-300 right-0 h-full`}>
        <Sidebar activeTab={activeTab} setActiveTab={(tab) => { setActiveTab(tab); setIsSidebarOpen(false); }} />
      </div>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          onClick={() => setIsSidebarOpen(false)}
          className="md:hidden fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-30"
        ></div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 w-full p-4 md:p-10 lg:p-16 overflow-y-auto h-screen scroll-smooth text-right">
        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
        
        <footer className="mt-20 pt-10 border-t border-slate-200 text-center text-slate-400 pb-10">
          <div className="flex items-center justify-center gap-4 mb-4">
             <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
               <i className="fab fa-facebook-f"></i>
             </div>
             <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
               <i className="fab fa-instagram"></i>
             </div>
             <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
               <i className="fab fa-github"></i>
             </div>
          </div>
          <p className="text-sm font-medium">© 2025 دي زاد ستادي. منصة تعليمية للطلاب الجزائريين.</p>
          <p className="text-[10px] mt-1 font-bold uppercase tracking-widest opacity-50 italic">تحيا الجزائر</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
