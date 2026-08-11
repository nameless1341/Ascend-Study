import { forwardRef, type CSSProperties, type ReactNode } from 'react';
import { cn } from '../lib/cn';
import { type GlassElevation, accentGlow } from '../styles/tokens';
import { useEffectiveTheme } from '../stores/themeStore';

export interface GlassCardProps {
  children?: ReactNode;
  /** Elevation tier — mirrors Flutter `GlassElevation` enum. */
  elevation?: GlassElevation;
  /** Hex colour used for the outer glow on the primary tier. */
  accentColor?: string;
  /** Custom radius (px). Defaults to 28 (matches Flutter default). */
  radius?: number;
  /** Custom padding (px). Single value applies both axes. */
  padding?: number | [number, number];
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
}

/**
 * The Vision-Glass card primitive — port of lib/core/widgets/glass_card.dart.
 *
 * Three tiers (`primary` | `secondary` | `subtle`) each define a blur sigma,
 * white-alpha fill/border, and shadow recipe. The accent colour is only used
 * to tint the primary-tier outer glow shadow.
 */
export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  function GlassCard(
    {
      children,
      elevation = 'secondary',
      accentColor,
      radius = 28,
      padding = 20,
      className,
      style,
      onClick,
    },
    ref,
  ) {
    const isDark = useEffectiveTheme() === 'dark';
    const pad =
      typeof padding === 'number'
        ? `${padding}px`
        : `${padding[1]}px ${padding[0]}px`;
    const glow =
      elevation === 'primary'
        ? accentGlow(accentColor ?? '#8AB4FF', isDark)
        : undefined;

    const wrapperStyle: CSSProperties = {
      borderRadius: `${radius}px`,
      padding: pad,
      ...(glow ? ({ ['--accent-glow']: glow } as CSSProperties) : {}),
      ...style,
    };

    const classes = cn(`glass-${elevation}`, className);

    if (onClick) {
      return (
        <button
          type="button"
          onClick={onClick}
          className={cn(
            'block w-full text-left',
            'transition-transform duration-150 active:scale-[0.985] cursor-pointer',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue/40',
            classes,
          )}
          style={wrapperStyle}
        >
          <span ref={ref} className="block h-full">
            {children}
          </span>
        </button>
      );
    }

    return (
      <div ref={ref} className={classes} style={wrapperStyle}>
        {children}
      </div>
    );
  },
);
