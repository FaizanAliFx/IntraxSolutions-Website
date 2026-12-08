import React, { useEffect, useRef, useState } from 'react';
import { Check, Monitor, Moon, Paintbrush, Sun, X } from 'lucide-react';
import { useTheme, type ThemeMode } from '../context/ThemeContext';

const OPTIONS: Array<{ value: ThemeMode; label: string; icon: React.ComponentType<{ size?: number; className?: string }> }> = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'device', label: 'Device', icon: Monitor },
];

export const ThemeAppearanceSegmented: React.FC<{
  compact?: boolean;
  darkSurface?: boolean;
}> = ({ compact = false, darkSurface }) => {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const isDark = darkSurface ?? resolvedTheme === 'dark';

  return (
    <div
      role="radiogroup"
      aria-label="Theme appearance"
      className={`grid grid-cols-3 rounded-full p-1 border transition-colors ${
        isDark
          ? 'bg-[#121622] border-[#384056]'
          : 'bg-[#F1F5F9] border-slate-300/80'
      }`}
    >
      {OPTIONS.map((opt) => {
        const isSelected = theme === opt.value;
        const Icon = opt.icon;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => setTheme(opt.value)}
            className={`flex items-center justify-center gap-1.5 rounded-full font-semibold transition-all cursor-pointer ${
              compact ? 'py-1.5 px-2 text-xs' : 'py-2 px-3 text-xs sm:text-sm'
            } ${
              isSelected
                ? 'bg-[#C9D6FF] text-[#0F172A] shadow-xs'
                : isDark
                  ? 'text-slate-200 hover:text-white hover:bg-white/5'
                  : 'text-slate-700 hover:text-[#0F172A] hover:bg-white/60'
            }`}
          >
            {isSelected ? (
              <Check size={compact ? 13 : 15} className="shrink-0" strokeWidth={2.4} />
            ) : (
              <Icon size={compact ? 13 : 15} className="shrink-0" />
            )}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export const ThemeAppearancePopover: React.FC = () => {
  const { theme, resolvedTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDark = resolvedTheme === 'dark';

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const TriggerIcon = theme === 'light' ? Sun : theme === 'dark' ? Moon : Monitor;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Theme and colors"
        aria-expanded={open}
        title="Theme & Appearance"
        className={`h-9 px-3 rounded-full inline-flex items-center gap-1.5 text-xs font-bold transition-colors cursor-pointer ${
          isDark
            ? 'bg-[#17243A] text-slate-100 hover:bg-[#086CE8] hover:text-white'
            : 'bg-[#F0F6FF] text-[#0F172A] hover:bg-[#086CE8] hover:text-white'
        }`}
      >
        <TriggerIcon size={15} className={isDark ? 'text-[#0B8FF3]' : 'text-[#086CE8]'} />
        <span className="hidden xl:inline">Appearance</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Theme and colors"
          className={`absolute right-0 top-full mt-3 w-[320px] sm:w-[360px] rounded-2xl p-4 shadow-2xl z-[110] border transition-colors ${
            isDark
              ? 'bg-[#181B24] border-[#31384B] text-white'
              : 'bg-white border-slate-200 text-[#0F172A]'
          }`}
        >
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <Paintbrush size={18} className="text-[#EC4899] shrink-0" />
              <span className="text-sm font-display font-bold">Theme and colors</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close appearance menu"
              className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                isDark
                  ? 'text-slate-400 hover:text-white hover:bg-white/10'
                  : 'text-slate-500 hover:text-[#0F172A] hover:bg-slate-100'
              }`}
            >
              <X size={16} />
            </button>
          </div>

          <ThemeAppearanceSegmented darkSurface={isDark} />
        </div>
      )}
    </div>
  );
};
