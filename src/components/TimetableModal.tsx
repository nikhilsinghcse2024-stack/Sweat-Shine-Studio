import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Clock, Calendar, ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/site';
import { Button } from './Button';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { trackEvent } from '../lib/analytics';
import type { BookingPrefill, ClassCategory, DayOfWeek, TimetableSlot } from '../types/site';

interface TimetableModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReserveSlot: (prefill: BookingPrefill) => void;
}

const TYPE_FILTERS: Array<'All' | ClassCategory> = [
  'All',
  'Yoga',
  'Aerobics',
  'Foundations',
  'Flow',
];

export function TimetableModal({
  isOpen,
  onClose,
  onReserveSlot,
}: TimetableModalProps) {
  const [selectedDay, setSelectedDay] = useState<'All' | DayOfWeek>('All');
  const [selectedType, setSelectedType] = useState<'All' | ClassCategory>('All');
  const modalRef = useFocusTrap(isOpen, onClose);

  const filteredSlots = useMemo(() => {
    return siteConfig.timetable.slots.filter((slot) => {
      const matchesDay = selectedDay === 'All' || slot.day === selectedDay;
      const matchesType = selectedType === 'All' || slot.category === selectedType;
      return matchesDay && matchesType;
    });
  }, [selectedDay, selectedType]);

  const handleReserve = (slot: TimetableSlot) => {
    trackEvent('timetable_reserve_click', {
      slotId: slot.id,
      day: slot.day,
      className: slot.className,
    });
    onClose();
    onReserveSlot({
      interest: slot.bookingInterest,
      preferredBatch: slot.period,
      contextLabel: `${slot.className} · ${slot.day}`,
      message: `Preferred slot from timetable: ${slot.className} on ${slot.day} (${slot.time}). Please confirm exact batch timing.`,
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1E2A22]/55 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="timetable-modal-title"
            tabIndex={-1}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full h-[100dvh] sm:h-auto sm:max-h-[88vh] sm:max-w-4xl bg-[#F7F3EC] text-[#1E2A22] sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 sm:px-8 py-5 border-b border-[#1E2A22]/10 flex items-start justify-between gap-4 bg-[#F7F3EC]">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] text-[#3A5A40]">
                  Studio Schedule
                </p>
                <h2
                  id="timetable-modal-title"
                  className="font-display text-2xl sm:text-3xl font-normal text-[#1E2A22] mt-1"
                >
                  Weekly Class Timetable
                </h2>
                <p className="mt-1.5 text-xs sm:text-[13px] text-[#576057] max-w-2xl">
                  {siteConfig.timetable.placeholderDisclaimer}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close class schedule"
                className="w-11 h-11 rounded-full flex items-center justify-center text-[#1E2A22] hover:bg-[#E8DFCF] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Filters */}
            <div className="px-5 sm:px-8 py-4 bg-[#E8DFCF]/45 border-b border-[#1E2A22]/8 space-y-3">
              {/* Day filter */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                <span className="text-xs font-medium text-[#576057] mr-1 shrink-0">
                  Day:
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedDay('All')}
                  className={`px-3.5 py-2 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    selectedDay === 'All'
                      ? 'bg-[#3A5A40] text-[#F7F3EC]'
                      : 'bg-[#F7F3EC] text-[#1E2A22]/80 hover:bg-[#F7F3EC]/90 border border-[#1E2A22]/10'
                  }`}
                >
                  All Days
                </button>
                {siteConfig.timetable.days.map((day) => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setSelectedDay(day)}
                    className={`px-3.5 py-2 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      selectedDay === day
                        ? 'bg-[#3A5A40] text-[#F7F3EC]'
                        : 'bg-[#F7F3EC] text-[#1E2A22]/80 hover:bg-[#F7F3EC]/90 border border-[#1E2A22]/10'
                    }`}
                  >
                    {day.slice(0, 3)}
                  </button>
                ))}
                <span className="text-xs text-[#6B726B] whitespace-nowrap shrink-0 pl-2">
                  Sunday · Closed
                </span>
              </div>

              {/* Class type filter */}
              <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
                <span className="text-xs font-medium text-[#576057] mr-1 shrink-0">
                  Type:
                </span>
                {TYPE_FILTERS.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      selectedType === type
                        ? 'bg-[#1E2A22] text-[#F7F3EC]'
                        : 'bg-transparent text-[#576057] hover:bg-[#F7F3EC]/80 border border-[#1E2A22]/10'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Schedule list */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-5">
              {filteredSlots.length === 0 ? (
                <div className="py-12 text-center">
                  <Calendar className="w-8 h-8 text-[#A3B18A] mx-auto mb-3" aria-hidden="true" />
                  <p className="font-display text-lg text-[#1E2A22]">
                    No sample slots match this filter
                  </p>
                  <p className="text-sm text-[#576057] mt-1">
                    Try choosing another day or view all class types.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-4"
                    onClick={() => {
                      setSelectedDay('All');
                      setSelectedType('All');
                    }}
                  >
                    Reset filters
                  </Button>
                </div>
              ) : (
                <ul className="divide-y divide-[#1E2A22]/10">
                  {filteredSlots.map((slot) => (
                    <li
                      key={slot.id}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#576057] tabular-nums">
                          <span className="font-semibold text-[#1E2A22]">{slot.day}</span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-[#3A5A40] font-medium">
                            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                            {slot.time}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{slot.category}</span>
                        </div>

                        <h3 className="font-display text-lg sm:text-xl text-[#1E2A22] mt-1">
                          {slot.className}
                        </h3>

                        <p className="text-xs text-[#576057] mt-0.5">
                          {slot.level} · {slot.duration} · Led by {slot.instructor}
                        </p>
                      </div>

                      <div className="shrink-0">
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => handleReserve(slot)}
                        >
                          Reserve spot
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            <div className="px-5 sm:px-8 py-4 bg-[#E8DFCF]/40 border-t border-[#1E2A22]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#576057]">
              <span>
                Need a different time between 7:00 AM and 8:00 PM? Tell us in your booking request.
              </span>
              <span className="font-medium text-[#1E2A22] whitespace-nowrap">
                Press Esc to close
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
