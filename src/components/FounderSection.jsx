import React from 'react';
import { UserCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export function FounderSection() {
  const { founder, name } = COMPANY_INFO;

  return (
    <section id="founder" className="py-16 sm:py-22 bg-slate-50 text-[#172333] border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border-2 border-slate-200 p-8 sm:p-12 shadow-md">
          <div className="grid md:grid-cols-12 gap-8 items-center">
            {/* Architectural Monogram Portrait Placeholder (No AI-generated fake face) */}
            <div className="md:col-span-4 flex justify-center">
              <div
                className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-2xl bg-[#071629] border-4 border-[#D4AF63] flex flex-col items-center justify-center shadow-xl"
                role="img"
                aria-label="Founder Monogram for Pujan Bharwada"
              >
                <div className="absolute inset-3 rounded-xl border border-[#D4AF63]/40 pointer-events-none" />
                <span className="font-display text-5xl sm:text-6xl font-extrabold tracking-wider text-white">
                  PB
                </span>
                <span className="mt-2 text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#F0D78C]">
                  {founder.designation}
                </span>
              </div>
            </div>

            <div className="md:col-span-8 space-y-4 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-[#D4AF63] text-[#8A661E] text-sm font-bold uppercase tracking-wider">
                <UserCheck className="w-4 h-4" aria-hidden="true" />
                <span>Leadership</span>
              </div>

              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#071629]">
                  {founder.name}
                </h2>
                <p className="mt-1 text-lg font-bold text-[#8A661E]">
                  {founder.designation} &bull; {name}
                </p>
              </div>

              <blockquote className="text-lg sm:text-xl text-[#172333] leading-relaxed font-medium border-l-4 border-[#D4AF63] pl-5 text-left">
                &ldquo;{founder.bio}&rdquo;
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
