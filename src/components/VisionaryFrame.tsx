import React from 'react';
import { Award } from 'lucide-react';
import { ProtectedMedia } from './ProtectedMedia';

interface VisionaryFrameProps {
  src: string;
  alt: string;
  name: string;
  role: string;
  priority?: boolean;
}

export const VisionaryFrame: React.FC<VisionaryFrameProps> = ({
  src,
  alt,
  name,
  role,
  priority = false,
}) => (
  <div className="relative w-full max-w-md mx-auto aspect-[3/4] group">
    <div className="relative w-full h-full rounded-3xl p-2 bg-white shadow-[0_18px_48px_rgba(15,23,42,0.08)]">
      <div
        className="absolute inset-2 rounded-[1.35rem] overflow-hidden"
        style={{
          background:
            'linear-gradient(to right, rgba(8, 108, 232, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(8, 108, 232, 0.08) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          backgroundColor: '#F0F6FF',
        }}
      />
      <div className="relative h-full w-full flex items-end justify-center overflow-hidden rounded-[1.35rem]">
        <ProtectedMedia
          src={src}
          alt={alt}
          className="relative z-10 w-full h-full"
          imgClassName="w-full h-full object-cover object-top"
          logoSize="md"
          priority={priority}
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0F172A]/75 via-[#0F172A]/15 to-transparent z-20 pointer-events-none" />
      </div>
    </div>
    <div className="absolute bottom-4 right-2 sm:bottom-5 sm:-right-6 z-30 glass-surface px-4 sm:px-5 py-3 sm:py-3.5 rounded-2xl shadow-[0_14px_34px_rgba(15,23,42,0.12)] max-w-[90%] sm:min-w-[235px]">
      <div className="flex items-center gap-3.5">
        <div className="w-11 h-11 bg-gradient-to-br from-[#102B58] to-[#086CE8] rounded-xl flex items-center justify-center shrink-0 shadow-md">
          <Award size={21} className="text-white" />
        </div>
        <div className="text-left">
          <p className="font-display font-bold text-[#0F172A] text-sm leading-tight">{name}</p>
          <p className="text-[11px] text-[#086CE8] font-bold uppercase tracking-wider mt-0.5">
            {role} · Intrax Solutions
          </p>
        </div>
      </div>
    </div>
  </div>
);
