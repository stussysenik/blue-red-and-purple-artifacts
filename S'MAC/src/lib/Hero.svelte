<script lang="ts">
  import { hero, links } from '../content'
  import Picture from './Picture.svelte'
</script>

<header class="hero">
  <Picture pic={hero.image} alt={hero.alt} sizes="100vw" eager />
  <div class="hero-inner">
    <span class="label" data-reveal>{hero.label}</span>
    <h1 data-reveal>{hero.headline}</h1>
    <a class="btn" href={links.order} data-reveal>{hero.cta}</a>
  </div>
</header>
