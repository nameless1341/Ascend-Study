import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Logo } from '../../components/Logo';

/**
 * First-launch splash — port of lib/features/splash/splash_screen.dart.
 *
 * Black full-screen, centered logo (120×120) with three chained
 * flutter_animate animations (translated to framer-motion variants):
 *   1. fadeIn        (900ms, easeOut)
 *   2. scale 0.85 → 1 (900ms, easeOutCubic)
 *   3. shimmer sweep (900ms, infinite, white@24%)
 *
 * "ASCEND STUDY" wordmark fades in 500ms later over 700ms.
 *
 * After 2200ms the screen auto-advances to `/greeting` with a 500ms fade.
 */
export function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => navigate('/greeting'), 2200);
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black">
      <div className="flex flex-col items-center gap-[26px]">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.33, 1, 0.68, 1] }}
          className="relative"
          style={{ width: 120, height: 120 }}
        >
          <Logo size={120} />
          {/* Shimmer sweep overlay — white@24% lateral gradient, infinite */}
          <div
            aria-hidden
            className="absolute inset-0 shimmer-overlay"
            style={{
              maskImage:
                'linear-gradient(110deg, transparent 30%, black 50%, transparent 70%)',
              WebkitMaskImage:
                'linear-gradient(110deg, transparent 30%, black 50%, transparent 70%)',
              mixBlendMode: 'screen',
            }}
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5, ease: 'easeOut' }}
          style={{
            color: '#FFFFFF',
            fontSize: 26,
            fontWeight: 600,
            letterSpacing: 4,
          }}
        >
          ASCEND STUDY
        </motion.div>
      </div>
    </div>
  );
}
