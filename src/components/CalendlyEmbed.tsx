import React, { useEffect, useRef } from 'react';

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (opts: { url: string; parentElement: HTMLElement }) => void;
    };
  }
}

export const CalendlyEmbed: React.FC<{ url: string }> = ({ url }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const init = () => {
      if (window.Calendly && containerRef.current) {
        containerRef.current.innerHTML = '';
        window.Calendly.initInlineWidget({
          url: `${url}?hide_landing_page_details=1&hide_gdpr_banner=1`,
          parentElement: containerRef.current,
        });
      }
    };

    const existing = document.querySelector(
      'script[src="https://assets.calendly.com/assets/external/widget.js"]'
    );
    if (existing) {
      if (window.Calendly) {
        init();
      } else {
        existing.addEventListener('load', init);
      }
    } else {
      const script = document.createElement('script');
      script.src = 'https://assets.calendly.com/assets/external/widget.js';
      script.async = true;
      script.onload = init;
      document.body.appendChild(script);
    }

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [url]);

  return <div ref={containerRef} className="w-full min-w-0 h-[560px] sm:h-[640px] lg:h-[680px]" />;
};
