
import React, { useState } from 'react';
import { PDFResource } from '../types';

const Resources: React.FC = () => {
  const [selectedPdf, setSelectedPdf] = useState<PDFResource | null>(null);

  const pdfs: PDFResource[] = [
    { id: '1', title: 'موضوع مقترح بكالوريا 2025 - رياضيات', category: 'الرياضيات', url: '#', size: '1.2 MB' },
    { id: '2', title: 'ملخص دروس الفيزياء - الوحدة الأولى', category: 'الفيزياء', url: '#', size: '2.5 MB' },
    { id: '3', title: 'منهجية الإجابة في مادة الفلسفة', category: 'الفلسفة', url: '#', size: '0.8 MB' },
    { id: '4', title: 'كتاب العلوم الطبيعية - الجزء الأول', category: 'العلوم', url: '#', size: '15.4 MB' },
    { id: '5', title: 'مواضيع بكالوريا سابقة 2020-2024', category: 'رسمي', url: '#', size: '4.1 MB' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 text-right" dir="rtl">
      <header className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-800">مكتبة المستندات (PDF)</h2>
          <p className="text-slate-500 mt-2 font-medium">حمل وراجع أفضل الملخصات والمواضيع الرسمية.</p>
        </div>
        <div className="relative w-full md:w-80">
          <input 
            type="text" 
            placeholder="ابحث عن درس أو موضوع..." 
            className="w-full bg-white border border-slate-200 rounded-2xl py-3 pr-12 pl-4 text-sm font-bold shadow-sm focus:ring-4 focus:ring-emerald-500/10 outline-none"
          />
          <i className="fas fa-search absolute right-4 top-1/2 -translate-y-1/2 text-slate-300"></i>
        </div>
      </header>

      {selectedPdf ? (
        <div className="bg-white rounded-[2.5rem] p-10 shadow-xl border border-slate-100 animate-in zoom-in-95 duration-300">
          <div className="flex justify-between items-center mb-8">
            <button 
              onClick={() => setSelectedPdf(null)}
              className="px-6 py-2 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-colors"
            >
              <i className="fas fa-arrow-right ml-2"></i> عودة للمكتبة
            </button>
            <h3 className="text-xl font-black text-slate-800">{selectedPdf.title}</h3>
          </div>
          <div className="aspect-[4/5] md:aspect-video bg-slate-900 rounded-3xl flex items-center justify-center text-white/20 relative overflow-hidden">
            <div className="text-center p-12">
              <i className="fas fa-file-pdf text-8xl mb-6 text-emerald-500"></i>
              <p className="text-lg font-bold">هذه الواجهة تحاكي عرض ملف PDF</p>
              <p className="text-sm opacity-50 mt-2">في النسخة الكاملة سيظهر الملف هنا للقراءة المباشرة</p>
              <button className="mt-8 bg-emerald-600 text-white px-8 py-4 rounded-2xl font-black hover:bg-emerald-700 shadow-xl shadow-emerald-900/40 transition-all">
                تحميل الملف الآن ({selectedPdf.size})
              </button>
            </div>
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]"></div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pdfs.map((pdf) => (
            <div 
              key={pdf.id}
              onClick={() => setSelectedPdf(pdf)}
              className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center text-2xl group-hover:bg-emerald-600 group-hover:text-white transition-all">
                  <i className="fas fa-file-pdf"></i>
                </div>
                <span className="text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-1 rounded-lg">{pdf.category}</span>
              </div>
              <h4 className="font-bold text-slate-800 mb-2 leading-relaxed">{pdf.title}</h4>
              <div className="flex items-center justify-between mt-6 text-[11px] font-black text-slate-400">
                <span>الحجم: {pdf.size}</span>
                <span className="text-emerald-600 group-hover:underline flex items-center gap-1">
                  عرض الملف <i className="fas fa-eye"></i>
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      <section className="bg-emerald-900 rounded-[3rem] p-12 text-white relative overflow-hidden shadow-2xl shadow-emerald-900/30">
        <div className="max-w-2xl relative z-10">
          <h3 className="text-3xl font-black mb-4 italic">تحدي المراجعة!</h3>
          <p className="text-emerald-100 text-lg mb-8 opacity-80 leading-relaxed">
            "لا تكتفِ بالقراءة فقط، قم بتحميل مواضيع السنوات السابقة وحلها في وقتها المحدد لتتعود على جو الامتحان."
          </p>
          <button className="bg-white text-emerald-900 px-10 py-4 rounded-2xl font-black shadow-lg hover:scale-105 transition-transform">
            مركز تحميل الحوليات
          </button>
        </div>
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-2xl"></div>
      </section>
    </div>
  );
};

export default Resources;
