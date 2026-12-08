import React, { useEffect, useRef, useState } from 'react';
import { Logo } from './Logo';

export const BrandMediaFallback: React.FC<{
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}> = ({ size = 'md', showWordmark = true, className = '' }) => (
  <div
    className={`relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-[#080D18] select-none ${className}`}
    onContextMenu={(e) => e.preventDefault()}
    onDragStart={(e) => e.preventDefault()}
  >
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background: 'radial-gradient(circle at 50% 50%, rgba(8,108,232,0.22) 0%, transparent 100%)',
      }}
      aria-hidden="true"
    />
    <div className="relative z-10 flex flex-col items-center justify-center">
      <div className="relative flex items-center justify-center">
        <span
          className="animate-logo-ripple absolute w-24 h-24 rounded-full border border-[#0B8FF3]/45 pointer-events-none"
          aria-hidden="true"
        />
        <span
          className="animate-logo-ripple absolute w-16 h-16 rounded-full bg-[#086CE8]/15 pointer-events-none"
          style={{ animationDelay: '0.35s' }}
          aria-hidden="true"
        />
        <div className="animate-logo-boom relative z-10 px-4 py-2">
          <Logo variant="dark" size={size} showWordmark={showWordmark} />
        </div>
      </div>
    </div>
  </div>
);

interface ProtectedMediaProps {
  src?: string | null;
  alt: string;
  className?: string;
  imgClassName?: string;
  logoSize?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  priority?: boolean;
}

export const ProtectedMedia: React.FC<ProtectedMediaProps> = ({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  logoSize = 'md',
  showWordmark = true,
  priority = false,
}) => {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setErrored(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  const showImg = Boolean(src) && loaded && !errored;

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none protected-media ${className}`}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
    >
      {!showImg && (
        <div className="absolute inset-0 z-0">
          <BrandMediaFallback size={logoSize} showWordmark={showWordmark} />
        </div>
      )}
      {src && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          referrerPolicy="no-referrer"
          onLoad={() => {
            setErrored(false);
            setLoaded(true);
          }}
          onError={() => {
            setErrored(true);
            setLoaded(false);
          }}
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
          className={`${imgClassName} pointer-events-none select-none transition-opacity duration-500 ${
            showImg ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 select-none"
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
      />
    </div>
  );
};
