import { useState } from 'react';
import { Flower2 } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  title?: string;
}

export function ImageWithFallback({ src, alt, className = '', title }: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center p-6 text-center select-none ${className}`}
        style={{
          background: 'linear-gradient(135deg, var(--dg-surface) 0%, var(--dg-accent-soft) 100%)',
          color: 'var(--dg-muted)',
        }}
        role="img"
        aria-label={alt}
      >
        <Flower2 className="w-8 h-8 mb-2 opacity-60" style={{ color: 'var(--dg-accent)' }} />
        <p className="text-xs font-medium max-w-[200px] truncate">{title || alt || '파티룸 데일리가든'}</p>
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
