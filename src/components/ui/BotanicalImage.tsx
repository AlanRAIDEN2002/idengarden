import { useEffect, useState } from 'react';
import { Leaf } from 'lucide-react';

interface BotanicalImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
}

export function BotanicalImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  objectPosition = 'center center',
  loading = 'lazy',
}: BotanicalImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center bg-warm-beige/45 text-forest/70 p-6 text-center"
        role="img"
        aria-label={alt}
      >
        <Leaf className="w-7 h-7 mb-2 opacity-60" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide text-charcoal/70 line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      style={{ objectPosition }}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
