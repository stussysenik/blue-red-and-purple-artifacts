<script lang="ts">
  import { mosaic } from '../content'
  import Picture from './Picture.svelte'
  import Lightbox from './Lightbox.svelte'

  // -1 closed; any index opens the lightbox at that tile.
  let openIndex = $state(-1)

  const tileSizes = (span?: 'tall' | 'wide'): string =>
    span === 'wide' ? '(min-width: 768px) 50vw, 50vw' : '(min-width: 768px) 25vw, 50vw'
</script>

<section class="mosaic" aria-label="Gallery — tap a photo to view it larger">
  {#each mosaic as tile, i (tile.caption)}
    <button
      type="button"
      class="tile"
      class:m-tall={tile.span === 'tall'}
      class:m-wide={tile.span === 'wide'}
      data-reveal
      onclick={() => (openIndex = i)}
      aria-label="View {tile.caption} larger"
    >
      <Picture pic={tile.image} alt={tile.alt} sizes={tileSizes(tile.span)} />
      <span class="tile-cap">{tile.caption}</span>
      <span class="tile-zoom" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square">
          <path d="M4 9V4h5M20 15v5h-5M15 4h5v5M9 20H4v-5" />
        </svg>
      </span>
    </button>
  {/each}
</section>

<Lightbox items={mosaic} bind:index={openIndex} />
