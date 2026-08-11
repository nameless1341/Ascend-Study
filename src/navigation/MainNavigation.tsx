import { useEffect, useRef, useState } from 'react';
import type { ComponentType } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  GridViewRounded,
  CalendarMonthRounded,
  AutoAwesomeRounded,
  MenuBookRounded,
  ChecklistRounded,
  StyleRounded,
  InsightsRounded,
  SettingsRounded,
  ChevronLeftRounded,
  ChevronRightRounded,
  MoreHorizRounded,
} from '@mui/icons-material';
import type { SvgIconProps } from '@mui/material/SvgIcon';
import { useNavStore, type NavIndex } from '../stores/navStore';
import { useEffectiveTheme } from '../stores/themeStore';
import { Logo } from '../components/Logo';
import { cn } from '../lib/cn';
import { useMinWidth } from '../lib/hooks';

interface NavItem {
  icon: ComponentType<SvgIconProps>;
  label: string;
  /** Route fragment under `/app/`. Empty string = index route. */
  path: string;
}

const PRIMARY_ITEMS: NavItem[] = [
  { icon: GridViewRounded, label: 'Dashboard', path: '' },
  { icon: CalendarMonthRounded, label: 'Stundenplan', path: 'timetable' },
  { icon: AutoAwesomeRounded, label: 'KI', path: 'ai' },
  { icon: MenuBookRounded, label: 'Lernen', path: 'learning' },
];

const MORE_ITEMS: NavItem[] = [
  { icon: ChecklistRounded, label: 'Aufgaben', path: 'tasks' },
  { icon: StyleRounded, label: 'Karteikarten', path: 'flashcards' },
  { icon: InsightsRounded, label: 'Stunden-Analyse', path: 'analytics' },
  { icon: SettingsRounded, label: 'Einstellungen', path: 'settings' },
];

const ALL_ITEMS = [...PRIMARY_ITEMS, ...MORE_ITEMS];

/** Sidebar ↔ URL sync: a single source of truth in the nav store. */
function useSyncNavToUrl() {
  const index = useNavStore((s) => s.index);
  const navigate = useNavigate();
  useEffect(() => {
    const item = ALL_ITEMS[index];
    const url = item.path === '' ? '/app' : `/app/${item.path}`;
    navigate(url, { replace: true });
  }, [index, navigate]);
}

export function MainNavigation() {
  const isWide = useMinWidth(900);
  useSyncNavToUrl();

  return isWide ? <WideShell /> : <NarrowShell />;
}

/* ----------------------------- Wide (sidebar) ----------------------------- */

function WideShell() {
  return (
    <div className="flex h-dvh w-full">
      <Sidebar />
      <main className="relative flex-1 min-w-0 overflow-hidden">
        <AnimatedOutlet />
      </main>
    </div>
  );
}

/** Path → tab index, so the switch slides in the direction of travel. */
const TAB_INDEX_BY_PATH: Record<string, number> = Object.fromEntries(
  ALL_ITEMS.map((item, i) => [
    item.path === '' ? '/app' : `/app/${item.path}`,
    i,
  ]),
);

/**
 * Destination switch — a directional push that follows the tab order:
 * moving to a later tab slides the new screen in from the right (old one
 * out to the left), moving back does the reverse. `popLayout` keeps the
 * outgoing child absolutely positioned so both overlap cleanly.
 */
function AnimatedOutlet() {
  const location = useLocation();
  const prevPath = useRef(location.pathname);
  const idx = TAB_INDEX_BY_PATH[location.pathname] ?? 0;
  const prevIdx = TAB_INDEX_BY_PATH[prevPath.current] ?? 0;
  const dir = idx === prevIdx ? 0 : idx > prevIdx ? 1 : -1;
  useEffect(() => {
    prevPath.current = location.pathname;
  }, [location.pathname]);

  return (
    <AnimatePresence mode="popLayout" custom={dir} initial={false}>
      <motion.div
        key={location.pathname}
        custom={dir}
        variants={{
          enter: (d: number) => ({ opacity: 0, x: 28 * d }),
          center: { opacity: 1, x: 0 },
          exit: (d: number) => ({ opacity: 0, x: -28 * d }),
        }}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
        className="h-full w-full"
      >
        <Outlet />
      </motion.div>
    </AnimatePresence>
  );
}

