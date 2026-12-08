import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { sevenPrinciples } from '../data/ksrData';

export default function Principles() {
  const [openIndex, setOpenIndex] = useState(0);

  const togglePrinciple = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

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
            Setiap langkah dan pelayanan anggota KSR PMI Unit ITN Malang berpedoman pada tujuh prinsip dasar kemanusiaan internasional. Klik salah satu prinsip untuk membaca penjelasannya.
          </p>
        </div>

        {/* Daftar Accordion */}
        <div className="max-w-4xl space-y-3">
          {sevenPrinciples.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all overflow-hidden ${
                  isOpen
                    ? 'bg-white border-red-200 shadow-sm'
                    : 'bg-white border-slate-200/80 hover:border-red-200'
                }`}
              >
                {/* Tombol Pilihan */}
                <button
                  type="button"
                  onClick={() => togglePrinciple(idx)}
                  aria-expanded={isOpen}
                  className={`w-full text-left px-5 py-4 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                    isOpen
                      ? 'bg-red-600 text-white'
                      : 'text-slate-800 hover:text-red-600'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
                        isOpen
                          ? 'bg-red-700 text-red-100'
                          : 'bg-red-50 text-red-600'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="font-bold text-sm sm:text-base">
                      {item.title}
                    </span>
                  </div>

                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-white' : 'text-slate-400'
                    }`}
                  />
                </button>

                {/* Isi Penjelasan Terbuka di Bawahnya */}
                {isOpen && (
                  <div className="px-5 py-5 sm:px-6 sm:py-6 bg-white border-t border-red-100">
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      “{item.desc}”
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}