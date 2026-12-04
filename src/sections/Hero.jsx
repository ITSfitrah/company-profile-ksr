import { ArrowRight, ShieldCheck, HeartHandshake, Activity } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-gradient-to-b from-red-50/70 via-white to-white pt-14 pb-20 lg:pt-20 lg:pb-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Kolom Kiri: Teks Utama */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-100/80 text-red-700 text-xs font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              UKM KSR PMI UNIT ITN MALANG
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Garda Terdepan Aksi{' '}
              <span className="text-red-600">Kemanusiaan</span> &amp;{' '}
              Kesiapsiagaan Kampus
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Wadah pengabdian mahasiswa Institut Teknologi Nasional Malang dalam
              pelayanan pertolongan pertama, tanggap darurat bencana, serta
              gerakan sosial kepalangmerahan berlandaskan prinsip kemanusiaan.
            </p>

            {/* Tombol Aksi */}
            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <a
                href="#layanan"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700 transition-colors shadow-sm"
              >
                Ajukan Tim Medis Event
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#tentang"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-slate-700 font-semibold border border-slate-200 hover:border-red-200 hover:bg-red-50/40 transition-colors"
              >
                Profil Organisasi
              </a>
            </div>
          </div>

          {/* Kolom Kanan: Kartu Sorotan Peran */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-lg shadow-slate-200/40 p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-red-600">
                    Fokus Pengabdian
                  </p>
                  <h2 className="text-lg font-bold text-slate-900 mt-0.5">
                    Siaga, Sigap, &amp; Humanis
                  </h2>
                </div>
                <div className="w-11 h-11 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                  <Activity className="w-6 h-6" />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 text-sm">
                      Tim Medis Kegiatan Kampus
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed mt-0.5">
                      Pendampingan pertolongan pertama untuk PKKMB, kompetisi olahraga, seminar, hingga kegiatan lapangan HMJ/UKM.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
                    <HeartHandshake className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 text-sm">
                      Aksi Sosial &amp; Donor Darah
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed mt-0.5">
                      Kolaborasi rutin bersama PMI Kota Malang untuk donor darah kampus, bakti sosial, dan respons kebencanaan.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>Kampus 1 &amp; Kampus 2 ITN Malang</span>
                <span className="font-semibold text-red-600">Siamo Tutti Fratelli</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}