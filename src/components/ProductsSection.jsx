import React from 'react';
import {
  ExternalLink,
  CheckCircle2,
  Receipt,
  Store,
  ShoppingBag,
  PackageCheck,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export function ProductsSection() {
  const { product } = COMPANY_INFO;

  return (
    <section id="products" className="py-16 sm:py-22 bg-white text-[#172333]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm sm:text-base font-bold uppercase tracking-[0.2em] text-[#8A661E]">
            Flagship Product
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#071629]">
            Our Products
          </h2>
          <div className="mt-4 h-1 w-24 bg-[#D4AF63] rounded-full" />
        </div>

        <div className="mt-10 rounded-3xl bg-[#071629] text-white border-2 border-[#D4AF63] overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 p-5 sm:p-10 lg:p-12 items-center">
            {/* Left Details */}
            <div className="lg:col-span-7 space-y-6 min-w-0">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#172333] border border-[#D4AF63]/60">
                <Store className="w-5 h-5 text-[#F0D78C]" aria-hidden="true" />
                <span className="font-display font-bold text-sm sm:text-base tracking-wide text-[#F0D78C]">
                  {product.tagline}
                </span>
              </div>

              <div>
                <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                  {product.name}
                </h3>
                <p className="mt-2 text-base sm:text-lg font-semibold text-[#F0D78C]">
                  {product.displayUrl}
                </p>
              </div>

              <p className="text-lg sm:text-xl text-slate-100 leading-relaxed">
                {product.description}
              </p>

              <ul className="space-y-3.5 pt-1">
                {product.features.map((feat) => (
                  <li key={feat.title} className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#D4AF63] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="font-bold text-white text-base sm:text-lg">
                        {feat.title}:
                      </span>{' '}
                      <span className="text-slate-200 text-base sm:text-lg">
                        {feat.detail}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-4 pt-3">
                <a
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#D4AF63] hover:bg-[#E8CA82] text-[#071629] font-bold text-lg shadow-lg transition-colors"
                >
                  <span>Visit BusinessSathi</span>
                  <ExternalLink className="w-5 h-5" aria-hidden="true" />
                </a>
                <a
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#172333] hover:bg-[#203046] text-white border-2 border-[#D4AF63]/70 hover:border-[#D4AF63] font-bold text-lg transition-colors"
                >
                  <span>Open Website</span>
                  <ExternalLink className="w-5 h-5 text-[#F0D78C]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Clean Product Preview Frame */}
            <div className="lg:col-span-5 min-w-0">
              <div className="rounded-2xl bg-[#0F233D] border-2 border-[#D4AF63]/50 p-5 sm:p-6 shadow-xl space-y-4">
                <div className="flex items-center justify-between border-b border-[#D4AF63]/25 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#D4AF63]" />
                    <span className="w-3 h-3 rounded-full bg-slate-400/60" />
                    <span className="w-3 h-3 rounded-full bg-slate-400/40" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-[#F0D78C] tracking-wide">
                    {product.displayUrl}
                  </span>
                </div>

                {/* Module Preview Cards (representing implemented BusinessSathi modules) */}
                <div className="space-y-3">
                  <div className="rounded-xl bg-[#172333] border border-[#D4AF63]/35 p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[#071629] border border-[#D4AF63]/50 flex items-center justify-center shrink-0">
                      <Receipt className="w-6 h-6 text-[#F0D78C]" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-display font-bold text-white text-base">
                        Invoicing &amp; Billing
                      </p>
                      <p className="text-sm text-slate-200">
                        Structured bills, customer selection &amp; PDF output
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#172333] border border-[#D4AF63]/35 p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[#071629] border border-[#D4AF63]/50 flex items-center justify-center shrink-0">
                      <Store className="w-6 h-6 text-[#F0D78C]" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-display font-bold text-white text-base">
                        Online Catalog Storefront
                      </p>
                      <p className="text-sm text-slate-200">
                        Public store catalog for customer product browsing
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#172333] border border-[#D4AF63]/35 p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[#071629] border border-[#D4AF63]/50 flex items-center justify-center shrink-0">
                      <ShoppingBag className="w-6 h-6 text-[#F0D78C]" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-display font-bold text-white text-base">
                        Digital Orders &amp; Inventory
                      </p>
                      <p className="text-sm text-slate-200">
                        Online order intake &amp; live product stock management
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-[#071629] border border-dashed border-[#D4AF63]/50 p-4 text-center">
                  <PackageCheck className="w-6 h-6 text-[#D4AF63] mx-auto mb-1.5" aria-hidden="true" />
                  <p className="text-sm text-slate-200 font-medium">
                    Product UI Preview —{' '}
                    <a
                      href={product.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#F0D78C] font-bold underline underline-offset-4 hover:text-white"
                    >
                      Launch Live Application
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
