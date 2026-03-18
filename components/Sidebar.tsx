
import React from 'react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'لوحة التحكم', icon: 'fa-chart-pie' },
    { id: 'gpa', label: 'حاسبة المعدل', icon: 'fa-calculator' },
    { id: 'tutor', label: 'المعلم الذكي', icon: 'fa-robot' },
    { id: 'resources', label: 'المصادر التعليمية', icon: 'fa-book' },
  ];

  return (
    <div className="w-full md:w-64 bg-white h-screen border-l border-slate-200 flex flex-col fixed md:relative z-40 transition-transform text-right">
      <div className="p-6 flex items-center justify-end gap-3">
        <h1 className="text-xl font-bold text-slate-800 tracking-tight">دي زاد ستادي</h1>
        <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white text-xl font-bold">
          DZ
        </div>
      </div>
      
      <nav className="flex-1 px-4 py-4 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center justify-end gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === item.id
                ? 'bg-emerald-50 text-emerald-700 shadow-sm'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <span>{item.label}</span>
            <i className={`fas ${item.icon} w-5 text-center`}></i>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="bg-emerald-900 rounded-2xl p-4 text-white text-right">
          <p className="text-xs font-semibold opacity-80 mb-1">هل ستمتحن البكالوريا؟</p>
          <p className="text-sm font-medium mb-3">احصل على نصائح مخصصة!</p>
          <button 
             onClick={() => setActiveTab('tutor')}
             className="w-full bg-white text-emerald-900 py-2 rounded-lg text-xs font-bold hover:bg-emerald-50 transition-colors"
          >
            ابدأ الآن
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
