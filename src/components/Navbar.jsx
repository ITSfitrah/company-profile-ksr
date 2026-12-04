import { useState } from 'react';
import { Menu, X, HeartPulse } from 'lucide-react';
import { navLinks } from '../data/ksrData';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Identitas Logo */}
          <a href="#beranda" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center text-white shadow-sm">
              <HeartPulse className="w-6 h-6" />
            </div>
            <div>
              <span className="font-bold text-slate-900 text-lg block leading-tight">
                KSR PMI
              </span>
              <span className="text-xs font-medium text-red-600 tracking-wide">
                Unit ITN Malang
              </span>
            </div>
          </a>

          {/* Menu Desktop */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-red-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#layanan"
              className="px-4 py-2.5 rounded-lg bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition-colors shadow-xs"
            >
              Ajukan Tim Medis
            </a>
          </nav>

          {/* Tombol Hamburger Mobile */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Dropdown Menu Mobile */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 px-4 pt-2 pb-5 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-700 hover:bg-red-50 hover:text-red-600"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#layanan"
            onClick={() => setIsOpen(false)}
            className="block w-full text-center mt-3 px-4 py-2.5 rounded-lg bg-red-600 text-white font-semibold"
          >
            Ajukan Tim Medis
          </a>
        </div>
      )}
    </header>
  );
}