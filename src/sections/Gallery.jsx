import { useState } from 'react';
import { ZoomIn, X, Calendar, MapPin } from 'lucide-react';
import { galleryItems } from '../data/ksrData';

const categories = ['Semua', 'Diklatsar', 'Donor Darah', 'Pelatihan', 'Bakti Sosial'];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [activePhoto, setActivePhoto] = useState(null);

  const filteredItems =
    selectedCategory === 'Semua'
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  return (
    <section id="galeri" className="py-20 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Kategori */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-red-600">
              Dokumentasi
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Galeri Kegiatan Relawan
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Rekam jejak pengabdian, pendidikan dasar, dan aksi sosial KSR PMI Unit ITN Malang.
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

        {/* Grid Foto */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActivePhoto(item)}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-md transition-all cursor-pointer"
            >
              <div className="relative h-56 overflow-hidden bg-slate-200">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/35 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity p-3 rounded-full bg-white/90 text-slate-900 shadow-md">
                    <ZoomIn className="w-5 h-5" />
                  </span>
                </div>
                <span className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-red-600 text-white text-xs font-semibold shadow-xs">
                  {item.category}
                </span>
              </div>

              <div className="p-5">
                <p className="text-xs text-slate-400 mb-1">{item.date}</p>
                <h3 className="font-bold text-slate-900 text-base group-hover:text-red-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Lightbox Detail Foto */}
      {activePhoto && (
        <div
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl"
          >
            <div className="relative h-64 sm:h-80 bg-slate-900">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setActivePhoto(null)}
                aria-label="Tutup modal"
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/70 text-white hover:bg-red-600 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="absolute bottom-4 left-4 px-3 py-1 rounded-lg bg-red-600 text-white text-xs font-semibold">
                {activePhoto.category}
              </span>
            </div>

            <div className="p-6 space-y-3">
              <h3 className="text-xl font-bold text-slate-900">
                {activePhoto.title}
              </h3>
              <div className="flex flex-wrap gap-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-red-600" />
                  {activePhoto.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-red-600" />
                  {activePhoto.location}
                </span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed pt-1">
                {activePhoto.desc}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}