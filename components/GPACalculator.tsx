
import React, { useState, useEffect } from 'react';
import { Subject, LyceeYear, LyceeStream } from '../types';
import { LYCEE_SUBJECTS_CONFIG } from '../constants';

const GPACalculator: React.FC = () => {
  const [year, setYear] = useState<LyceeYear>(LyceeYear.Y3);
  const [stream, setStream] = useState<LyceeStream>(LyceeStream.SCIENCES);
  const [subjects, setSubjects] = useState<Subject[]>([]);

  const availableStreams = Object.keys(LYCEE_SUBJECTS_CONFIG[year]) as LyceeStream[];

  useEffect(() => {
    if (!availableStreams.includes(stream)) {
      setStream(availableStreams[0]);
    }
  }, [year]);

  useEffect(() => {
    const config = LYCEE_SUBJECTS_CONFIG[year][stream];
    if (config) {
      setSubjects(config.map(s => ({ ...s, assessment: undefined, test: undefined, exam: undefined })));
    }
  }, [year, stream]);

  const updateMark = (id: string, field: 'assessment' | 'test' | 'exam', value: string) => {
    const mark = parseFloat(value);
    setSubjects(prev => prev.map(s => {
      if (s.id === id) {
        const updated = { ...s, [field]: isNaN(mark) ? undefined : Math.min(20, Math.max(0, mark)) };
        // Calculate the subject average using official formula: (Assessment + Test + Exam*2) / 4
        if (updated.assessment !== undefined && updated.test !== undefined && updated.exam !== undefined) {
          updated.grade = (updated.assessment + updated.test + (updated.exam * 2)) / 4;
        } else {
          updated.grade = undefined;
        }
        return updated;
      }
      return s;
    }));
  };

  const calculateTotalMoyenne = () => {
    let totalWeightedGrade = 0;
    let totalCoeff = 0;
    let count = 0;

    subjects.forEach(s => {
      if (s.grade !== undefined) {
        totalWeightedGrade += s.grade * s.coefficient;
        totalCoeff += s.coefficient;
        count++;
      }
    });

    if (count === 0) return null;
    return (totalWeightedGrade / totalCoeff).toFixed(2);
  };

  const finalMoyenne = calculateTotalMoyenne();

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-700 text-right pb-20" dir="rtl">
      <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden">
        
        <div className="p-8 md:p-12 border-b border-slate-50 bg-slate-50/50">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
            <div>
              <h2 className="text-3xl font-black text-slate-800 mb-2">حاسبة المعدل الرسمية</h2>
              <p className="text-slate-500 font-medium">نظام التنقيط: (التقويم + الفرض + الاختبار × 2) ÷ 4</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <div className="flex-1">
                <label className="block text-[10px] font-black text-slate-400 mb-2 mr-1 uppercase">المستوى</label>
                <select 
                  value={year}
                  onChange={(e) => setYear(e.target.value as LyceeYear)}
                  className="w-full md:w-56 bg-white border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold shadow-sm outline-none focus:ring-4 focus:ring-emerald-500/10"
                >
                  {Object.values(LyceeYear).map(y => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>
              <div className="flex-1">
                <label className="block text-[10px] font-black text-slate-400 mb-2 mr-1 uppercase">الشعبة</label>
                <select 
                  value={stream}
                  onChange={(e) => setStream(e.target.value as LyceeStream)}
                  className="w-full md:w-64 bg-white border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold shadow-sm outline-none focus:ring-4 focus:ring-emerald-500/10"
                >
                  {availableStreams.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 md:p-10">
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="text-slate-400 text-[11px] font-black uppercase tracking-wider">
                  <th className="pb-6 pr-4">المادة (المعامل)</th>
                  <th className="pb-6 text-center">التقويم</th>
                  <th className="pb-6 text-center">الفرض</th>
                  <th className="pb-6 text-center">الاختبار</th>
                  <th className="pb-6 text-center text-emerald-600">المعدل</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {subjects.map((s) => (
                  <tr key={s.id} className="group hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 pr-4">
                      <div className="font-bold text-slate-700">{s.name}</div>
                      <div className="text-[10px] text-slate-400 font-bold">معامل: {s.coefficient}</div>
                    </td>
                    <td className="py-4 text-center">
                      <input 
                        type="number" step="0.25" placeholder="--" 
                        value={s.assessment ?? ''}
                        onChange={(e) => updateMark(s.id, 'assessment', e.target.value)}
                        className="w-16 md:w-20 bg-white border border-slate-200 rounded-xl py-2 text-center font-bold text-slate-700 outline-none focus:border-emerald-500 transition-all"
                      />
                    </td>
                    <td className="py-4 text-center">
                      <input 
                        type="number" step="0.25" placeholder="--" 
                        value={s.test ?? ''}
                        onChange={(e) => updateMark(s.id, 'test', e.target.value)}
                        className="w-16 md:w-20 bg-white border border-slate-200 rounded-xl py-2 text-center font-bold text-slate-700 outline-none focus:border-emerald-500 transition-all"
                      />
                    </td>
                    <td className="py-4 text-center">
                      <input 
                        type="number" step="0.25" placeholder="--" 
                        value={s.exam ?? ''}
                        onChange={(e) => updateMark(s.id, 'exam', e.target.value)}
                        className="w-16 md:w-20 bg-white border border-slate-200 rounded-xl py-2 text-center font-bold text-slate-700 outline-none focus:border-emerald-500 transition-all"
                      />
                    </td>
                    <td className="py-4 text-center">
                      <span className={`font-black text-lg ${s.grade ? 'text-emerald-600' : 'text-slate-300'}`}>
                        {s.grade ? s.grade.toFixed(2) : '--.--'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12 bg-slate-900 rounded-[3rem] p-10 md:p-16 text-center relative overflow-hidden">
            <div className="relative z-10 flex flex-col items-center">
              <h3 className="text-emerald-400 text-sm font-black uppercase tracking-[0.3em] mb-8">المعدل الفصلي العام</h3>
              <div className="flex items-center gap-6 mb-4">
                <span className="text-8xl md:text-9xl font-black text-white tracking-tighter tabular-nums drop-shadow-2xl">
                  {finalMoyenne || '00.00'}
                </span>
                <span className="text-white/20 text-3xl font-bold">/ 20</span>
              </div>
              <div className={`mt-4 px-8 py-2 rounded-full text-lg font-black ${finalMoyenne && parseFloat(finalMoyenne) >= 10 ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'}`}>
                {finalMoyenne ? (parseFloat(finalMoyenne) >= 10 ? 'ناجح بميزة' : 'دون المعدل') : 'أدخل النقاط'}
              </div>
            </div>
            <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GPACalculator;
