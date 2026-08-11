import { type CSSProperties } from 'react';

export interface LogoProps {
  /** Render size (px) — square aspect. */
  size?: number;
  /** When true, recolour every pixel to white (Flutter `ColorFilter.srcIn`). */
  tintWhite?: boolean;
  className?: string;
  style?: CSSProperties;
  alt?: string;
}

/**
 * Splash / sidebar / watermark logo — port of `assets/images/logo.svg` usage.
 *
 * The source SVG embeds a base64 PNG; the Flutter app recolours it white via
 * `ColorFilter.mode(Colors.white, BlendMode.srcIn)` which replaces every
 * pixel's colour. In CSS we achieve the same by stacking two layers: the
 * original image, plus a `brightness(0) invert(1)` filter that turns every
 * non-transparent pixel pure white (the SVG's alpha channel is preserved).
 */
export function Logo({
  size = 120,
  tintWhite = false,
  className,
  style,
  alt = 'Ascend Study',
}: LogoProps) {
  return (
    <img
      src="/logo.svg"
      alt={alt}
      width={size}
      height={size}
      draggable={false}
      className={className}
      style={{
        width: size,
        height: size,
        display: 'block',
        objectFit: 'contain',
        userSelect: 'none',
        ...(tintWhite ? { filter: 'brightness(0) invert(1)' } : {}),
        ...style,
      }}
    />
  );
}
