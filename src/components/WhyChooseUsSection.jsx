import React from 'react';
import { Lightbulb, Wrench, Cpu, Users, Headset } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

const WHY_ICONS = [Lightbulb, Wrench, Cpu, Users, Headset];

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="py-16 sm:py-22 bg-[#071629] text-white border-y-4 border-[#D4AF63]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm sm:text-base font-bold uppercase tracking-[0.2em] text-[#F0D78C]">
            Our Commitment
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-white">
            Why Choose Us?
          </h2>
          <div className="mt-4 h-1 w-24 bg-[#D4AF63] rounded-full" />
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {COMPANY_INFO.whyChooseUs.map((item, idx) => {
            const Icon = WHY_ICONS[idx % WHY_ICONS.length];
            const spanClass = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            return (
              <div
                key={item.title}
                className={`${spanClass} rounded-2xl bg-[#172333] border-2 border-[#D4AF63]/35 hover:border-[#D4AF63] p-7 transition-colors`}
              >
                <div className="w-13 h-13 rounded-xl bg-[#071629] border border-[#D4AF63]/60 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-[#F0D78C]" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-white capitalize">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-base sm:text-lg text-slate-200 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
