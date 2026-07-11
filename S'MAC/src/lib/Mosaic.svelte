<script lang="ts">
  import { mosaic } from '../content'
  import Picture from './Picture.svelte'

  const tileSizes = (span?: 'tall' | 'wide'): string =>
    span === 'wide' ? '(min-width: 768px) 50vw, 50vw' : '(min-width: 768px) 25vw, 50vw'
</script>

<section class="mosaic" aria-label="Gallery">
  {#each mosaic as tile (tile.caption)}
    <figure
      class="tile"
      class:m-tall={tile.span === 'tall'}
      class:m-wide={tile.span === 'wide'}
      data-reveal
    >
      <Picture pic={tile.image} alt={tile.alt} sizes={tileSizes(tile.span)} />
      <figcaption>{tile.caption}</figcaption>
    </figure>
  {/each}
</section>
