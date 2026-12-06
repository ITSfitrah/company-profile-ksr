import {
  GraduationCap,
  Droplets,
  HeartPulse,
  Stethoscope,
  Siren,
  Users,
  Calendar,
} from 'lucide-react';
import { programs } from '../data/ksrData';

const iconMap = {
  diklatsar: GraduationCap,
  donor: Droplets,
  medis: HeartPulse,
  pelatihan: Stethoscope,
  bencana: Siren,
  organisasi: Users,
};

export default function Programs() {
  return (
    <section id="proker" className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-red-600">
            Agenda &amp; Kegiatan
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            Program Kerja KSR PMI Unit ITN Malang
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Rangkaian kegiatan pembinaan anggota, pelayanan sosial kemanusiaan, dan peningkatan kapasitas relawan sepanjang periode kepengurusan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((item) => {
            const IconComponent = iconMap[item.icon] || HeartPulse;
            return (
              <div
                key={item.id}
                className="group p-6 rounded-2xl bg-slate-50 border border-slate-200/70 hover:bg-white hover:border-red-200 hover:shadow-lg hover:shadow-slate-200/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-red-600 text-white flex items-center justify-center group-hover:scale-105 transition-transform">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-red-700 text-xs font-semibold">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.period}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-red-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}