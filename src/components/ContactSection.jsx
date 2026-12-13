import React from 'react';
import { Phone, Mail, MessageCircle, MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export function ContactSection() {
  const { contact, location } = COMPANY_INFO;

  return (
    <section id="contact" className="py-16 sm:py-22 bg-white text-[#172333]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-sm sm:text-base font-bold uppercase tracking-[0.2em] text-[#8A661E]">
            Get In Touch
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#071629]">
            Contact Us
          </h2>
          <div className="mt-4 h-1 w-24 bg-[#D4AF63] rounded-full mx-auto" />
          <p className="mt-5 text-lg sm:text-xl text-[#172333]">
            Let&apos;s build a smarter digital future together. Reach out directly by phone, WhatsApp, or email.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="rounded-2xl bg-slate-50 border-2 border-slate-200 p-7 flex items-start gap-4">
            <div className="w-13 h-13 rounded-xl bg-[#071629] border border-[#D4AF63] flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6 text-[#F0D78C]" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-[#8A661E]">
                Phone &amp; WhatsApp
              </p>
              <a
                href={contact.phoneHref}
                className="mt-1 block font-display text-xl sm:text-2xl font-extrabold text-[#071629] hover:text-[#8A661E] transition-colors"
              >
                {contact.phoneDisplay}
              </a>
              <p className="mt-1 text-base text-[#172333] flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#8A661E] shrink-0" aria-hidden="true" />
                <span>{location}</span>
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-50 border-2 border-slate-200 p-7 flex items-start gap-4">
            <div className="w-13 h-13 rounded-xl bg-[#071629] border border-[#D4AF63] flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6 text-[#F0D78C]" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold uppercase tracking-wider text-[#8A661E]">
                Email Address
              </p>
              <a
                href={contact.emailHref}
                className="mt-1 block font-display text-lg sm:text-xl font-extrabold text-[#071629] hover:text-[#8A661E] break-all transition-colors"
              >
                {contact.email}
              </a>
              <p className="mt-1 text-base text-[#172333]">
                Direct business inquiries &amp; support
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-4 max-w-4xl mx-auto">
          <a
            href={contact.phoneHref}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#071629] hover:bg-[#172333] text-white border-2 border-[#071629] font-bold text-lg shadow-md transition-colors"
          >
            <Phone className="w-5 h-5 text-[#F0D78C]" aria-hidden="true" />
            <span>Call Now</span>
          </a>

          <a
            href={contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#D4AF63] hover:bg-[#E8CA82] text-[#071629] font-bold text-lg shadow-md transition-colors"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <span>WhatsApp Us</span>
          </a>

          <a
            href={contact.emailHref}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-white hover:bg-slate-100 text-[#071629] border-2 border-[#071629] font-bold text-lg shadow-sm transition-colors"
          >
            <Mail className="w-5 h-5 text-[#8A661E]" aria-hidden="true" />
            <span>Send Email</span>
          </a>
        </div>
      </div>
    </section>
  );
}
