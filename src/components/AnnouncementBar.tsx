import { useState } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/site';
import { trackEvent } from '../lib/analytics';
import type { BookingPrefill } from '../types/site';

interface AnnouncementBarProps {
  onBookTrial: (prefill?: BookingPrefill) => void;
}

export function AnnouncementBar({ onBookTrial }: AnnouncementBarProps) {
  const [dismissed, setDismissed] = useState(false);

  if (!siteConfig.announcement.enabled || dismissed) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Studio announcement"
      className="bg-[#3A5A40] text-[#F7F3EC] border-b border-[#F7F3EC]/10"
    >
      <div className="mx-auto max-w-[1200px] px-3 sm:px-8 py-2 flex items-center justify-between gap-2 sm:gap-3 text-[11px] sm:text-[13px]">
        <div className="flex flex-nowrap items-center gap-2 sm:gap-3 flex-1 min-w-0 justify-start">
          <span className="text-[#F7F3EC]/95 leading-snug truncate">
            {siteConfig.announcement.text}
          </span>
          <button
            type="button"
            onClick={() => {
              trackEvent('cta_click', { location: 'announcement_bar' });
              onBookTrial({ contextLabel: 'Free Trial Offer' });
            }}
            className="inline-flex items-center gap-1 font-medium text-[#E8DFCF] hover:text-white underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {siteConfig.announcement.ctaText}
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement"
          className="p-1.5 -mr-1 rounded-full text-[#F7F3EC]/75 hover:text-[#F7F3EC] hover:bg-[#F7F3EC]/10 transition-colors shrink-0 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
