import { useState } from 'react';

interface ClinicImageProps {
  src: string;
  alt: string;
  fallbackIcon?: string;
  className?: string;
}

export function ClinicImage({
  src,
  alt,
  fallbackIcon = 'medical_services',
  className = 'w-full h-full object-cover',
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-soft-mint via-surface-container to-background flex flex-col items-center justify-center gap-sm p-lg text-center"
      >
        <div className="w-12 h-12 rounded-full bg-surface border border-outline-variant text-primary flex items-center justify-center shadow-sm">
          <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
            {fallbackIcon}
          </span>
        </div>
        <span className="font-label text-label-sm text-on-surface-variant max-w-xs text-balance">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