function Sidebar() {
  const [expanded, setExpanded] = useState(false);
  const index = useNavStore((s) => s.index);
  const goTo = useNavStore((s) => s.goTo);
  const isDark = useEffectiveTheme() === 'dark';
  const surface = isDark ? '#14151C' : '#FFFFFF';
  const activeColor = isDark ? '#2A2C38' : '#16171D';
  const inactiveIcon = isDark ? '#6C6E7C' : '#9A9AA2';
  const inactiveLabel = isDark ? '#9297AA' : '#6E6E73';

  return (
    <aside
      className={cn('shrink-0 flex flex-col items-center')}
      style={{
        width: expanded ? 216 : 88,
        margin: '20px 0 20px 20px',
        padding: '24px 14px',
        backgroundColor: surface,
        borderRadius: 32,
        // black@6% (light) / 30% (dark), blur 30, offset (0,10)
        boxShadow: isDark
          ? '0 10px 30px rgba(0,0,0,0.30)'
          : '0 10px 30px rgba(0,0,0,0.06)',
        // CSS transition = Flutter AnimatedContainer 220ms easeOutCubic
        transition:
          'width 220ms cubic-bezier(0.33, 1, 0.68, 1), padding 220ms cubic-bezier(0.33, 1, 0.68, 1)',
      }}
    >
      {/* Logo badge — 44×44, radius 14, bg #16171D / #2A2C38, padding 10, white-tinted logo */}
      <div
        className="flex items-center justify-center"
        style={{
          width: 44,
          height: 44,
          backgroundColor: activeColor,
          borderRadius: 14,
          padding: 10,
        }}
      >
        <Logo size={24} tintWhite />
      </div>
      <div style={{ height: 28 }} />
      {/* Buttons fill remaining space */}
      <nav className="flex flex-col gap-2 flex-1 w-full">
        {ALL_ITEMS.map((item, i) => (
          <SidebarButton
            key={item.label}
            icon={item.icon}
            label={item.label}
            expanded={expanded}
            selected={i === index}
            activeColor={activeColor}
            inactiveIconColor={inactiveIcon}
            inactiveLabelColor={inactiveLabel}
            onClick={() => goTo(i as NavIndex)}
          />
        ))}
      </nav>
      <div style={{ height: 8 }} />
      <button
        type="button"
        onClick={() => setExpanded((e) => !e)}
        aria-label={expanded ? 'Seitenleiste einklappen' : 'Seitenleiste ausklappen'}
        className="flex items-center justify-center rounded-md transition-colors hover:bg-black/5 dark:hover:bg-white/5"
        style={{ height: 40, color: inactiveIcon, alignSelf: 'flex-start', marginLeft: 14 }}
      >
        {expanded ? (
          <ChevronLeftRounded sx={{ fontSize: 22 }} />
        ) : (
          <ChevronRightRounded sx={{ fontSize: 22 }} />
        )}
      </button>
    </aside>
  );
}

interface SidebarButtonProps {
  icon: ComponentType<SvgIconProps>;
  label: string;
  expanded: boolean;
  selected: boolean;
  activeColor: string;
  inactiveIconColor: string;
  inactiveLabelColor: string;
  onClick: () => void;
}

function SidebarButton({
  icon: Icon,
  label,
  expanded,
  selected,
  activeColor,
  inactiveIconColor,
  inactiveLabelColor,
  onClick,
}: SidebarButtonProps) {
  const iconColor = selected ? '#FFFFFF' : inactiveIconColor;
  return (
    <button
      type="button"
      onClick={onClick}
      title={expanded ? undefined : label}
      aria-label={label}
      aria-pressed={selected}
      className="flex items-center cursor-pointer text-left"
      style={{
        height: 48,
        width: '100%',
        padding: expanded ? '0 14px' : 0,
        justifyContent: expanded ? 'flex-start' : 'center',
        borderRadius: 16,
        backgroundColor: selected ? activeColor : 'transparent',
        transition:
          'background-color 180ms cubic-bezier(0.33, 1, 0.68, 1), padding 180ms cubic-bezier(0.33, 1, 0.68, 1)',
        border: 'none',
        color: iconColor,
      }}
    >
      <Icon sx={{ fontSize: 20 }} />
      {expanded && (
        <>
          <span style={{ width: 12 }} />
          <span
            className="truncate"
            style={{
              fontSize: 13.5,
              fontWeight: 500,
              color: selected ? '#FFFFFF' : inactiveLabelColor,
            }}
          >
            {label}
          </span>
        </>
      )}
    </button>
  );
}

/* ----------------------------- Narrow (bottom nav) ----------------------------- */

function NarrowShell() {
  return (
    <div className="flex flex-col h-dvh w-full">
      <main className="relative flex-1 min-h-0 overflow-hidden">
        <AnimatedOutlet />
      </main>
      <BottomBar />
    </div>
  );
}

