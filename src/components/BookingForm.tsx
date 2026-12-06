import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Copy,
  Check,
  AlertCircle,
  Calendar,
} from 'lucide-react';
import { siteConfig } from '../data/site';
import { Button } from './Button';
import {
  buildWhatsAppUrl,
  formatReadableDate,
  getNextOpenIsoDate,
  getTodayIsoDate,
  isPastIsoDate,
  isSundayIsoDate,
  normalizeIndianPhone,
} from '../lib/studioHours';
import { trackEvent } from '../lib/analytics';
import type { BookingPrefill } from '../types/site';

interface BookingFormProps {
  prefill?: BookingPrefill;
  source: 'section' | 'modal';
  onSuccessDone?: () => void;
}

interface FormErrors {
  name?: string;
  phone?: string;
  startDate?: string;
  rateLimit?: string;
}

interface SubmittedSummary {
  name: string;
  phone: string;
  interest: string;
  preferredBatch: string;
  startDate: string;
  experience: string;
  message: string;
  whatsappUrl: string;
  whatsappText: string;
}

const LAST_SUBMIT_STORAGE_KEY = 'sweatandshine_last_booking_ts';

export function BookingForm({ prefill, source }: BookingFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState<string>(prefill?.interest ?? 'Yoga');
  const [preferredBatch, setPreferredBatch] = useState<'Morning' | 'Evening'>(
    prefill?.preferredBatch ?? 'Morning'
  );
  const [startDate, setStartDate] = useState<string>(getNextOpenIsoDate());
  const [experience, setExperience] = useState<'Beginner' | 'Some experience' | 'Regular'>(
    prefill?.experience ?? 'Beginner'
  );
  const [message, setMessage] = useState<string>(prefill?.message ?? '');
  // Honeypot anti-spam field — invisible to real users
  const [websiteHoneypot, setWebsiteHoneypot] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedSummary | null>(null);
  const [copiedText, setCopiedText] = useState(false);

  // Sync incoming prefill when user clicks different class/quiz/plan buttons
  useEffect(() => {
    if (!prefill) return;
    if (prefill.interest) setInterest(prefill.interest);
    if (prefill.preferredBatch) setPreferredBatch(prefill.preferredBatch);
    if (prefill.experience) setExperience(prefill.experience);
    if (prefill.message !== undefined) setMessage(prefill.message);
    setSubmitted(null);
  }, [prefill]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }

    const phoneCheck = normalizeIndianPhone(phone);
    if (!phoneCheck.valid) {
      nextErrors.phone = 'Please enter a valid 10-digit Indian mobile number.';
    }

    if (!startDate) {
      nextErrors.startDate = 'Please select your preferred start date.';
    } else if (isPastIsoDate(startDate)) {
      nextErrors.startDate = 'Please pick today or an upcoming date.';
    } else if (isSundayIsoDate(startDate)) {
      nextErrors.startDate =
        'The studio is closed on Sundays. Please choose Monday to Saturday.';
    }

    // Client-side rate limit check
    try {
      const lastTs = Number(window.localStorage.getItem(LAST_SUBMIT_STORAGE_KEY) || '0');
      const diff = Date.now() - lastTs;
      if (lastTs > 0 && diff < siteConfig.booking.rateLimitCooldownMs) {
        const waitSecs = Math.ceil((siteConfig.booking.rateLimitCooldownMs - diff) / 1000);
        nextErrors.rateLimit = `We just received your request. Please wait ${waitSecs} seconds before submitting again, or tap WhatsApp below.`;
      }
    } catch {
      // Ignore storage failures in restricted contexts
    }

    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const normalizedPhone = normalizeIndianPhone(phone).cleaned;
    const readableDate = formatReadableDate(startDate);

    const whatsappLines = [
      `Namaste Ruby Ma'am! I would like to book a Free Trial Class at Sweat and Shine Fitness Studio.`,
      ``,
      `Name: ${name.trim()}`,
      `Phone: +91 ${normalizedPhone}`,
      `Interest: ${interest}`,
      `Preferred Batch: ${preferredBatch}`,
      `Preferred Start Date: ${readableDate}`,
      `Experience Level: ${experience}`,
      message.trim() ? `Notes: ${message.trim()}` : '',
    ].filter(Boolean);

    const whatsappText = whatsappLines.join('\n');
    const whatsappUrl = buildWhatsAppUrl(whatsappText);

    // Spam honeypot check: if filled by a bot, silently show success without posting
    if (!websiteHoneypot.trim()) {
      trackEvent('booking_submitted', {
        source,
        interest,
        preferredBatch,
        experience,
      });

      const webhookUrl = siteConfig.booking.webhookUrl.trim();
      if (webhookUrl && webhookUrl.startsWith('https://')) {
        try {
          await fetch(webhookUrl, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              timestamp: new Date().toISOString(),
              studio: siteConfig.brand.name,
              source,
              name: name.trim(),
              phone: `+91 ${normalizedPhone}`,
              interest,
              preferredBatch,
              startDate: readableDate,
              experience,
              message: message.trim(),
            }),
          });
        } catch {
          // Non-blocking: WhatsApp handoff ensures the lead still reaches the studio
        }
      }

      try {
        window.localStorage.setItem(LAST_SUBMIT_STORAGE_KEY, String(Date.now()));
      } catch {
        // Ignore storage errors
      }
    }

    setSubmitted({
      name: name.trim(),
      phone: `+91 ${normalizedPhone}`,
      interest,
      preferredBatch,
      startDate: readableDate,
      experience,
      message: message.trim(),
      whatsappUrl,
      whatsappText,
    });
    setIsSubmitting(false);
  };

  const handleCopyMessage = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.whatsappText);
      setCopiedText(true);
      window.setTimeout(() => setCopiedText(false), 2400);
    } catch {
      // Ignore clipboard restriction
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl bg-[#F7F3EC] border border-[#3A5A40]/25 p-6 sm:p-7 space-y-5"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2 className="w-7 h-7 text-[#3A5A40] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-display text-2xl font-normal text-[#1E2A22]">
              Your trial request is ready, {submitted.name}
            </h3>
            <p className="mt-1.5 text-sm text-[#576057] leading-relaxed">
              Tap below to send your prefilled request straight to Sweat and Shine Fitness Studio on WhatsApp ({siteConfig.contact.phoneDisplay}) so we can confirm your exact batch slot.
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-[13px] bg-[#E8DFCF]/45 rounded-2xl p-4 border border-[#1E2A22]/8">
          <div>
            <dt className="text-[#576057]">Interest</dt>
            <dd className="font-medium text-[#1E2A22] mt-0.5">{submitted.interest}</dd>
          </div>
          <div>
            <dt className="text-[#576057]">Preferred Batch</dt>
            <dd className="font-medium text-[#1E2A22] mt-0.5">{submitted.preferredBatch}</dd>
          </div>
          <div>
            <dt className="text-[#576057]">Preferred Start Date</dt>
            <dd className="font-medium text-[#1E2A22] mt-0.5">{submitted.startDate}</dd>
          </div>
          <div>
            <dt className="text-[#576057]">Experience</dt>
            <dd className="font-medium text-[#1E2A22] mt-0.5">{submitted.experience}</dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            href={submitted.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="md"
            onClick={() => trackEvent('whatsapp_click', { location: `booking_success_${source}` })}
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            Send on WhatsApp Now
          </Button>

          <Button variant="outline" size="md" onClick={handleCopyMessage}>
            {copiedText ? (
              <>
                <Check className="w-4 h-4 text-[#3A5A40]" aria-hidden="true" />
                Copied message
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                Copy details
              </>
            )}
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setSubmitted(null)}
          className="text-xs font-medium text-[#3A5A40] underline underline-offset-4 hover:text-[#2E4833] cursor-pointer"
        >
          Edit booking details or submit another request
        </button>
      </div>
    );
  }

  const inputBase =
    'w-full rounded-xl bg-[#F7F3EC] border border-[#1E2A22]/15 px-4 py-3 text-sm text-[#1E2A22] placeholder:text-[#6B726B]/80 focus:border-[#3A5A40] focus:outline-none focus:ring-2 focus:ring-[#3A5A40]/20 transition-colors';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {prefill?.contextLabel && (
        <div className="rounded-xl bg-[#E8DFCF]/60 border border-[#1E2A22]/10 px-4 py-2.5 text-xs text-[#1E2A22]">
          <span className="text-[#576057]">Selected: </span>
          <span className="font-medium text-[#3A5A40]">{prefill.contextLabel}</span>
        </div>
      )}

      {/* Hidden anti-spam honeypot */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`website-${source}`}>Leave this blank</label>
        <input
          id={`website-${source}`}
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={websiteHoneypot}
          onChange={(e) => setWebsiteHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`booking-name-${source}`}
            className="block text-xs font-medium text-[#1E2A22] mb-1.5"
          >
            Full Name <span className="text-[#C98B6B]">*</span>
          </label>
          <input
            id={`booking-name-${source}`}
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            aria-invalid={Boolean(errors.name)}
            className={inputBase}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-[#A34828]">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`booking-phone-${source}`}
            className="block text-xs font-medium text-[#1E2A22] mb-1.5"
          >
            Mobile / WhatsApp (10 digits) <span className="text-[#C98B6B]">*</span>
          </label>
          <input
            id={`booking-phone-${source}`}
            type="tel"
            inputMode="numeric"
            required
            autoComplete="tel"
            placeholder="e.g. 98765 43210"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            aria-invalid={Boolean(errors.phone)}
            className={`${inputBase} tabular-nums`}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-[#A34828]">{errors.phone}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`booking-interest-${source}`}
            className="block text-xs font-medium text-[#1E2A22] mb-1.5"
          >
            What are you interested in?
          </label>
          <select
            id={`booking-interest-${source}`}
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className={inputBase}
          >
            {siteConfig.booking.interests.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`booking-batch-${source}`}
            className="block text-xs font-medium text-[#1E2A22] mb-1.5"
          >
            Preferred Batch
          </label>
          <select
            id={`booking-batch-${source}`}
            value={preferredBatch}
            onChange={(e) => setPreferredBatch(e.target.value as 'Morning' | 'Evening')}
            className={inputBase}
          >
            {siteConfig.booking.batches.map((b) => (
              <option key={b.value} value={b.value}>
                {b.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`booking-date-${source}`}
            className="block text-xs font-medium text-[#1E2A22] mb-1.5"
          >
            Preferred Start Date (Mon–Sat) <span className="text-[#C98B6B]">*</span>
          </label>
          <div className="relative">
            <input
              id={`booking-date-${source}`}
              type="date"
              required
              min={getTodayIsoDate()}
              value={startDate}
              onChange={(e) => {
                const picked = e.target.value;
                setStartDate(picked);
                if (isSundayIsoDate(picked)) {
                  setErrors((prev) => ({
                    ...prev,
                    startDate:
                      'The studio is closed on Sundays. Please choose Monday to Saturday.',
                  }));
                } else {
                  setErrors((prev) => ({ ...prev, startDate: undefined }));
                }
              }}
              aria-invalid={Boolean(errors.startDate)}
              className={`${inputBase} tabular-nums`}
            />
          </div>
          {errors.startDate ? (
            <p className="mt-1 text-xs text-[#A34828]">{errors.startDate}</p>
          ) : (
            <p className="mt-1 text-[11px] text-[#6B726B] flex items-center gap-1">
              <Calendar className="w-3 h-3" aria-hidden="true" />
              Open Mon–Sat, 7:00 AM – 8:00 PM · Closed Sunday
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`booking-exp-${source}`}
            className="block text-xs font-medium text-[#1E2A22] mb-1.5"
          >
            Experience Level
          </label>
          <select
            id={`booking-exp-${source}`}
            value={experience}
            onChange={(e) =>
              setExperience(e.target.value as 'Beginner' | 'Some experience' | 'Regular')
            }
            className={inputBase}
          >
            {siteConfig.booking.experienceLevels.map((exp) => (
              <option key={exp.value} value={exp.value}>
                {exp.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor={`booking-message-${source}`}
          className="block text-xs font-medium text-[#1E2A22] mb-1.5"
        >
          Message or Health Notes (optional)
        </label>
        <textarea
          id={`booking-message-${source}`}
          rows={3}
          placeholder="Any preferred time slot, goals, or questions for Ruby Ma'am…"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${inputBase} resize-y`}
        />
      </div>

      {errors.rateLimit && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-2xl bg-[#C98B6B]/14 border border-[#C98B6B]/35 px-4 py-3 text-xs text-[#1E2A22]"
        >
          <AlertCircle className="w-4 h-4 text-[#C98B6B] shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errors.rateLimit}</span>
        </div>
      )}

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          className="w-full sm:w-auto"
        >
          {isSubmitting ? 'Preparing booking…' : 'Confirm Free Trial Request'}
        </Button>

        <span className="text-[11px] text-[#6B726B] leading-snug">
          No payment required · Instant WhatsApp confirmation
        </span>
      </div>
    </form>
  );
}
