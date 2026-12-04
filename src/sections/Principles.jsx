import { useState } from 'react';
import { sevenPrinciples } from '../data/ksrData';

export default function Principles() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = sevenPrinciples[activeIndex];

  return (
    <section id="prinsip" className="py-20 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-red-600">
            Landasan Gerakan
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            7 Prinsip Dasar Palang Merah &amp; Bulan Sabit Merah
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Setiap langkah dan pelayanan anggota KSR PMI Unit ITN Malang berpedoman pada tujuh prinsip dasar kemanusiaan internasional.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Daftar Tab Prinsip */}
          <div className="lg:col-span-5 flex flex-col gap-2">
            {sevenPrinciples.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl font-semibold text-sm flex items-center justify-between transition-all cursor-pointer ${
                    isActive
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'bg-white text-slate-700 border border-slate-200/80 hover:border-red-200 hover:text-red-600'
                  }`}
                >
                  <span>
                    {idx + 1}. {item.title}
                  </span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-md ${
                      isActive
                        ? 'bg-red-700 text-red-100'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    Prinsip 0{idx + 1}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Panel Detail Prinsip Aktif */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-8 sm:p-10 flex flex-col justify-between shadow-xs">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-red-50 text-red-600 text-xs font-bold mb-4">
                PRINSIP KE-0{activeIndex + 1}
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
                {current.title}
              </h3>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                “{current.desc}”
              </p>
            </div>

            <div className="pt-8 mt-8 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <span>Gerakan Internasional Palang Merah &amp; Bulan Sabit Merah</span>
              <span>
                {activeIndex + 1} / {sevenPrinciples.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}