function BottomBar() {
  const index = useNavStore((s) => s.index);
  const goTo = useNavStore((s) => s.goTo);
  const [sheetOpen, setSheetOpen] = useState(false);
  const isDark = useEffectiveTheme() === 'dark';
  // NavigationBar in Flutter: backgroundColor = surfaceGlass{Light,Dark}
  // (i.e. white@65% / navy 18,1A,22 @65% — surface-glass tokens.)
  const barBg = isDark ? 'rgba(24,26,34,0.65)' : 'rgba(255,255,255,0.65)';
  // M3 indicator pill (elevated container): black@30% light / white@20% dark, blur 26.
  const pillBg = isDark ? 'rgba(255,255,255,0.20)' : 'rgba(8,9,12,0.30)';
  // Active icon: #5B8DEF (light) / #A8C7FA (dark).
  const activeColor = isDark ? '#A8C7FA' : '#5B8DEF';
  const currentIsMore = index >= PRIMARY_ITEMS.length;
  const bottomSelectedIndex = currentIsMore ? PRIMARY_ITEMS.length : index;

  const renderItem = (item: NavItem, i: number) => {
    const Icon = item.icon;
    const selected = bottomSelectedIndex === i;
    return (
      <button
        key={item.label}
        type="button"
        onClick={() => goTo(i as NavIndex)}
        aria-current={selected ? 'page' : undefined}
        className="relative flex-1 flex flex-col items-center justify-center gap-1 cursor-pointer"
        style={{ color: selected ? activeColor : 'var(--ink-secondary)' }}
      >
        {selected && (
          <motion.div
            layoutId="bottom-nav-pill"
            className="absolute rounded-2xl"
            style={{
              top: 8,
              bottom: 12,
              left: 8,
              right: 8,
              backgroundColor: pillBg,
              backdropFilter: 'blur(26px)',
              WebkitBackdropFilter: 'blur(26px)',
            }}
            transition={{ type: 'spring', stiffness: 500, damping: 38, mass: 1 }}
          />
        )}
        <motion.span
          className="relative z-10"
          whileTap={{ scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 500, damping: 38 }}
        >
          <Icon sx={{ fontSize: 24 }} />
        </motion.span>
        <span
          className="relative z-10"
          style={{
            fontSize: 11,
            fontWeight: 500,
            color: selected ? activeColor : 'var(--ink-secondary)',
          }}
        >
          {item.label}
        </span>
      </button>
    );
  };

  return (
    <>
      <nav
        className="flex items-stretch px-2"
        style={{
          height: 72,
          paddingBottom: 8,
          paddingTop: 8,
          backgroundColor: barBg,
          backdropFilter: 'blur(22px)',
          WebkitBackdropFilter: 'blur(22px)',
          borderTop: '1px solid rgba(255,255,255,0.12)',
        }}
      >
        {PRIMARY_ITEMS.map(renderItem)}
        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          aria-current={bottomSelectedIndex === PRIMARY_ITEMS.length ? 'page' : undefined}
          className="relative flex-1 flex flex-col items-center justify-center gap-1 cursor-pointer"
          style={{
            color:
              bottomSelectedIndex === PRIMARY_ITEMS.length
                ? activeColor
                : 'var(--ink-secondary)',
          }}
        >
          {bottomSelectedIndex === PRIMARY_ITEMS.length && (
            <motion.div
              layoutId="bottom-nav-pill"
              className="absolute rounded-2xl"
              style={{
                top: 8,
                bottom: 12,
                left: 8,
                right: 8,
                backgroundColor: pillBg,
                backdropFilter: 'blur(26px)',
                WebkitBackdropFilter: 'blur(26px)',
              }}
              transition={{ type: 'spring', stiffness: 500, damping: 38, mass: 1 }}
            />
          )}
          <span className="relative z-10">
            <MoreHorizRounded sx={{ fontSize: 24 }} />
          </span>
          <span
            className="relative z-10"
            style={{
              fontSize: 11,
              fontWeight: 500,
              color:
                bottomSelectedIndex === PRIMARY_ITEMS.length
                  ? activeColor
                  : 'var(--ink-secondary)',
            }}
          >
            Mehr
          </span>
        </button>
      </nav>
      <AnimatePresence>
        {sheetOpen && <MoreSheet onClose={() => setSheetOpen(false)} />}
      </AnimatePresence>
    </>
  );
}

function MoreSheet({ onClose }: { onClose: () => void }) {
  const goTo = useNavStore((s) => s.goTo);
  const isDark = useEffectiveTheme() === 'dark';
  // Backdrop fades 200ms; sheet slides up 300ms easeOutCubic (Flutter showModalBottomSheet).
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      onClick={onClose}
    >
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.4)' }} />
      <motion.div
        className="relative w-full max-w-md"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ duration: 0.3, ease: [0.33, 1, 0.68, 1] }}
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: isDark ? 'rgba(24,26,34,0.85)' : 'rgba(255,255,255,0.85)',
          backdropFilter: 'blur(30px)',
          WebkitBackdropFilter: 'blur(30px)',
          borderRadius: 28,
          padding: 16,
          margin: 16,
          boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
        }}
      >
        {MORE_ITEMS.map((item, i) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                onClose();
                goTo((PRIMARY_ITEMS.length + i) as NavIndex);
              }}
              className="w-full flex items-center gap-4 py-3 cursor-pointer text-left rounded-2xl hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              style={{ color: 'var(--ink-primary)', paddingInline: 12 }}
            >
              <Icon sx={{ fontSize: 24 }} />
              <span style={{ fontSize: 15, fontWeight: 500 }}>{item.label}</span>
            </button>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
