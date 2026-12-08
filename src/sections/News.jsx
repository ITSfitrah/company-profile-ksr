import { useState } from 'react';
import { Calendar, User, ArrowRight, X } from 'lucide-react';
import { newsItems } from '../data/ksrData';

const categories = ['Semua', 'Kegiatan', 'Kemanusiaan', 'Pelatihan'];

export default function News() {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [activeArticle, setActiveArticle] = useState(null);

  const filteredNews =
    selectedCategory === 'Semua'
      ? newsItems
      : newsItems.filter((item) => item.category === selectedCategory);

  return (
    <section id="berita" className="py-20 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Kategori */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-red-600">
              Kabar &amp; Publikasi
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Berita Kegiatan KSR PMI ITN Malang
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Informasi terbaru seputar aksi kemanusiaan, pelatihan relawan, dan agenda organisasi.
            </p>
          </div>

          {/* Tombol Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-red-600 text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-red-200 hover:text-red-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Daftar Berita */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNews.map((item) => (
            <article
              key={item.id}
              onClick={() => setActiveArticle(item)}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="relative h-52 overflow-hidden bg-slate-200">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-red-600 text-white text-xs font-semibold shadow-xs">
                    {item.category}
                  </span>
                </div>

                <div className="p-5 pb-3">
                  <div className="flex items-center gap-3 text-xs text-slate-400 mb-2">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-red-500" />
                      {item.date}
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-base sm:text-lg leading-snug group-hover:text-red-600 transition-colors line-clamp-2">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-500 mt-2.5 line-clamp-3 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2">
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-red-600 group-hover:gap-2.5 transition-all">
                  Baca Selengkapnya
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modal Baca Berita Lengkap */}
      {activeArticle && (
        <div
          onClick={() => setActiveArticle(null)}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className="relative h-60 sm:h-72 bg-slate-900">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setActiveArticle(null)}
                aria-label="Tutup berita"
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/70 text-white hover:bg-red-600 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="absolute bottom-4 left-4 px-3 py-1 rounded-lg bg-red-600 text-white text-xs font-semibold">
                {activeArticle.category}
              </span>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap gap-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-red-600" />
                  {activeArticle.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <User className="w-4 h-4 text-red-600" />
                  {activeArticle.author}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                {activeArticle.title}
              </h3>

              <div className="space-y-3 pt-2 border-t border-slate-100 text-sm sm:text-base text-slate-600 leading-relaxed">
                {activeArticle.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}