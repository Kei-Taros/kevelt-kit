import { pcsBattleLayout } from '$lib/ketria/styles/pcsBattleLayout';
import { style } from '@vanilla-extract/css';
import { spBattleLayout } from '$lib/ketria/styles/spBattleLayout';
import { tbBattleLayout } from '$lib/ketria/styles/tbBattleLayout';
import { media } from '$lib/styles/breakpoints';

export const selector = style({
  display: 'flex',
  gap: '3.6cqw',
  '@media': {
    [media.sp]: { gap: spBattleLayout.buttons.gap },
    [media.tb]: { gap: tbBattleLayout.buttons.gap },
    [media.pcs]: { gap: pcsBattleLayout.buttons.selectorGap }
  }
});
