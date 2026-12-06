import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { BookingForm } from './BookingForm';
import { useFocusTrap } from '../hooks/useFocusTrap';
import type { BookingPrefill } from '../types/site';

interface BookingModalProps {
  isOpen: boolean;
  prefill?: BookingPrefill;
  onClose: () => void;
}

export function BookingModal({ isOpen, prefill, onClose }: BookingModalProps) {
  const modalRef = useFocusTrap(isOpen, onClose);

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
            aria-labelledby="booking-modal-title"
            tabIndex={-1}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-h-[94dvh] sm:max-w-2xl bg-[#FBF9F5] text-[#1E2A22] rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="px-6 sm:px-8 py-5 border-b border-[#1E2A22]/10 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] text-[#3A5A40]">
                  Sweat and Shine Fitness Studio
                </p>
                <h2
                  id="booking-modal-title"
                  className="font-display text-2xl sm:text-3xl font-normal text-[#1E2A22] mt-1"
                >
                  Book Your Free Trial Class
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking form"
                className="w-11 h-11 rounded-full flex items-center justify-center text-[#1E2A22] hover:bg-[#E8DFCF] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto">
              <BookingForm prefill={prefill} source="modal" onSuccessDone={onClose} />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
