import type { ComponentType } from 'react';
import { rgba } from '../styles/tokens';
import { useEffectiveTheme } from '../stores/themeStore';
import {
  TrendingUpRounded,
  TrendingDownRounded,
} from '@mui/icons-material';
import type { SvgIconProps } from '@mui/material/SvgIcon';

export interface GradientStatCardProps {
  /** Accent base colour (`#RRGGBB`). The tile washes over this at ~26% → 10%. */
  color: string;
  /** Material icon component, chosen by call-site. */
  icon: ComponentType<SvgIconProps>;
  /** Large value text — e.g. "4", "1.5h", "5 Tage". */
  value: string;
  /** Small label below — e.g. "Aufgaben offen". */
  label: string;
  /** Optional trend badge, e.g. "+20%". Pass `trendUp={false}` for a downward icon. */
  trend?: string;
  trendUp?: boolean;
}

/**
 * Port of lib/core/widgets/gradient_stat_card.dart.
 *
 * - 135° diagonal pastel gradient (base@26% → base@10% light, base@32% → base@14% dark)
 * - 28×28 icon badge (top-left), 9px radius, white@60% / white@14% bg
 * - value 23px w600, label 12.5px secondary
 * - optional trend chip in top-right: h 7px, radius 20, white@60% / white@14% bg
 */
export function GradientStatCard({
  color,
  icon: Icon,
  value,
  label,
  trend,
  trendUp = true,
}: GradientStatCardProps) {
  const isDark = useEffectiveTheme() === 'dark';

  const fillA = isDark ? 0.32 : 0.26;
  const fillB = isDark ? 0.14 : 0.1;
  const badgeBg = isDark ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.6)';

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        padding: '18px',
        borderRadius: '24px',
        backgroundImage: `linear-gradient(135deg, ${rgba(
          color,
          fillA,
        )}, ${rgba(color, fillB)})`,
        cursor: 'default',
      }}
    >
      <div className="flex items-start justify-between">
        <div
          className="flex items-center justify-center"
          style={{
            width: 28,
            height: 28,
            borderRadius: 9,
            background: badgeBg,
          }}
        >
          <Icon sx={{ fontSize: 15, color }} />
        </div>
        {trend && (
          <div
            className="inline-flex items-center gap-1 font-semibold"
            style={{
              padding: '2px 7px',
              borderRadius: 20,
              background: badgeBg,
              fontSize: 10,
              color,
            }}
          >
            {trendUp ? (
              <TrendingUpRounded sx={{ fontSize: 11, color }} />
            ) : (
              <TrendingDownRounded sx={{ fontSize: 11, color }} />
            )}
            <span>{trend}</span>
          </div>
        )}
      </div>
      <div style={{ height: 10 }} />
      <div
        style={{
          fontSize: 23,
          fontWeight: 600,
          lineHeight: 1.1,
          color: 'var(--ink-primary)',
          letterSpacing: '-0.5px',
        }}
      >
        {value}
      </div>
      <div style={{ height: 1 }} />
      <div
        className="truncate"
        style={{
          fontSize: 12.5,
          color: 'var(--ink-secondary)',
          fontWeight: 400,
        }}
        title={label}
      >
        {label}
      </div>
    </div>
  );
}
