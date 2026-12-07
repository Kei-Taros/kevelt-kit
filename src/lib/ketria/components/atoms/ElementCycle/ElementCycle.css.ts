import { style } from '@vanilla-extract/css';
import { pcsBattleLayout } from '$lib/ketria/styles/pcsBattleLayout';
import { media } from '$lib/styles/breakpoints';

export const picture = style({
  display: 'block',
  width: '100%',
  boxSizing: 'border-box',
  padding: 'clamp(6px, 1cqw, 14px)',
  background:
    'radial-gradient(ellipse at center, #080d10e6 0%, #080d10b3 40%, #080d1059 60%, transparent 75%)',
  '@media': {
    [media.pcs]: {
      width: pcsBattleLayout.attributeCycle.pictureWidth,
      padding: pcsBattleLayout.attributeCycle.picturePadding
    }
  }
});

export const icon = style({
  display: 'block',
  width: '100%',
  height: 'auto',
  '@media': {
    [media.pcs]: {
      width: pcsBattleLayout.attributeCycle.iconWidth,
      height: pcsBattleLayout.attributeCycle.iconHeight
    }
  }
});
