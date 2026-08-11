import { type ReactNode } from 'react';
import { Logo } from './Logo';
import { useEffectiveTheme } from '../stores/themeStore';

export interface AppBackgroundProps {
  children?: ReactNode;
}

/**
 * Full-screen backdrop for the main app — port of
 * lib/core/widgets/app_background.dart.
 *
 * Three layers (back-to-front):
 *   1. 135deg gradient fill (`#F6F4F1 → #EAEBF7` light, `#0A0B10 → #11131C` dark)
 *   2. Watermark logo: 420×420, opacity 0.04 / 0.05, anchored top-right off-screen
 *   3. children
 */
export function AppBackground({ children }: AppBackgroundProps) {
  const isDark = useEffectiveTheme();

  return (
    <div className="relative min-h-dvh w-full overflow-hidden">
      {/* Layer 1 — gradient */}
      <div
        aria-hidden
        className="fixed inset-0 -z-10"
        style={{
          background: `linear-gradient(135deg, ${
            isDark ? '#0A0B10' : '#F6F4F1'
          }, ${isDark ? '#11131C' : '#EAEBF7'})`,
        }}
      />

      {/* Layer 2 — watermark logo — renders above the gradient (lower negative = closer to viewer). */}
      <div
        aria-hidden
        className="pointer-events-none fixed -top-[60px] -right-[80px] -z-[5]"
        style={{ opacity: isDark ? 0.05 : 0.04 }}
      >
        <Logo size={420} />
      </div>

      {/* Layer 3 — content (z auto) */}
      {children}
    </div>
  );
}
