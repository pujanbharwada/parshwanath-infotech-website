import React from 'react';
import { Code2, Globe, Smartphone, Workflow, CloudCog } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

const ICON_MAP = {
  Code2,
  Globe,
  Smartphone,
  Workflow,
  CloudCog,
};

export function ServicesSection() {
  return (
    <section id="services" className="py-16 sm:py-22 bg-slate-50 text-[#172333] border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm sm:text-base font-bold uppercase tracking-[0.2em] text-[#8A661E]">
            What We Deliver
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#071629]">
            Our Services
          </h2>
          <div className="mt-4 h-1 w-24 bg-[#D4AF63] rounded-full" />
          <p className="mt-5 text-lg sm:text-xl text-[#172333]">
            Focused engineering services built for reliability, clarity, and everyday business performance.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {COMPANY_INFO.services.map((service, index) => {
            const Icon = ICON_MAP[service.icon] || Code2;
            const spanClass = index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            return (
              <article
                key={service.id}
                className={`${spanClass} group flex flex-col justify-between rounded-2xl bg-white p-7 border-2 border-slate-200 hover:border-[#D4AF63] shadow-sm hover:shadow-xl transition-all duration-200`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-xl bg-[#071629] group-hover:bg-[#172333] border-2 border-[#D4AF63]/60 flex items-center justify-center transition-colors">
                      <Icon className="w-7 h-7 text-[#F0D78C]" aria-hidden="true" />
                    </div>
                    <span className="font-display font-bold text-base text-[#8A661E]">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#071629] leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-base sm:text-lg text-[#172333] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <span className="inline-block h-1 w-10 bg-[#D4AF63] group-hover:w-20 rounded-full transition-all duration-200" />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
