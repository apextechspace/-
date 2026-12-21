import { useId, useState } from 'react';
import { BookOpen } from 'lucide-react';

interface GeometricCoverProps {
  variant: 'star' | 'arch' | 'lattice';
  arabicTitle: string;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
}

export function GeometricCover({
  variant,
  arabicTitle,
  imageSrc,
  imageAlt,
  className = '',
}: GeometricCoverProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const patternId = useId();

  if (imageSrc && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#14533C]/5 dark:bg-[#1A2621] ${className}`}>
        <img
          src={imageSrc}
          alt={imageAlt || arabicTitle}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute right-5 bottom-4 left-5 text-right">
          <p className="font-arabic text-2xl font-bold text-white drop-shadow-sm" dir="rtl">
            {arabicTitle}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-[#123D2D] text-[#F3EFE4] ${className}`}
    >
      {/* Authentic 8-point geometric Islamic lattice pattern */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={patternId}
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            {variant === 'arch' ? (
              <g fill="none" stroke="#D8B979" strokeWidth="1.2">
                <path d="M0 80 L0 36 Q40 -4 80 36 L80 80" />
                <path d="M16 80 L16 42 Q40 16 64 42 L64 80" opacity="0.6" />
                <circle cx="40" cy="48" r="6" opacity="0.7" />
              </g>
            ) : variant === 'star' ? (
              <g fill="none" stroke="#D8B979" strokeWidth="1.1">
                <rect x="20" y="20" width="40" height="40" />
                <rect x="20" y="20" width="40" height="40" transform="rotate(45 40 40)" />
                <circle cx="40" cy="40" r="8" opacity="0.7" />
              </g>
            ) : (
              <g fill="none" stroke="#D8B979" strokeWidth="1.1">
                <polygon points="40,8 52,28 72,40 52,52 40,72 28,52 8,40 28,28" />
                <circle cx="40" cy="40" r="10" opacity="0.65" />
              </g>
            )}
          </pattern>
        </defs>
        <rect width="400" height="300" fill={`url(#${patternId})`} />
      </svg>

      <div className="relative z-10 flex flex-col items-center gap-2 px-6 text-center">
        <BookOpen className="h-5 w-5 text-[#D8B979]" strokeWidth={1.5} aria-hidden="true" />
        <p className="font-arabic text-3xl font-bold tracking-normal text-[#F7F4EC]" dir="rtl">
          {arabicTitle}
        </p>
      </div>
    </div>
  );
}
