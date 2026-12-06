import { Phone, MessageCircle, MapPin } from 'lucide-react';
import { siteConfig } from '../data/site';
import { Section, SectionHeader } from '../components/Section';
import { BookingForm } from '../components/BookingForm';
import { buildWhatsAppUrl } from '../lib/studioHours';
import { trackEvent } from '../lib/analytics';

export function BookingSection() {
  return (
    <Section id="book" tone="sand">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="Start Gently"
            heading="Reserve your free"
            headingItalic="trial class."
            description="Tell us when you would like to visit and whether you prefer yoga, aerobics, or a mix of both. We will confirm your comfortable slot right on WhatsApp."
          />

          <div className="mt-8 space-y-4 pt-6 border-t border-[#1E2A22]/12 text-sm text-[#1E2A22]/85">
            <a
              href={siteConfig.contact.phoneHref}
              onClick={() => trackEvent('phone_click', { location: 'booking_section' })}
              className="flex items-center gap-3 hover:text-[#3A5A40] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#3A5A40] shrink-0" aria-hidden="true" />
              <span className="font-medium tabular-nums">{siteConfig.contact.phoneDisplay}</span>
            </a>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { location: 'booking_section' })}
              className="flex items-center gap-3 hover:text-[#3A5A40] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#3A5A40] shrink-0" aria-hidden="true" />
              <span>Chat directly on WhatsApp</span>
            </a>

            <div className="flex items-start gap-3 text-[#576057]">
              <MapPin className="w-4 h-4 text-[#3A5A40] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{siteConfig.contact.fullAddress}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#FBF9F5] border border-[#1E2A22]/10 rounded-3xl p-6 sm:p-9 soft-shadow">
          <BookingForm source="section" />
        </div>
      </div>
    </Section>
  );
}
