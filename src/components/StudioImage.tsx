import { useState } from 'react';
import { LotusDoodle } from './BotanicalAccents';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

/**
 * Resilient editorial image component with lazy loading and a serene botanical
 * fallback surface if an asset ever fails to load.
 */
export function StudioImage({
  src,
  alt,
  className = '',
  priority = false,
  fallbackTitle,
}: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E8DFCF] via-[#F7F3EC] to-[#A3B18A]/30 text-[#3A5A40] p-6 text-center ${className}`}
      >
        <LotusDoodle className="w-11 h-11 text-[#3A5A40]/70 mb-2" />
        <span className="font-display text-sm text-[#1E2A22]/80">
          {fallbackTitle ?? 'Sweat and Shine Fitness Studio'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
