import { CheckCircle2, Users, Award, BookOpen } from 'lucide-react';

const pillars = [
  {
    icon: BookOpen,
    title: 'Pendidikan & Latihan Dasar',
    desc: 'Membentuk relawan mahasiswa yang terampil melalui Diklatsar, simulasi pertolongan pertama, dan manajemen posko.',
  },
  {
    icon: Users,
    title: 'Pelayanan Kesehatan Kampus',
    desc: 'Menyediakan dukungan tim medis serta fasilitas kesehatan dasar bagi seluruh civitas academica ITN Malang.',
  },
  {
    icon: Award,
    title: 'Kesiapsiagaan & Tanggap Darurat',
    desc: 'Siap diterjunkan dalam operasi kemanusiaan, evakuasi, dan bantuan logistik bersama jaringan PMI.',
  },
];

export default function About() {
  return (
    <section id="tentang" className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Deskripsi Organisasi */}
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-red-600">
              Tentang Kami
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
              Mengenal UKM KSR PMI Unit Institut Teknologi Nasional Malang
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Korps Sukarela Palang Merah Indonesia (KSR PMI) Unit ITN Malang
              merupakan Unit Kegiatan Mahasiswa yang bergerak di bidang sosial
              kemanusiaan dan kepalangmerahan di lingkungan kampus ITN Malang.
            </p>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Kami melatih mahasiswa lintas jurusan agar memiliki kompetensi
              pertolongan pertama gawat darurat (PPGD), manajemen bencana, serta
              kepekaan sosial tinggi untuk membantu sesama tanpa memandang latar
              belakang.
            </p>

            <ul className="space-y-2.5 pt-2 text-sm text-slate-700">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0" />
                <span>Terafiliasi resmi dengan PMI Kota Malang</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0" />
                <span>Terbuka bagi seluruh mahasiswa aktif ITN Malang</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0" />
                <span>Siaga pelayanan medis di Kampus 1 maupun Kampus 2</span>
              </li>
            </ul>
          </div>

          {/* 3 Pilar Gerak */}
          <div className="lg:col-span-6 space-y-4">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-red-200 transition-colors flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-red-600 text-white flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mt-1">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}