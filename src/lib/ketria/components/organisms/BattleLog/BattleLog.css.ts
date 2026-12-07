import { pcsBattleLayout } from '$lib/ketria/styles/pcsBattleLayout';
import { keyframes, style } from '@vanilla-extract/css';
import { spBattleLayout } from '$lib/ketria/styles/spBattleLayout';
import { tbBattleLayout } from '$lib/ketria/styles/tbBattleLayout';
import { media } from '$lib/styles/breakpoints';

export const mobileLogHeight = spBattleLayout.log.height;
export const mobileLogTop = `calc(max(16px, env(safe-area-inset-top)) + ${spBattleLayout.log.topOffset}px)`;
export const tabletLogTop = `calc(max(16px, env(safe-area-inset-top)) + ${tbBattleLayout.log.topOffset}px)`;
const panelRadius = 18;
export const traceClip = style({
  rx: Math.max(0, panelRadius - spBattleLayout.log.borderWidth),
  '@media': { [media.tb]: { rx: Math.max(0, panelRadius - tbBattleLayout.log.borderWidth) } }
});

const orbitBorder = keyframes({
  from: { strokeDashoffset: 'calc(-1 * var(--segment-position))' },
  to: { strokeDashoffset: 'calc(-1 * (var(--log-perimeter) + var(--segment-position)))' }
});

export const panel = style({
  position: 'absolute',
  bottom:
    'max(calc(32% - var(--desktop-button-width, min(15.6cqw, 27dvh))), var(--desktop-controls-bottom, calc(64px + env(safe-area-inset-bottom))))',
  left: 'max(3.5%, env(safe-area-inset-left))',
  zIndex: 2,
  display: 'flex',
  flexDirection: 'column',
  width: 'clamp(180px, 18cqw, 310px)',
  height: '60%',
  boxSizing: 'border-box',
  padding: '22px 10px 22px',
  overflow: 'hidden',
  border: '2px solid #79dfff',
  borderRadius: panelRadius,
  background: 'linear-gradient(180deg, #06141dcc 0%, #02070ccc 100%)',
  boxShadow: '0 0 0 1px #79dfff26 inset, 0 0 12px #35cfff88, 0 0 34px #1ebae94d, 0 12px 36px #000b',
  selectors: {
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: 7,
      border: '1px solid #7bdfff30',
      borderRadius: 11,
      pointerEvents: 'none'
    }
  },
  '@media': {
    [media.sp]: {
      left: `max(${spBattleLayout.log.leftInset}px, env(safe-area-inset-left))`,
      right: `max(${spBattleLayout.log.rightInset}px, env(safe-area-inset-right))`,
      top: mobileLogTop,
      bottom: 'auto',
      width: 'auto',
      height: mobileLogHeight,
      borderWidth: spBattleLayout.log.borderWidth,
      boxShadow: '0 12px 36px #000b',
      padding: spBattleLayout.log.padding,
      selectors: { '&::before': { display: 'none' } }
    },
    [media.tb]: {
      left: `max(${tbBattleLayout.log.leftInset}, env(safe-area-inset-left))`,
      right: `max(${tbBattleLayout.log.rightInset}, env(safe-area-inset-right))`,
      top: tabletLogTop,
      bottom: 'auto',
      width: 'auto',
      height: tbBattleLayout.log.height,
      borderWidth: tbBattleLayout.log.borderWidth,
      boxShadow: '0 12px 36px #000b',
      padding: tbBattleLayout.log.padding,
      selectors: { '&::before': { display: 'none' } }
    },
    [media.pcs]: {
      bottom: pcsBattleLayout.log.bottom,
      left: pcsBattleLayout.log.left,
      width: pcsBattleLayout.log.width,
      height: pcsBattleLayout.log.height,
      padding: pcsBattleLayout.log.padding,
      borderRadius: pcsBattleLayout.log.borderRadius
    }
  }
});

export const borderTrace = style({
  position: 'absolute',
  inset: 0,
  zIndex: 3,
  display: 'block',
  width: '100%',
  height: '100%',
  overflow: 'visible',
  pointerEvents: 'none',
  filter: 'drop-shadow(0 0 4px #aaf5ff) drop-shadow(0 0 2px #63e4ff)',
  '@media': {
    [`${media.sp}, ${media.tb}`]: { filter: 'none' },
    [media.pcs]: {
      inset: pcsBattleLayout.log.traceInset,
      width: pcsBattleLayout.log.traceWidth,
      height: pcsBattleLayout.log.traceHeight
    }
  }
});

export const borderTraceGroup = style({
  '@media': {
    [`${media.sp}, ${media.tb}`]: { clipPath: 'var(--log-trace-clip)' }
  }
});

export const borderTraceLine = style({
  fill: 'none',
  stroke: '#e4fbff',
  strokeWidth: 3,
  strokeLinecap: 'butt',
  animation: `${orbitBorder} 10s linear infinite`,
  '@media': {
    '(prefers-reduced-motion: reduce)': { animation: 'none' }
  }
});

export const list = style({
  display: 'grid',
  gridAutoRows: 'calc((100% - 30px) / 4)',
  alignContent: 'start',
  flex: '1 1 0',
  gap: 10,
  minHeight: 0,
  margin: 0,
  padding: '6px 4px 5px',
  overflowX: 'hidden',
  overflowY: 'auto',
  scrollbarGutter: 'stable',
  listStyle: 'none',
  scrollbarColor: '#65dafa66 transparent',
  scrollbarWidth: 'thin',
  '@media': {
    [media.sp]: {
      gridAutoRows: spBattleLayout.log.rowHeight,
      gap: spBattleLayout.log.rowGap,
      padding: spBattleLayout.log.listPadding,
      scrollbarWidth: 'none',
      overscrollBehaviorY: 'contain'
    },
    [media.tb]: {
      gridAutoRows: tbBattleLayout.log.rowHeight,
      gap: tbBattleLayout.log.rowGap,
      padding: tbBattleLayout.log.listPadding,
      scrollbarWidth: 'none',
      overscrollBehaviorY: 'contain'
    },
    [media.pcs]: {
      gridAutoRows: pcsBattleLayout.log.listGridAutoRows,
      gap: pcsBattleLayout.log.listGap,
      minHeight: pcsBattleLayout.log.listMinHeight,
      margin: pcsBattleLayout.log.listMargin,
      padding: pcsBattleLayout.log.listPadding
    }
  }
});

export const listItem = style({
  minHeight: 0,
  listStyle: 'none'
});
