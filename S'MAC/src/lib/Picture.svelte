<script lang="ts">
  import type { Picture } from '../content'

  let {
    pic,
    alt,
    sizes = '100vw',
    eager = false,
  }: { pic: Picture; alt: string; sizes?: string; eager?: boolean } = $props()

  const rank = (format: string): number => (format === 'avif' ? 0 : format === 'webp' ? 1 : 2)
  const mime = (format: string): string =>
    format === 'jpg' || format === 'jpeg' ? 'image/jpeg' : `image/${format}`

  const sources = $derived(Object.entries(pic.sources).toSorted(([a], [b]) => rank(a) - rank(b)))
</script>

<picture>
  {#each sources as [format, srcset] (format)}
    <source type={mime(format)} {srcset} {sizes} />
  {/each}
  <img
    src={pic.img.src}
    width={pic.img.w}
    height={pic.img.h}
    {alt}
    loading={eager ? 'eager' : 'lazy'}
    fetchpriority={eager ? 'high' : 'auto'}
    decoding="async"
  />
</picture>
