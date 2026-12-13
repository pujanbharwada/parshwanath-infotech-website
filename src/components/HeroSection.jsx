import React from 'react';
import { ArrowRight, PhoneCall, ShieldCheck, Cpu, Layers, Smartphone, Workflow } from 'lucide-react';
import { BrandEmblem } from './BrandLogo';
import { COMPANY_INFO } from '../data/companyData';

export function HeroSection() {
  const pillars = [
    { icon: Cpu, label: 'Custom Software', sub: 'Tailored architectures' },
    { icon: Layers, label: 'Web Platforms', sub: 'Responsive & accessible' },
    { icon: Smartphone, label: 'Android Apps', sub: 'Practical mobile tools' },
    { icon: Workflow, label: 'Automation & SaaS', sub: 'Streamlined operations' },
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#071629] text-white bg-tech-grid border-b-4 border-[#D4AF63]"
    >
      {/* Subtle radial depth glow */}
      <div
        className="pointer-events-none absolute -top-32 right-0 w-[520px] h-[520px] rounded-full bg-[#D4AF63]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-22 lg:py-26">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7 min-w-0">
            <div className="inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-2 rounded-full bg-[#172333] border border-[#D4AF63]/50 text-[#F0D78C] text-xs sm:text-base font-semibold tracking-wide max-w-full">
              <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 text-[#D4AF63]" aria-hidden="true" />
              <span className="truncate sm:whitespace-normal">IT Services &amp; Software Development • Mumbai, India</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 min-w-0">
              <BrandEmblem className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs sm:text-base font-bold tracking-[0.16em] sm:tracking-[0.22em] uppercase text-[#F0D78C]">
                  {COMPANY_INFO.tagline}
                </p>
                <h1 className="font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.15] mt-1 break-words">
                  PARSHWANATH INFOTECH AND SERVICES
                </h1>
              </div>
            </div>

            <p className="text-lg sm:text-xl text-slate-100 leading-relaxed max-w-2xl font-normal">
              {COMPANY_INFO.hero.supportingText}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#D4AF63] hover:bg-[#E8CA82] text-[#071629] font-bold text-lg shadow-lg transition-all"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#172333] hover:bg-[#1E2E44] text-white border-2 border-[#D4AF63]/70 hover:border-[#D4AF63] font-bold text-lg transition-all"
              >
                <PhoneCall className="w-5 h-5 text-[#F0D78C]" aria-hidden="true" />
                <span>Contact Us</span>
              </a>
            </div>
          </div>

          {/* Right Architectural Technology Showcase */}
          <div className="lg:col-span-5 min-w-0">
            <div className="rounded-2xl bg-[#0C1D35] border-2 border-[#D4AF63]/45 p-6 sm:p-8 shadow-2xl">
              <div className="flex items-center justify-between pb-5 mb-6 border-b border-[#D4AF63]/30">
                <div className="flex items-center gap-3">
                  <BrandEmblem className="w-10 h-10" />
                  <div>
                    <p className="font-display font-bold text-white text-base sm:text-lg">
                      Digital Engineering Stack
                    </p>
                    <p className="text-sm text-[#F0D78C] font-medium">
                      Built for Business Clarity
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#172333] border border-[#D4AF63]/40 text-xs font-bold text-[#F0D78C] uppercase tracking-wider">
                  Active
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {pillars.map(({ icon: Icon, label, sub }) => (
                  <div
                    key={label}
                    className="rounded-xl bg-[#172333] border border-[#D4AF63]/30 p-4 hover:border-[#D4AF63] transition-colors"
                  >
                    <div className="w-11 h-11 rounded-lg bg-[#071629] border border-[#D4AF63]/50 flex items-center justify-center mb-3">
                      <Icon className="w-6 h-6 text-[#F0D78C]" aria-hidden="true" />
                    </div>
                    <h2 className="font-display font-bold text-white text-base">{label}</h2>
                    <p className="text-sm text-slate-200 mt-1">{sub}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-[#D4AF63]/25 flex items-center justify-between gap-4 text-sm sm:text-base">
                <span className="text-slate-200 font-medium">Flagship Product</span>
                <a
                  href="#products"
                  className="inline-flex items-center gap-1.5 font-bold text-[#F0D78C] hover:text-white underline underline-offset-4"
                >
                  <span>BusinessSathi</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
