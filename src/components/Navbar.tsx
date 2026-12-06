import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { siteConfig } from '../data/site';
import { Button } from './Button';
import { buildWhatsAppUrl } from '../lib/studioHours';
import { trackEvent } from '../lib/analytics';
import { useFocusTrap } from '../hooks/useFocusTrap';
import type { BookingPrefill } from '../types/site';

interface NavbarProps {
  onBookTrial: (prefill?: BookingPrefill) => void;
}

export function Navbar({ onBookTrial }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const drawerRef = useFocusTrap(mobileOpen, () => setMobileOpen(false));

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          scrolled
            ? 'bg-[#F7F3EC]/90 backdrop-blur-md border-b border-[#1E2A22]/10 shadow-[0_6px_24px_-14px_rgba(30,42,34,0.16)]'
            : 'bg-[#F7F3EC]/80 backdrop-blur-md border-b border-[#1E2A22]/6'
        }`}
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
          {/* Brand zone */}
          <a
            href="#top"
            className="flex flex-col leading-none whitespace-nowrap shrink-0 group"
            aria-label={`${siteConfig.brand.name} — Home`}
          >
            <span className="font-display text-lg sm:text-[1.25rem] font-medium tracking-[-0.015em] text-[#1E2A22] group-hover:text-[#3A5A40] transition-colors">
              {siteConfig.brand.shortName}
            </span>
            <span className="text-[11px] text-[#576057] tracking-[0.02em] mt-0.5">
              {siteConfig.brand.locationTag}
            </span>
          </a>

          {/* Navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#1E2A22]/80"
          >
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#3A5A40] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#3A5A40] after:transition-all after:duration-200 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Primary action & mobile drawer trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex"
              onClick={() => {
                trackEvent('cta_click', { location: 'navbar' });
                onBookTrial({ contextLabel: 'Free Trial Class' });
              }}
            >
              Book Free Trial
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#1E2A22] hover:bg-[#E8DFCF]/80 transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-in navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#1E2A22]/45 backdrop-blur-[2px]"
              aria-hidden="true"
            />
            <motion.aside
              id="mobile-nav-drawer"
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              tabIndex={-1}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 right-0 bottom-0 w-[min(86vw,340px)] bg-[#F7F3EC] text-[#1E2A22] shadow-2xl flex flex-col justify-between p-6 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#1E2A22]/10">
                  <div className="flex flex-col leading-tight">
                    <span className="font-display text-lg font-medium text-[#1E2A22]">
                      {siteConfig.brand.shortName}
                    </span>
                    <span className="text-xs text-[#576057]">
                      {siteConfig.brand.locationTag}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-10 h-10 rounded-full flex items-center justify-center text-[#1E2A22] hover:bg-[#E8DFCF] transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Mobile links" className="mt-6 flex flex-col gap-1">
                  {siteConfig.navigation.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="py-3 px-3 rounded-xl font-display text-xl text-[#1E2A22] hover:bg-[#E8DFCF]/70 transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                  <a
                    href="#calm"
                    onClick={() => setMobileOpen(false)}
                    className="py-3 px-3 rounded-xl font-display text-xl text-[#1E2A22] hover:bg-[#E8DFCF]/70 transition-colors"
                  >
                    2-Minute Calm
                  </a>
                  <a
                    href="#faq"
                    onClick={() => setMobileOpen(false)}
                    className="py-3 px-3 rounded-xl font-display text-xl text-[#1E2A22] hover:bg-[#E8DFCF]/70 transition-colors"
                  >
                    FAQ
                  </a>
                </nav>
              </div>

              <div className="pt-6 border-t border-[#1E2A22]/10 flex flex-col gap-3">
                <Button
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={() => {
                    setMobileOpen(false);
                    trackEvent('cta_click', { location: 'mobile_drawer' });
                    onBookTrial({ contextLabel: 'Free Trial Class' });
                  }}
                >
                  Book a Free Trial Class
                </Button>

                <div className="grid grid-cols-2 gap-2.5">
                  <Button
                    href={siteConfig.contact.phoneHref}
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => trackEvent('phone_click', { location: 'mobile_drawer' })}
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    Call
                  </Button>
                  <Button
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="sm"
                    className="w-full"
                    onClick={() => trackEvent('whatsapp_click', { location: 'mobile_drawer' })}
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    WhatsApp
                  </Button>
                </div>

                <p className="text-xs text-[#576057] leading-relaxed mt-1">
                  {siteConfig.contact.addressLine1}, {siteConfig.contact.addressLine2}
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
