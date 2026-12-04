import { MapPin, Phone, Mail, HeartPulse } from 'lucide-react';
import { navLinks, contactInfo } from '../data/ksrData';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-slate-800">
          {/* Kolom 1: Profil Singkat */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-red-600 flex items-center justify-center text-white">
                <HeartPulse className="w-5 h-5" />
              </div>
              <span className="font-bold text-white text-lg">
                KSR PMI Unit ITN Malang
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              Unit Kegiatan Mahasiswa Korps Sukarela Palang Merah Indonesia Institut Teknologi Nasional Malang. Bergerak dalam pelayanan kemanusiaan, pertolongan pertama, dan kesiapsiagaan bencana.
            </p>
            <p className="text-xs font-semibold tracking-wider uppercase text-red-400">
              Siamo Tutti Fratelli — Kita Semua Bersaudara
            </p>
          </div>

          {/* Kolom 2: Navigasi Cepat */}
          <div>
            <h3 className="text-white font-semibold mb-4">Navigasi Cepat</h3>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: Kontak & Sekretariat */}
          <div>
            <h3 className="text-white font-semibold mb-4">Sekretariat & Kontak</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span>{contactInfo.sekretariat}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-red-500 shrink-0" />
                <span>+{contactInfo.whatsapp} (Humas)</span>
              </li>
              <li className="flex items-center gap-3">
                <svg
                  className="w-5 h-5 text-red-500 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>{contactInfo.instagram}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-red-500 shrink-0" />
                <span>{contactInfo.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 text-center text-xs text-slate-500">
          &copy; {new Date().getFullYear()} UKM KSR PMI Unit ITN Malang. All rights reserved.
        </div>
      </div>
    </footer>
  );
}