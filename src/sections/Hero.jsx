import { ArrowRight, ShieldCheck, HeartHandshake, Activity } from 'lucide-react';
// Jika sudah punya foto kegiatan sendiri di src/assets/, aktifkan baris di bawah ini:
// import heroBg from '../assets/hero-ksr.jpg';

export default function Hero() {
  // Ganti URL ini dengan variabel `heroBg` di atas jika sudah memakai foto lokal
  const backgroundImageUrl =
    'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1920&q=80';

  return (
    <section id="beranda" className="bg-white">
      {/* Bagian 1: Hero Utama dengan Background Gambar */}
      <div className="relative isolate overflow-hidden bg-slate-900 pt-20 pb-28 sm:pt-28 sm:pb-36 lg:pt-32 lg:pb-40">
        {/* Gambar Background */}
        <img
          src={backgroundImageUrl}
          alt="Kegiatan KSR PMI Unit ITN Malang"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />

        {/* Lapisan Overlay Gelap agar Teks Kontras */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/90 via-slate-900/80 to-slate-900/65" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-600/20 border border-red-400/30 text-red-200 text-xs font-semibold tracking-wide backdrop-blur-xs">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              UKM KSR PMI UNIT ITN MALANG
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
              Garda Terdepan Aksi{' '}
              <span className="text-red-500">Kemanusiaan</span> &amp;{' '}
              Kesiapsiagaan Kampus
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              Wadah pengabdian mahasiswa Institut Teknologi Nasional Malang dalam
              pelayanan pertolongan pertama, tanggap darurat bencana, serta
              gerakan sosial kepalangmerahan berlandaskan prinsip kemanusiaan.
            </p>

            {/* Tombol Aksi */}
            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <a
                href="#tentang"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 text-white font-semibold border border-white/25 hover:bg-white/20 backdrop-blur-xs transition-colors"
              >
                Profil Organisasi
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bagian 2: Section Fokus Pengabdian (Dipindah ke Bawah) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-14 relative z-10 pb-12">
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xl shadow-slate-200/50 p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Judul Fokus Pengabdian */}
            <div className="lg:col-span-4 lg:border-r lg:border-slate-100 lg:pr-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-red-600">
                    Fokus Pengabdian
                  </p>
                  <h2 className="text-lg font-bold text-slate-900">
                    Siaga, Sigap, &amp; Humanis
                  </h2>
                </div>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Beroperasi aktif di lingkungan Kampus 1 &amp; Kampus 2 ITN Malang dengan semboyan{' '}
                <span className="font-semibold text-red-600">Siamo Tutti Fratelli</span>.
              </p>
            </div>

            {/* Dua Poin Layanan Utama */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 text-sm sm:text-base">
                    Tim Medis Kegiatan Kampus
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mt-1">
                    Pendampingan pertolongan pertama untuk PKKMB, kompetisi olahraga, seminar, hingga kegiatan lapangan HMJ/UKM.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 text-sm sm:text-base">
                    Aksi Sosial &amp; Donor Darah
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mt-1">
                    Kolaborasi rutin bersama PMI Kota Malang untuk donor darah kampus, bakti sosial, dan respons kebencanaan.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}