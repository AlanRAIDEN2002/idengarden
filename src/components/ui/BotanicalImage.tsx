import { useEffect, useState } from 'react';
import { Leaf } from 'lucide-react';
import { isMediaRef, resolveMediaAsset } from '../../services/firestoreRepository';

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
  const [resolvedSrc, setResolvedSrc] = useState<string>(() => (isMediaRef(src) ? '' : src));
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
    if (!src) {
      setResolvedSrc('');
      return;
    }
    if (!isMediaRef(src)) {
      setResolvedSrc(src);
      return;
    }
    let active = true;
    resolveMediaAsset(src)
      .then((dataUrl) => {
        if (!active) return;
        if (!dataUrl) {
          setFailed(true);
        } else {
          setResolvedSrc(dataUrl);
        }
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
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

  if (!resolvedSrc) {
    return (
      <div
        className="w-full h-full bg-warm-beige/30 animate-pulse"
        role="img"
        aria-label={alt}
      />
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      style={{ objectPosition }}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
