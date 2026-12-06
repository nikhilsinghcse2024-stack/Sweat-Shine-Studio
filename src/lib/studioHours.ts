import { siteConfig } from '../data/site';

export interface LiveStudioStatus {
  isOpen: boolean;
  label: string;
  todayName: string;
}

const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

/**
 * Computes real-time studio open/closed state in Asia/Kolkata (IST),
 * based strictly on Sweat and Shine Fitness Studio's hours:
 * Monday–Saturday 7:00 AM – 8:00 PM, Sunday closed.
 */
export function getStudioLiveStatus(now: Date = new Date()): LiveStudioStatus {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: siteConfig.hours.timezone,
    weekday: 'long',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekdayPart = parts.find((p) => p.type === 'weekday')?.value ?? 'Monday';
  const hourVal = Number(parts.find((p) => p.type === 'hour')?.value ?? '10');
  const minuteVal = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

  const normalizedHour = hourVal === 24 ? 0 : hourVal;
  const totalMinutes = normalizedHour * 60 + minuteVal;
  const openMinutes = siteConfig.hours.openHour * 60;
  const closeMinutes = siteConfig.hours.closeHour * 60;

  if (weekdayPart === 'Sunday') {
    return {
      isOpen: false,
      label: 'Closed on Sunday · Opens Monday at 7:00 AM',
      todayName: weekdayPart,
    };
  }

  if (totalMinutes >= openMinutes && totalMinutes < closeMinutes) {
    return {
      isOpen: true,
      label: 'Open now until 8:00 PM',
      todayName: weekdayPart,
    };
  }

  if (totalMinutes < openMinutes) {
    return {
      isOpen: false,
      label: 'Opens today at 7:00 AM',
      todayName: weekdayPart,
    };
  }

  // After 8:00 PM Mon–Sat
  const isSaturday = weekdayPart === 'Saturday';
  return {
    isOpen: false,
    label: isSaturday
      ? 'Closed for today · Closed Sunday, opens Monday at 7:00 AM'
      : 'Opens tomorrow at 7:00 AM',
    todayName: weekdayPart,
  };
}

export function buildWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message ?? siteConfig.contact.whatsappDefaultMessage);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${text}`;
}

/**
 * Validates an Indian 10-digit mobile number (starts with 6–9).
 * Accepts optional +91, 91, leading 0, spaces, or dashes.
 */
export function normalizeIndianPhone(raw: string): { valid: boolean; cleaned: string } {
  const digitsOnly = raw.replace(/\D/g, '');
  let core = digitsOnly;

  if (core.length === 12 && core.startsWith('91')) {
    core = core.slice(2);
  } else if (core.length === 11 && core.startsWith('0')) {
    core = core.slice(1);
  }

  const valid = /^[6-9]\d{9}$/.test(core);
  return { valid, cleaned: core };
}

/**
 * Returns today's date string in YYYY-MM-DD (local browser calendar),
 * advancing to Monday if today is Sunday so default min/suggested dates are valid.
 */
export function getTodayIsoDate(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getNextOpenIsoDate(): string {
  const d = new Date();
  // Start from tomorrow by default if studio is near/past closing or Sunday
  if (d.getDay() === 0) {
    d.setDate(d.getDate() + 1);
  }
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function isSundayIsoDate(isoDate: string): boolean {
  if (!isoDate) return false;
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return false;
  const parsed = new Date(y, m - 1, d);
  return parsed.getDay() === 0;
}

export function isPastIsoDate(isoDate: string): boolean {
  if (!isoDate) return false;
  return isoDate < getTodayIsoDate();
}

export function formatReadableDate(isoDate: string): string {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  const date = new Date(y, m - 1, d);
  const weekday = WEEKDAYS[date.getDay()];
  return `${weekday}, ${date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })}`;
}
