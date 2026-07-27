import { useId, type ReactNode, type ButtonHTMLAttributes, type AnchorHTMLAttributes } from 'react';

interface BaseProps {
  className?: string;
  children: ReactNode;
}

type LiquidGlassButtonProps = BaseProps &
  (
    | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
    | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>)
  );

/**
 * Monochrome (black & white) liquid-glass button.
 * Uses an SVG displacement filter for the glass-refraction look,
 * with a neutral black/white shadow palette to match the rest of the site.
 */
export default function LiquidGlassButton({ className = '', children, href, ...props }: LiquidGlassButtonProps) {
  const filterId = useId().replace(/:/g, '');

  const sharedClasses = `relative inline-flex items-center justify-center gap-2 cursor-pointer rounded-full px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest text-white transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] ${className}`;

  const glassLayers = (
    <>
      <div
        className="absolute inset-0 -z-10 rounded-full"
        style={{ backdropFilter: `url(#${filterId})`, WebkitBackdropFilter: `url(#${filterId})` }}
      />
      <div
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background: 'rgba(255,255,255,0.06)',
          boxShadow:
            '0 0 8px rgba(255,255,255,0.06), 0 2px 10px rgba(0,0,0,0.35), inset 1px 1px 1px -0.5px rgba(255,255,255,0.5), inset -1px -1px 1px -0.5px rgba(255,255,255,0.35), inset 0 0 8px 6px rgba(255,255,255,0.05), 0 0 0 1.5px rgba(215,226,234,0.7)',
        }}
      />
      <svg className="absolute w-0 h-0">
        <defs>
          <filter id={filterId} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.012 0.045" numOctaves="1" seed="2" result="turbulence" />
            <feGaussianBlur in="turbulence" stdDeviation="2" result="blurredNoise" />
            <feDisplacementMap in="SourceGraphic" in2="blurredNoise" scale="18" xChannelSelector="R" yChannelSelector="B" />
          </filter>
        </defs>
      </svg>
    </>
  );

  const content = (
    <span className="relative z-10 flex items-center gap-2">{children}</span>
  );

  if (href) {
    return (
      <a href={href} className={sharedClasses} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {glassLayers}
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={sharedClasses} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {glassLayers}
      {content}
    </button>
  );
}
