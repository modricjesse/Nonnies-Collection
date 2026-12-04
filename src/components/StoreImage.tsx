import { useState } from 'react';
import { ShoppingBag } from 'lucide-react';

interface StoreImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function StoreImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Nonnies Collection',
}: StoreImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FCE7F0] via-[#FDF3F6] to-[#FBEAD8] text-[#4A153B] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ShoppingBag className="w-7 h-7 mb-2 text-[#C81E68]" aria-hidden="true" />
        <span className="font-display text-sm font-semibold">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
}
