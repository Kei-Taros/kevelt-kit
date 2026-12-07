import { pcsBattleLayout } from '$lib/ketria/styles/pcsBattleLayout';
import { globalStyle, keyframes, style } from '@vanilla-extract/css';
import { spBattleLayout } from '$lib/ketria/styles/spBattleLayout';
import { tbBattleLayout } from '$lib/ketria/styles/tbBattleLayout';
import { media } from '$lib/styles/breakpoints';

const mistEffectAppear = keyframes({
  from: { opacity: 0, filter: 'blur(8px)' },
  to: { opacity: 1, filter: 'blur(0)' }
});

const mistEffectBreathe = keyframes({
  from: { opacity: 0.9 },
  '50%': { opacity: 0.6 },
  to: { opacity: 0.9 }
});

export const levels = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: 'clamp(2px, 0.4cqw, 6px)',
  width: '60%',
  marginTop: 'clamp(12px, 1.4cqw, 22px)',
  marginRight: 0,
  marginLeft: 'auto',
  paddingInline: 4,
  color: '#f5f5f2',
  fontSize: 'clamp(10px, 0.85cqw, 14px)',
  letterSpacing: '0.03em',
  whiteSpace: 'nowrap',
  '@media': {
    [media.sp]: {
      width: spBattleLayout.enemyLevel.rowWidth,
      gap: spBattleLayout.enemyLevel.gap,
      marginTop: spBattleLayout.enemyLevel.marginTop,
      // 右端の列の中心を保つため、幅の差の半列分を右に空ける。
      marginRight: `calc((100% - ${spBattleLayout.enemyLevel.rowWidth}) / 6)`,
      transform: `translateX(${spBattleLayout.enemyLevel.offsetX}px) scale(${spBattleLayout.enemyLevel.scale})`,
      transformOrigin: 'right top',
      paddingInline: 0
    },
    [media.tb]: {
      width: tbBattleLayout.enemyLevel.rowWidth,
      gap: tbBattleLayout.enemyLevel.gap,
      marginTop: tbBattleLayout.enemyLevel.marginTop,
      // 右端の列の中心を保つため、幅の差の半列分を右に空ける。
      marginRight: `calc((100% - ${tbBattleLayout.enemyLevel.rowWidth}) / 6)`,
      transform: `translateX(${tbBattleLayout.enemyLevel.offsetX}px) scale(${tbBattleLayout.enemyLevel.scale})`,
      transformOrigin: 'right top',
      paddingInline: 0
    },
    [media.pcs]: {
      gridTemplateColumns: pcsBattleLayout.enemyLevel.rowGridTemplateColumns,
      gap: pcsBattleLayout.enemyLevel.rowGap,
      width: pcsBattleLayout.enemyLevel.rowWidth,
      marginTop: pcsBattleLayout.enemyLevel.rowMarginTop,
      marginRight: pcsBattleLayout.enemyLevel.rowMarginRight,
      marginLeft: pcsBattleLayout.enemyLevel.rowMarginLeft,
      paddingInline: pcsBattleLayout.enemyLevel.rowPaddingInline,
      fontSize: pcsBattleLayout.enemyLevel.rowFontSize,
      letterSpacing: pcsBattleLayout.enemyLevel.rowLetterSpacing
    }
  }
});

export const level = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  minWidth: 0,
  '@media': {
    [`${media.sp}, ${media.tb}`]: { position: 'relative' },
    [media.pcs]: { minWidth: pcsBattleLayout.enemyLevel.columnMinWidth }
  }
});

export const icon = style({
  position: 'relative',
  zIndex: 2,
  display: 'block',
  width: 'clamp(44px, 4.84cqw, 72.6px)',
  maxWidth: '100%',
  aspectRatio: '1',
  transform: 'translateY(-3px)',
  filter: 'drop-shadow(0 1px 5px #000)',
  '@media': {
    [media.sp]: {
      width: spBattleLayout.enemyLevel.iconWidth,
      transform: 'none'
    },
    [media.tb]: {
      width: tbBattleLayout.enemyLevel.iconWidth,
      transform: 'none'
    },
    [media.pcs]: {
      width: pcsBattleLayout.enemyLevel.iconWidth,
      maxWidth: pcsBattleLayout.enemyLevel.iconMaxWidth,
      aspectRatio: pcsBattleLayout.enemyLevel.iconAspectRatio
    }
  }
});

export const mistEffect = style({
  position: 'absolute',
  top: 'calc(50% + 16px)',
  left: '50%',
  width: 130,
  height: 130,
  transform: 'translate(-50%, -50%)',
  animation: `${mistEffectAppear} 800ms ease-out backwards`,
  '@media': {
    [media.sp]: {
      top: spBattleLayout.enemyLevel.mistTop,
      left: spBattleLayout.enemyLevel.mistLeft,
      width: spBattleLayout.enemyLevel.mistSize,
      height: spBattleLayout.enemyLevel.mistSize
    },
    [media.tb]: {
      top: tbBattleLayout.enemyLevel.mistTop,
      left: tbBattleLayout.enemyLevel.mistLeft,
      width: tbBattleLayout.enemyLevel.mistSize,
      height: tbBattleLayout.enemyLevel.mistSize
    },
    '(prefers-reduced-motion: reduce)': { animation: 'none', opacity: 1 },
    [media.pcs]: {
      top: pcsBattleLayout.enemyLevel.mistTop,
      left: pcsBattleLayout.enemyLevel.mistLeft,
      width: pcsBattleLayout.enemyLevel.mistWidth,
      height: pcsBattleLayout.enemyLevel.mistHeight
    }
  }
});

globalStyle(`${mistEffect} img`, {
  animation: `${mistEffectBreathe} 2s ease-in-out infinite`,
  '@media': {
    '(prefers-reduced-motion: reduce)': { animation: 'none', opacity: 0.85 }
  }
});

export const iconUnavailable = style({
  opacity: 0.55,
  filter: 'grayscale(1) drop-shadow(0 1px 5px #000)'
});
