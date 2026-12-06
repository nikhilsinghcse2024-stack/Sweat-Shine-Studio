import { Instagram, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../data/site';
import { buildWhatsAppUrl } from '../lib/studioHours';
import { trackEvent } from '../lib/analytics';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1E2A22] text-[#E8DFCF] pt-16 pb-28 md:pb-12 border-t border-[#F7F3EC]/10">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#F7F3EC]/12">
          {/* Brand */}
          <div className="md:col-span-5">
            <a href="#top" className="inline-block">
              <span className="font-display text-2xl font-normal text-[#F7F3EC]">
                {siteConfig.brand.name}
              </span>
            </a>
            <p className="mt-1.5 text-xs text-[#A3B18A] tracking-[0.06em]">
              {siteConfig.brand.descriptor} · Also known as {siteConfig.brand.alternateName}
            </p>
            <p className="mt-4 text-sm text-[#E8DFCF]/75 leading-relaxed max-w-sm">
              {siteConfig.contact.fullAddress}
            </p>
            <p className="mt-2 text-xs text-[#E8DFCF]/60">
              {siteConfig.hours.summary}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-medium tracking-[0.14em] text-[#A3B18A] mb-4">
              Quick Links
            </h2>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#E8DFCF]/85">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-[#F7F3EC] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#calm" className="hover:text-[#F7F3EC] transition-colors">
                  2-Minute Calm
                </a>
              </li>
              <li>
                <a href="#instructor" className="hover:text-[#F7F3EC] transition-colors">
                  Instructor
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#F7F3EC] transition-colors">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#F7F3EC] transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-medium tracking-[0.14em] text-[#A3B18A] mb-4">
              Connect
            </h2>
            <div className="space-y-3 text-sm">
              <a
                href={siteConfig.contact.phoneHref}
                onClick={() => trackEvent('phone_click', { location: 'footer' })}
                className="flex items-center gap-2.5 text-[#E8DFCF]/90 hover:text-[#F7F3EC] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#A3B18A]" aria-hidden="true" />
                {siteConfig.contact.phoneDisplay}
              </a>

              <div className="flex items-center gap-3 pt-1">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Sweat and Shine Fitness Studio on WhatsApp"
                  onClick={() => trackEvent('whatsapp_click', { location: 'footer' })}
                  className="w-10 h-10 rounded-full bg-[#F7F3EC]/10 hover:bg-[#3A5A40] text-[#F7F3EC] flex items-center justify-center transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram (placeholder link)"
                  className="w-10 h-10 rounded-full bg-[#F7F3EC]/10 hover:bg-[#3A5A40] text-[#F7F3EC] flex items-center justify-center transition-colors"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
              <p className="text-[11px] text-[#E8DFCF]/55">
                Instagram: {siteConfig.contact.instagramHandle}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#E8DFCF]/60">
          <p>
            &copy; {year} {siteConfig.brand.name}. All rights reserved.
          </p>
          <p>Nagla Laturi, Agra · Yoga &amp; Aerobics Studio</p>
        </div>
      </div>
    </footer>
  );
}
