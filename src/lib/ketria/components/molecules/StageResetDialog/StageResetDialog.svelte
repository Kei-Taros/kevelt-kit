<script lang="ts">
  import { option } from '$lib/ketria/components/molecules/GameMenu/GameMenu.css';
  import { media } from '$lib/styles/breakpoints';
  import * as styles from './StageResetDialog.css';

  let { onreset }: { onreset?: () => void } = $props();
  let resetDialog: HTMLDialogElement;
  const resetHeadingId = $props.id();

  const openResetDialog = (): void => {
    resetDialog.showModal();
    const focusedElement = document.activeElement;
    if (
      window.matchMedia(media.sp).matches &&
      focusedElement instanceof HTMLElement &&
      resetDialog.contains(focusedElement)
    ) {
      focusedElement.blur();
    }
  };

  const closeOnBackdropClick = (event: MouseEvent): void => {
    if (event.target !== resetDialog) return;
    const { left, right, top, bottom } = resetDialog.getBoundingClientRect();
    if (
      event.clientX < left ||
      event.clientX >= right ||
      event.clientY < top ||
      event.clientY >= bottom
    ) {
      resetDialog.close();
    }
  };
</script>

<button type="button" class={styles.stageReset} onclick={openResetDialog}>RESET</button>
<dialog
  bind:this={resetDialog}
  class={styles.resetDialog}
  aria-labelledby={resetHeadingId}
  onclick={closeOnBackdropClick}
>
  <h2 id={resetHeadingId} class={styles.resetHeading}>クリア状況をリセットしますか？</h2>
  <button type="button" class={option} onclick={() => resetDialog.close()}>CANCEL</button>
  <button
    type="button"
    class={option}
    disabled={!onreset}
    onclick={() => {
      onreset?.();
      resetDialog.close();
    }}
  >
    RESET
  </button>
</dialog>

<style>
  @media (prefers-reduced-motion: no-preference) {
    dialog,
    dialog::backdrop {
      opacity: 0;
      transition:
        opacity 200ms ease,
        display 200ms allow-discrete,
        overlay 200ms allow-discrete;
    }

    dialog[open],
    dialog[open]::backdrop {
      opacity: 1;
    }

    @starting-style {
      dialog[open],
      dialog[open]::backdrop {
        opacity: 0;
      }
    }
  }
</style>
