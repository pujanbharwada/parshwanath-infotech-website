import React from 'react';
import { ExternalLink } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COMPANY_INFO } from '../data/companyData';

export function Footer() {
  return (
    <footer className="bg-[#071629] text-white border-t-4 border-[#D4AF63]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <BrandLogo variant="dark" showTagline={true} />
            <p className="text-base text-slate-200 max-w-md leading-relaxed pt-2">
              {COMPANY_INFO.structure} &bull; {COMPANY_INFO.location}. Registered under Udyam/MSME and Maharashtra Gumasta / Shop &amp; Establishment.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-lg font-bold text-[#F0D78C] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {COMPANY_INFO.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-base text-slate-100 hover:text-[#F0D78C] transition-colors font-medium"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h3 className="font-display text-lg font-bold text-[#F0D78C]">
              Our Product
            </h3>
            <div className="rounded-xl bg-[#172333] border border-[#D4AF63]/40 p-4">
              <p className="font-display font-bold text-white text-lg">
                {COMPANY_INFO.product.name}
              </p>
              <p className="text-sm text-slate-200 mt-1">
                {COMPANY_INFO.product.tagline}
              </p>
              <a
                href={COMPANY_INFO.product.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-base font-bold text-[#F0D78C] hover:text-white underline underline-offset-4"
              >
                <span>{COMPANY_INFO.product.url}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#D4AF63]/25 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-base text-slate-200">
            &copy; 2026 {COMPANY_INFO.name}. All Rights Reserved.
          </p>
          <p className="text-sm text-[#F0D78C] font-semibold tracking-wider uppercase">
            {COMPANY_INFO.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
