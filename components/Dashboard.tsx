
import React, { useState, useEffect } from 'react';
import { EXAMS } from '../constants';

const CountdownItem: React.FC<{ exam: typeof EXAMS[0] }> = ({ exam }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculate = () => {
      const target = new Date(exam.date).getTime();
      const now = new Date().getTime();
      const distance = target - now;

      if (distance < 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    };

    calculate();
    const interval = setInterval(calculate, 1000);
    return () => clearInterval(interval);
  }, [exam.date]);

  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all relative overflow-hidden group">
      <div className="flex items-center justify-between mb-6 relative z-10">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white ${exam.color}`}>
          <i className="fas fa-hourglass-start"></i>
        </div>
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">موعد الامتحان</span>
      </div>
      
      <h3 className="text-xl font-black text-slate-800 mb-6 relative z-10">{exam.name}</h3>
      
      <div className="grid grid-cols-4 gap-4 relative z-10">
        {[
          { label: 'يوم', val: timeLeft.days },
          { label: 'سا', val: timeLeft.hours },
          { label: 'د', val: timeLeft.minutes },
          { label: 'ثا', val: timeLeft.seconds }
        ].map((u, i) => (
          <div key={i} className="flex flex-col items-center">
            <span className="text-3xl font-black text-slate-900 tabular-nums mb-1 leading-none">
              {u.val.toString().padStart(2, '0')}
            </span>
            <span className="text-[10px] text-slate-400 font-black">{u.label}</span>
          </div>
        ))}
      </div>

      <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-slate-50 rounded-full group-hover:scale-150 transition-transform"></div>
    </div>
  );
};

const Dashboard: React.FC = () => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const fullDate = now.toLocaleDateString('ar-DZ', { 
    weekday: 'long', 
    day: 'numeric', 
    month: 'long', 
    year: 'numeric' 
  });

  return (
    <div className="space-y-10 animate-in fade-in duration-700 text-right" dir="rtl">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 mb-2 leading-tight">بالمثابرة والعمل، <br/>نصنع الأمل.</h2>
          <p className="text-slate-500 font-medium">مرحباً بك مجدداً في مساحتك الدراسية المتكاملة.</p>
        </div>
        
        <div className="bg-white px-8 py-5 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-100/50 flex items-center gap-6">
          <div className="text-left">
            <p className="text-xs font-black text-emerald-600 mb-1 leading-none">{fullDate}</p>
            <p className="text-2xl font-black text-slate-900 tabular-nums leading-none">
              {now.toLocaleTimeString('ar-DZ', { hour12: false })}
            </p>
          </div>
          <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 text-2xl shadow-inner">
             <i className="fas fa-calendar-alt"></i>
          </div>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {EXAMS.map((e) => <CountdownItem key={e.name} exam={e} />)}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden group shadow-2xl">
          <div className="relative z-10">
            <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-emerald-500/40">
              <i className="fas fa-quote-right text-2xl"></i>
            </div>
            <h3 className="text-3xl font-black mb-6 leading-tight">مفتاح النجاح؟ <br/><span className="text-emerald-400">التنظيم المستمر.</span></h3>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed opacity-90">
              "استخدم حاسبة المعدل الجديدة لتتبع أدائك في الفروض والاختبارات أولاً بأول، ولا تترك المراجعة حتى اللحظة الأخيرة."
            </p>
            <button className="bg-white text-slate-900 px-10 py-4 rounded-2xl font-black text-sm hover:bg-emerald-50 hover:scale-105 transition-all shadow-xl">
              ابدأ التخطيط لمعدلك
            </button>
          </div>
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent"></div>
        </div>

        <div className="bg-white rounded-[3rem] p-12 border border-slate-100 shadow-sm relative group">
          <h3 className="text-2xl font-black text-slate-800 mb-10 flex items-center gap-4">
            <span className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-emerald-600">
              <i className="fas fa-bell"></i>
            </span>
            تنبيهات هامة
          </h3>
          <div className="space-y-8">
            {[
              { title: "بدء سحب استدعاءات شهادة البكالوريا (دورة 2025)", date: "الآن", tag: "رسمي", color: "bg-red-50 text-red-600" },
              { title: "تعديل في معامل مادة التربية البدنية لجميع الشعب", date: "منذ 1 ساعة", tag: "تعديل", color: "bg-amber-50 text-amber-600" },
              { title: "إضافة مواضيع مقترحة جديدة لمادة العلوم الطبيعية", date: "اليوم", tag: "جديد", color: "bg-emerald-50 text-emerald-600" },
            ].map((n, i) => (
              <div key={i} className="flex gap-6 group/item cursor-pointer">
                <div className="flex-1 text-right">
                  <div className="flex items-center gap-2 mb-2 justify-end">
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-md ${n.color}`}>{n.tag}</span>
                    <span className="text-slate-300">|</span>
                    <span className="text-xs text-slate-400 font-bold">{n.date}</span>
                  </div>
                  <h4 className="font-bold text-slate-700 group-hover/item:text-emerald-700 transition-colors leading-relaxed">
                    {n.title}
                  </h4>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-300 group-hover/item:bg-emerald-600 group-hover/item:text-white transition-all transform group-hover/item:rotate-12">
                  <i className="fas fa-chevron-left text-xs"></i>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
