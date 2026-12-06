import { useEffect, useState } from 'react';
import { MapPin, Phone, MessageCircle, Navigation, Clock } from 'lucide-react';
import { siteConfig } from '../data/site';
import { Section, SectionHeader } from '../components/Section';
import { Button } from '../components/Button';
import { buildWhatsAppUrl, getStudioLiveStatus } from '../lib/studioHours';
import { trackEvent } from '../lib/analytics';

export function LocationSection() {
  const [liveStatus, setLiveStatus] = useState(() => getStudioLiveStatus());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setLiveStatus(getStudioLiveStatus());
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  const embedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    siteConfig.contact.googleMapsQuery
  )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <Section id="location" tone="cream">
      <div className="mb-12">
        <SectionHeader
          eyebrow="Visit the Studio"
          heading="Find us in Nagla Laturi,"
          headingItalic="Agra."
          description="Located peacefully in Defence Estate, Phase 2. Drop in during studio hours or message us ahead so we can welcome you."
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Embedded Google Map */}
        <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-[#1E2A22]/10 bg-[#E8DFCF] soft-shadow min-h-[340px] sm:min-h-[420px] flex flex-col">
          <iframe
            title="Sweat and Shine Fitness Studio location map in Defence Estate, Phase 2, Nagla Laturi, Agra"
            src={embedSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full flex-1 min-h-[340px] sm:min-h-[420px] border-0"
          />
        </div>

        {/* Studio Details & Hours Table */}
        <div className="lg:col-span-5 bg-[#FBF9F5] border border-[#1E2A22]/10 rounded-3xl p-6 sm:p-8 soft-shadow flex flex-col justify-between gap-7">
          <div className="space-y-6">
            {/* Live status */}
            <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#3A5A40]">
              <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{liveStatus.label}</span>
            </div>

            {/* Address */}
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#3A5A40] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-display text-xl text-[#1E2A22]">
                  {siteConfig.brand.name}
                </h3>
                <p className="text-xs text-[#576057] mt-0.5">
                  Also known as {siteConfig.brand.alternateName}
                </p>
                <address className="not-italic mt-2 text-sm leading-relaxed text-[#576057]">
                  {siteConfig.contact.addressLine1}
                  <br />
                  {siteConfig.contact.addressLine2}
                </address>
              </div>
            </div>

            {/* Hours table */}
            <div className="pt-5 border-t border-[#1E2A22]/10">
              <h4 className="text-xs font-medium tracking-[0.12em] text-[#3A5A40] mb-3">
                Opening Hours
              </h4>
              <table className="w-full text-sm">
                <tbody className="divide-y divide-[#1E2A22]/8">
                  {siteConfig.hours.scheduleTable.map((row) => {
                    const isToday = row.day === liveStatus.todayName;
                    return (
                      <tr
                        key={row.day}
                        className={isToday ? 'font-medium text-[#1E2A22]' : 'text-[#576057]'}
                      >
                        <td className="py-2 pr-3">
                          {row.day}
                          {isToday && (
                            <span className="ml-2 text-[11px] font-medium text-[#3A5A40]">
                              (Today)
                            </span>
                          )}
                        </td>
                        <td
                          className={`py-2 text-right tabular-nums ${
                            !row.isOpen ? 'text-[#C98B6B]' : ''
                          }`}
                        >
                          {row.hours}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Actions */}
          <div className="pt-5 border-t border-[#1E2A22]/10 flex flex-col gap-3">
            <Button
              href={siteConfig.contact.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="md"
              className="w-full"
              onClick={() => trackEvent('directions_click', { location: 'location_section' })}
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              Get Directions
            </Button>

            <div className="grid grid-cols-2 gap-2.5">
              <Button
                href={siteConfig.contact.phoneHref}
                variant="outline"
                size="sm"
                className="w-full"
                onClick={() => trackEvent('phone_click', { location: 'location_section' })}
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                Call Studio
              </Button>

              <Button
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="sm"
                className="w-full"
                onClick={() => trackEvent('whatsapp_click', { location: 'location_section' })}
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
