import React from 'react';
import { Compass, Target, Building2, MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-22 bg-white text-[#172333]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm sm:text-base font-bold uppercase tracking-[0.2em] text-[#8A661E]">
            Company Profile
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#071629] leading-tight">
            {COMPANY_INFO.about.heading}
          </h2>
          <div className="mt-4 h-1 w-24 bg-[#D4AF63] rounded-full" />
        </div>

        <div className="mt-10 grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-lg sm:text-xl text-[#172333] leading-relaxed">
              {COMPANY_INFO.about.intro}
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3.5 p-5 rounded-xl bg-slate-50 border-2 border-slate-200">
                <MapPin className="w-6 h-6 text-[#8A661E] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-display font-bold text-[#071629] text-base">Headquarters</h3>
                  <p className="text-base text-[#172333] mt-0.5">{COMPANY_INFO.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5 p-5 rounded-xl bg-slate-50 border-2 border-slate-200">
                <Building2 className="w-6 h-6 text-[#8A661E] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-display font-bold text-[#071629] text-base">Business Structure</h3>
                  <p className="text-base text-[#172333] mt-0.5">{COMPANY_INFO.structure}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 sm:p-7 rounded-2xl bg-[#071629] text-white border-2 border-[#D4AF63] shadow-lg">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-11 h-11 rounded-lg bg-[#172333] border border-[#D4AF63]/60 flex items-center justify-center">
                  <Compass className="w-6 h-6 text-[#F0D78C]" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#F0D78C]">Our Vision</h3>
              </div>
              <p className="text-base sm:text-lg text-slate-100 leading-relaxed">
                &ldquo;{COMPANY_INFO.about.vision}&rdquo;
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl bg-slate-50 text-[#071629] border-2 border-[#071629]/20 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-11 h-11 rounded-lg bg-[#071629] flex items-center justify-center">
                  <Target className="w-6 h-6 text-[#F0D78C]" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#071629]">Our Mission</h3>
              </div>
              <p className="text-base sm:text-lg text-[#172333] leading-relaxed">
                &ldquo;{COMPANY_INFO.about.mission}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
