import { fireEvent, render, screen, within } from '@testing-library/svelte';
import { describe, expect, test, vi } from 'vitest';
import { media } from '$lib/styles/breakpoints';
import StageResetDialog from './StageResetDialog.svelte';

async function openDialog(onreset: () => void) {
  render(StageResetDialog, { props: { onreset } });
  const dialog = screen.getByRole<HTMLDialogElement>('dialog', { hidden: true });
  // jsdom does not implement the native dialog methods.
  dialog.showModal = () => {
    dialog.open = true;
    within(dialog).getByRole('button', { name: 'CANCEL' }).focus();
  };
  dialog.close = () => (dialog.open = false);
  await fireEvent.click(screen.getByRole('button', { name: 'RESET' }));
  return dialog;
}

describe('StageResetDialog', () => {
  test('RESETで確認を開いた場合、確認文を表示して確定操作を待つ', async () => {
    const onreset = vi.fn();
    const dialog = await openDialog(onreset);

    expect(screen.getByRole('dialog', { name: 'クリア状況をリセットしますか？' })).toBe(dialog);
    expect(dialog).toBeVisible();
    expect(onreset).not.toHaveBeenCalled();
  });

  test('確認画面のRESETを押した場合、リセットを通知して閉じる', async () => {
    const onreset = vi.fn();
    const dialog = await openDialog(onreset);

    await fireEvent.click(within(dialog).getByRole('button', { name: 'RESET' }));

    expect(onreset).toHaveBeenCalledOnce();
    expect(dialog).not.toHaveAttribute('open');
  });

  test('CANCELを押した場合、リセットせずに閉じる', async () => {
    const onreset = vi.fn();
    const dialog = await openDialog(onreset);

    await fireEvent.click(within(dialog).getByRole('button', { name: 'CANCEL' }));

    expect(onreset).not.toHaveBeenCalled();
    expect(dialog).not.toHaveAttribute('open');
  });

  test('モーダルの内側を押した場合は表示を続け、暗幕を押した場合はリセットせずに閉じる', async () => {
    const onreset = vi.fn();
    const dialog = await openDialog(onreset);
    vi.spyOn(dialog, 'getBoundingClientRect').mockReturnValue(new DOMRect(55, 345, 280, 154));

    await fireEvent.click(dialog, { clientX: 60, clientY: 350 });
    expect(dialog).toHaveAttribute('open');

    await fireEvent.click(dialog, { clientX: 20, clientY: 350 });
    expect(dialog).not.toHaveAttribute('open');
    expect(onreset).not.toHaveBeenCalled();
  });

  test('SPで確認を開いた場合、モーダル内のどの要素にも初期フォーカスを当てない', async () => {
    const matchMedia = vi
      .spyOn(window, 'matchMedia')
      .mockReturnValue({ ...window.matchMedia(media.sp), matches: true });

    try {
      const dialog = await openDialog(vi.fn());

      expect(matchMedia).toHaveBeenCalledWith(media.sp);
      expect(dialog.contains(document.activeElement)).toBe(false);
    } finally {
      matchMedia.mockRestore();
    }
  });
});
