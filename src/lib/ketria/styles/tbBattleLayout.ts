const logRowHeight = 'min(32px, calc(11.5dvh - 12px))';
const logRowGap = 6;
const logBorderWidth = 2;
const logPaddingBlock = 4;

export const tbBattleLayout = {
  screenShakeScale: 2.5,
  screenShakeDuration: 1000,
  log: {
    height: `calc(4 * ${logRowHeight} + ${3 * logRowGap + 2 * (logBorderWidth + logPaddingBlock)}px)`,
    rowHeight: logRowHeight,
    rowGap: logRowGap,
    borderWidth: logBorderWidth,
    padding: `${logPaddingBlock}px 6px`,
    listPadding: '0 2px',
    leftInset: '40px',
    rightInset: 'calc(3.5% + 360px)',
    topOffset: 0,
    landscapeHudOffset: 'min(85px, 23dvh)'
  },
  logRow: {
    duelGap: 12,
    turnWidth: 62,
    resultWidth: 55,
    padding: '0 6px',
    turnGap: 4,
    turnFontSize: 17,
    iconSize: 'min(28px, 6.5dvh)',
    damageHeight: 'min(24px, 7dvh)',
    damageFontSize: 11
  },
  hp: {
    width: 'min(54cqw, 320px)',
    landscapeWidth: 'min(33cqw, 320px)',
    barHeight: '8.5px',
    textScale: '1.92',
    enemyOffsetY: -115,
    playerLeft: '35%',
    playerGap: 16,
    enemyLogGap: 8,
    enemyRight: '3.5%',
    enemyRightOffset: 0
  },
  buttons: {
    width: 'min(22cqw, 16.5dvh, 200px)',
    landscapeWidth: 'min(13cqw, 19dvh, 124px)',
    landscapeLeft: '75%',
    gap: 'clamp(12px, 5cqw, 24px)',
    bottom: 30,
    left: '49%'
  },
  playerLevel: {
    width: '52px',
    fontSize: '16px',
    landscapeWidth: '36px',
    landscapeFontSize: 'clamp(10px, 3cqw, 13px)',
    borderWidth: 1,
    textOffset: 1,
    rightOffset: -16,
    bottomOffset: -5,
    previewOffsetX: -5,
    previewOffsetY: -5
  },
  enemy: {
    width: 'min(79cqw, 62dvh)',
    landscapeWidth: 'min(54cqw, 64dvh)',
    left: '50%',
    landscapeLeft: '34%',
    minTop: '18%',
    logGap: 0,
    landscapeLogGap: -34,
    height: '45%',
    landscapeHeight: '61%'
  },
  arena: {
    sideInset: 12
  },
  enemyLevel: {
    scale: 1.5,
    offsetX: 35,
    rowWidth: '40%',
    gap: 0,
    iconWidth: 'clamp(24px, 8cqw, 36px)',
    mistTop: '85%',
    mistLeft: '50%',
    width: 'min(100%, 36px)',
    badgeOffset: -1,
    padding: '4px 2px',
    fontSize: 10,
    marginTop: 5,
    mistSize: 60
  },
  message: {
    height: 'clamp(60px, 12dvh, 88px)',
    fontSize: 18,
    letterSpacing: '0.06em',
    top: '60%',
    landscapeWidth: 'min(56cqw, 440px)'
  },
  movePreview: {
    left: '50%',
    top: '60%',
    landscapeLeft: '34%',
    landscapeTop: '34%',
    width: 'min(58cqw, 44dvh)',
    buttonWidth: 'min(42cqw, 49dvh)',
    overlap: '44px',
    sparksWidth: 'min(100cqw, 100dvh)'
  },
  battleAction: {
    minWidth: 160,
    height: 35,
    fontSize: 12,
    gap: 10,
    paddingInline: 12
  },
  stoneBadge: {
    playerOffsetX: 15,
    playerOffsetY: -10,
    enemyOffsetX: -7,
    enemyOffsetY: -5,
    scale: 1.45,
    width: 38,
    height: 43,
    padding: 4,
    fontSize: 10,
    iconSize: 30,
    textOffset: -4,
    playerGap: 6,
    enemyGap: 8,
    enemyBottom: 2,
    landscapePlayerGap: 4
  }
} as const;
