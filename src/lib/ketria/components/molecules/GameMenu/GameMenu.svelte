<script lang="ts">
  import { resolve } from '$app/paths';
  import { MenuButton } from '$lib/ketria/components/atoms';
  import * as styles from './GameMenu.css';

  interface Props {
    ontitle?: () => void;
    onstageselect?: () => void;
  }

  let { ontitle, onstageselect }: Props = $props();
  let open = $state(false);
  let menuRoot: HTMLDivElement;

  const closeMenu = (): void => {
    open = false;
    menuRoot?.querySelector('button')?.focus();
  };
</script>

<svelte:window
  onkeydown={(event) => {
    if (event.key === 'Escape' && open) closeMenu();
  }}
/>

<button
  class={styles.backdrop}
  data-open={open ? '' : undefined}
  aria-hidden={!open}
  type="button"
  aria-label="Close menu"
  tabindex="-1"
  onclick={closeMenu}
></button>
<div class={styles.root} bind:this={menuRoot}>
  <MenuButton
    {open}
    onclick={() => {
      if (open) closeMenu();
      else open = true;
    }}
  />
  <nav
    id="game-navigation"
    class={styles.panel}
    aria-label="ゲームメニュー"
    data-open={open ? '' : undefined}
    aria-hidden={!open}
    inert={!open}
  >
    {#if ontitle}
      <button
        type="button"
        class={styles.option}
        onclick={() => {
          closeMenu();
          ontitle?.();
        }}
      >
        TITLE
      </button>
    {/if}
    {#if onstageselect}
      <button
        type="button"
        class={styles.option}
        onclick={() => {
          closeMenu();
          onstageselect?.();
        }}
      >
        STAGES
      </button>
    {/if}
    <a class={styles.option} href={resolve('/(home)')}>HOME</a>
  </nav>
</div>
