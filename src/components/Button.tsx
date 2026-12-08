import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'black';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  ...rest
}) => {
  const variants = {
    primary:
      'bg-[#086CE8] text-white hover:bg-[#0B8FF3] shadow-[0_8px_24px_rgba(8,108,232,0.28)] hover:shadow-[0_12px_28px_rgba(8,108,232,0.38)]',
    secondary:
      'bg-[#F8FAFC] text-[#0F172A] hover:bg-[#F0F6FF] hover:text-[#086CE8] shadow-xs',
    outline:
      'bg-[#F0F6FF] text-[#086CE8] hover:bg-[#086CE8] hover:text-white shadow-xs',
    black:
      'bg-[#0F172A] text-white hover:bg-[#086CE8] shadow-[0_10px_24px_rgba(15,23,42,0.18)] hover:shadow-[0_12px_28px_rgba(8,108,232,0.28)]',
  };

  const sizes = {
    sm: 'px-5 py-2.5 text-xs sm:text-sm',
    md: 'px-7 py-3 text-sm sm:text-base',
    lg: 'px-9 py-4 text-base sm:text-lg',
  };

  return (
    <button
      className={`inline-flex items-center justify-center rounded-xl font-display font-bold whitespace-nowrap transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#086CE8] focus:ring-offset-2 focus:ring-offset-white disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] tracking-wide cursor-pointer ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};
