import React, { useState } from 'react';
import { Menu, X, Eye } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COMPANY_INFO } from '../data/companyData';

export function Navbar({ largeText, onToggleLargeText }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#071629]/95 backdrop-blur-md border-b border-[#D4AF63]/30 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          <a href="#home" className="shrink-0 rounded-lg focus-visible:outline-[#D4AF63]" aria-label="Parshwanath Infotech And Services Home">
            <BrandLogo variant="dark" />
          </a>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
            {COMPANY_INFO.navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-base font-semibold text-white hover:text-[#F0D78C] transition-colors py-2 px-1"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={onToggleLargeText}
              aria-pressed={largeText}
              title="Increase text size for easier reading"
              className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-sm font-semibold border transition-colors cursor-pointer ${
                largeText
                  ? 'bg-[#D4AF63] text-[#071629] border-[#D4AF63]'
                  : 'bg-[#172333] text-white border-[#D4AF63]/40 hover:border-[#D4AF63]'
              }`}
            >
              <Eye className="w-4 h-4" aria-hidden="true" />
              <span>{largeText ? 'Large Text: ON' : 'A+ Text'}</span>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center justify-center px-5 py-3 rounded-lg bg-[#D4AF63] hover:bg-[#E8CA82] text-[#071629] font-bold text-base transition-colors shadow-sm"
            >
              Contact Us
            </a>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={onToggleLargeText}
              aria-pressed={largeText}
              aria-label="Toggle large readable text"
              className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg text-sm font-bold border ${
                largeText
                  ? 'bg-[#D4AF63] text-[#071629] border-[#D4AF63]'
                  : 'bg-[#172333] text-white border-[#D4AF63]/50'
              }`}
            >
              <Eye className="w-4 h-4" aria-hidden="true" />
              <span>A+</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex items-center justify-center p-2.5 rounded-lg text-white bg-[#172333] border border-[#D4AF63]/40 hover:border-[#D4AF63]"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden bg-[#071629] border-t border-[#D4AF63]/25 px-4 pt-3 pb-6 space-y-2"
        >
          {COMPANY_INFO.navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3.5 rounded-lg text-lg font-semibold text-white hover:bg-[#172333] hover:text-[#F0D78C] border border-transparent hover:border-[#D4AF63]/30"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="block text-center mt-3 px-5 py-3.5 rounded-lg bg-[#D4AF63] text-[#071629] font-bold text-lg"
          >
            Contact Us
          </a>
        </nav>
      )}
    </header>
  );
}
