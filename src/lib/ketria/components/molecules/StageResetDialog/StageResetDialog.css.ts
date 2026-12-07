import {
  backdropColor,
  panelSurface
} from '$lib/ketria/components/molecules/GameMenu/GameMenu.css';
import { menuBack, menuBackTouchFeedback } from '$lib/ketria/styles/menuBack.css';
import { media } from '$lib/styles/breakpoints';
import { style } from '@vanilla-extract/css';

export const stageReset = style([
  menuBack,
  menuBackTouchFeedback,
  {
    marginTop: '4dvh',
    '@media': { [media.sp]: { marginTop: '8dvh' } }
  }
]);

export const resetDialog = style([
  panelSurface,
  {
    position: 'fixed',
    inset: 0,
    margin: 'auto',
    width: 'min(280px, calc(100% - 32px))',
    height: 'fit-content',
    boxSizing: 'border-box',
    color: '#f5f5f2',
    textAlign: 'center',
    selectors: { '&::backdrop': { background: backdropColor } }
  }
]);

export const resetHeading = style({ margin: '14px 8px', fontSize: 16, fontWeight: 500 });
