import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { Clock, MapPin, MessageCircle, Star, ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/site';
import { Button } from '../components/Button';
import { StudioImage } from '../components/StudioImage';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { buildWhatsAppUrl, getStudioLiveStatus } from '../lib/studioHours';
import { trackEvent } from '../lib/analytics';
import type { BookingPrefill } from '../types/site';

interface HeroSectionProps {
  onBookTrial: (prefill?: BookingPrefill) => void;
}

export function HeroSection({ onBookTrial }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [liveStatus, setLiveStatus] = useState(() => getStudioLiveStatus());

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setLiveStatus(getStudioLiveStatus());
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden bg-[#1E2A22] text-[#F7F3EC] min-h-[min(88vh,780px)] flex items-center"
    >
      {/* Full-bleed natural-light sanctuary backdrop with gentle GPU parallax */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: parallaxY }}
        className="absolute inset-0 -top-6 -bottom-10 will-change-transform"
        aria-hidden="true"
      >
        <StudioImage
          src={siteConfig.hero.image}
          alt={siteConfig.hero.imageAlt}
          priority
          className="w-full h-full object-cover object-center scale-[1.03]"
        />
      </motion.div>

      {/* Measured contrast scrim ensuring >7:1 readability across bright sunlit zones */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#1E2A22]/85 via-[#1E2A22]/60 to-[#1E2A22]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1E2A22]/80 via-transparent to-[#1E2A22]/25"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 sm:px-8 py-20 sm:py-24 lg:py-28">
        <div className="max-w-2xl">
          {/* Live computed Agra studio hours status */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start gap-1.5 max-w-full text-xs sm:text-[13px] font-medium text-[#E8DFCF] mb-6"
          >
            <div className="flex flex-nowrap items-center gap-2 max-w-full">
              <Clock className="w-4 h-4 text-[#A3B18A] shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap truncate min-w-0">{liveStatus.label}</span>
            </div>
            <div className="flex flex-nowrap items-center gap-2 max-w-full text-[#E8DFCF]/85">
              <MapPin className="w-4 h-4 text-[#A3B18A] shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap truncate min-w-0">
                {siteConfig.hero.eyebrow}
              </span>
            </div>
          </motion.div>

          {/* Main editorial display headline */}
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(2.5rem,5.4vw,4.35rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#F7F3EC]"
          >
            {siteConfig.hero.headlinePrefix}{' '}
            <em className="italic font-light text-[#E8DFCF]">
              {siteConfig.hero.headlineItalic}
            </em>{' '}
            <span className="block sm:inline">{siteConfig.hero.headlineSuffix}</span>
          </motion.h1>

          {/* Serene subtext */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-[15px] sm:text-lg leading-relaxed text-[#F7F3EC]/88 max-w-[54ch]"
          >
            {siteConfig.hero.subtext}
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <Button
              variant="inverse"
              size="lg"
              onClick={() => {
                trackEvent('cta_click', { location: 'hero_primary' });
                onBookTrial({ contextLabel: 'Free Trial Class' });
              }}
            >
              {siteConfig.hero.primaryCta}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>

            <Button
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              variant="glass"
              size="lg"
              onClick={() => trackEvent('whatsapp_click', { location: 'hero_secondary' })}
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              {siteConfig.hero.secondaryCta}
            </Button>
          </motion.div>

          {/* Clean unboxed Trust Strip — exact real facts only */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.34 }}
            className="mt-12 pt-6 border-t border-[#F7F3EC]/20 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#E8DFCF]"
          >
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 fill-[#C98B6B] text-[#C98B6B]" aria-hidden="true" />
              <span className="font-semibold text-[#F7F3EC]">
                <AnimatedCounter value={siteConfig.rating.score} decimals={1} />
              </span>
              <span className="text-[#E8DFCF]/85">{siteConfig.rating.label}</span>
            </div>

            <span className="font-medium text-[#F7F3EC]">Yoga + Aerobics</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
