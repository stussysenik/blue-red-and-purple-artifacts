<script lang="ts">
  import type { MosaicTile } from '../content'
  import Picture from './Picture.svelte'

  // Controlled by the parent via `index`: -1 is closed, otherwise the tile to
  // show. Built on the native <dialog> so the browser gives us the focus trap,
  // Esc-to-close, inert background and top-layer stacking for free (per MDN).
  let { items, index = $bindable(-1) }: { items: MosaicTile[]; index?: number } = $props()

  let dlg = $state<HTMLDialogElement>()
  const current = $derived(index >= 0 ? items[index] : undefined)

  // Open/close follows `index`. Guard on dlg.open so paging (prev/next) doesn't
  // re-invoke showModal on an already-open dialog.
  $effect(() => {
    const el = dlg
    if (!el) return
    if (index >= 0 && !el.open) el.showModal()
    else if (index < 0 && el.open) el.close()
  })

  const close = (): void => {
    index = -1
  }
  const go = (delta: number): void => {
    if (index < 0) return
    index = (index + delta + items.length) % items.length
  }

  const onKeydown = (e: KeyboardEvent): void => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      go(1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      go(-1)
    }
  }

  // Click on the dialog's own box (the backdrop padding around the inner frame)
  // dismisses; clicks on the frame itself do not bubble up to here.
  const onDialogClick = (e: MouseEvent): void => {
    if (e.target === dlg) close()
  }
</script>

<dialog
  bind:this={dlg}
  class="lightbox"
  aria-label="Gallery"
  onclose={close}
  onclick={onDialogClick}
  onkeydown={onKeydown}
>
  {#if current}
    <div class="lb-frame">
      <!-- No explicit autofocus: showModal() focuses the first focusable child,
           which is this close button (first in DOM) — accessible and lint-clean. -->
      <button class="lb-close" type="button" onclick={close} aria-label="Close gallery">
        ✕
      </button>

      <button class="lb-nav lb-prev" type="button" onclick={() => go(-1)} aria-label="Previous photo">
        ‹
      </button>

      <figure class="lb-stage">
        <div class="lb-img">
          <Picture pic={current.image} alt={current.alt} sizes="(min-width: 1120px) 1080px, 92vw" eager />
        </div>
        <figcaption class="lb-cap">
          <span class="lb-title">{current.caption}</span>
          <span class="lb-count" aria-hidden="true">{index + 1} / {items.length}</span>
        </figcaption>
      </figure>

      <button class="lb-nav lb-next" type="button" onclick={() => go(1)} aria-label="Next photo">
        ›
      </button>
    </div>
  {/if}
</dialog>
