import { MessageCircle, Phone, Calendar } from 'lucide-react';
import { siteConfig } from '../data/site';
import { buildWhatsAppUrl } from '../lib/studioHours';
import { trackEvent } from '../lib/analytics';
import type { BookingPrefill } from '../types/site';

interface FloatingActionsProps {
  onBookTrial: (prefill?: BookingPrefill) => void;
}

export function FloatingActions({ onBookTrial }: FloatingActionsProps) {
  return (
    <>
      {/* Desktop floating WhatsApp button */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Sweat and Shine Fitness Studio"
        onClick={() => trackEvent('whatsapp_click', { location: 'floating_desktop' })}
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 px-4 py-3 rounded-full bg-[#3A5A40] text-[#F7F3EC] hover:bg-[#2E4833] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
        <span className="text-sm font-medium whitespace-nowrap">WhatsApp Us</span>
      </a>

      {/* Mobile sticky bottom CTA bar (Call | Free Trial | WhatsApp) */}
      <nav
        aria-label="Quick studio actions"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#F7F3EC]/95 backdrop-blur-md border-t border-[#1E2A22]/12 px-3 py-2"
      >
        <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
          <a
            href={siteConfig.contact.phoneHref}
            onClick={() => trackEvent('phone_click', { location: 'mobile_sticky_bar' })}
            className="flex items-center justify-center gap-1.5 min-h-[44px] rounded-full border border-[#1E2A22]/15 bg-[#FBF9F5] text-xs font-medium text-[#1E2A22] active:scale-[0.98] transition-transform"
          >
            <Phone className="w-3.5 h-3.5 text-[#3A5A40]" aria-hidden="true" />
            <span>Call</span>
          </a>

          <button
            type="button"
            onClick={() => {
              trackEvent('cta_click', { location: 'mobile_sticky_bar' });
              onBookTrial({ contextLabel: 'Free Trial Class' });
            }}
            className="flex items-center justify-center gap-1.5 min-h-[44px] rounded-full bg-[#3A5A40] text-xs font-medium text-[#F7F3EC] shadow-xs active:scale-[0.98] transition-transform cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Free Trial</span>
          </button>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { location: 'mobile_sticky_bar' })}
            className="flex items-center justify-center gap-1.5 min-h-[44px] rounded-full bg-[#E8DFCF] text-xs font-medium text-[#1E2A22] active:scale-[0.98] transition-transform"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#3A5A40]" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </nav>
    </>
  );
}
