import React, { useEffect, useState } from 'react';

export type VideoFrameFit = 'adapt' | 'cover' | 'contain';

interface AdaptiveVideoFrameProps {
  videoUrl: string;
  posterUrl?: string;
  frameFit?: VideoFrameFit;
  fixedHeightClass?: string;
  maxAdaptHeightClass?: string;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  controls?: boolean;
  preload?: 'none' | 'metadata' | 'auto';
  className?: string;
  children?: React.ReactNode;
}

export const AdaptiveVideoFrame: React.FC<AdaptiveVideoFrameProps> = ({
  videoUrl,
  posterUrl,
  frameFit = 'adapt',
  fixedHeightClass = 'h-48',
  maxAdaptHeightClass = 'max-h-[340px]',
  autoPlay = false,
  muted = true,
  loop = true,
  controls = false,
  preload = 'metadata',
  className = '',
  children,
}) => {
  const [naturalRatio, setNaturalRatio] = useState<number | null>(null);

  useEffect(() => {
    setNaturalRatio(null);
    if (frameFit !== 'adapt' || !posterUrl) return;
    let active = true;
    const img = new Image();
    img.onload = () => {
      if (active && img.naturalWidth > 0 && img.naturalHeight > 0) {
        const clamped = Math.min(2.4, Math.max(0.45, img.naturalWidth / img.naturalHeight));
        setNaturalRatio((prev) => prev ?? clamped);
      }
    };
    img.src = posterUrl;
    return () => {
      active = false;
    };
  }, [videoUrl, posterUrl, frameFit]);

  const isAdapt = frameFit === 'adapt';
  const objectClass = frameFit === 'cover' ? 'object-cover' : 'object-contain';

  return (
    <div
      className={`relative rounded-xl overflow-hidden bg-[#080D18] flex items-center justify-center ${
        isAdapt ? `w-full min-h-[168px] ${maxAdaptHeightClass}` : fixedHeightClass
      } ${className}`}
      style={
        isAdapt
          ? {
              aspectRatio: naturalRatio ? `${naturalRatio}` : '16 / 10',
            }
          : undefined
      }
    >
      <video
        key={`${videoUrl}-${frameFit}`}
        src={videoUrl}
        poster={posterUrl || undefined}
        autoPlay={autoPlay}
        muted={muted}
        loop={loop}
        controls={controls}
        playsInline
        preload={preload}
        onLoadedMetadata={(e) => {
          const v = e.currentTarget;
          if (v.videoWidth > 0 && v.videoHeight > 0) {
            const clamped = Math.min(2.4, Math.max(0.45, v.videoWidth / v.videoHeight));
            setNaturalRatio(clamped);
          }
        }}
        className={`w-full h-full ${objectClass}`}
      />
      {children}
    </div>
  );
};
