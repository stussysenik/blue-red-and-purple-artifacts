<script lang="ts">
  import { visit, links } from '../content'
  import Picture from './Picture.svelte'
</script>

<section class="visit">
  <Picture pic={visit.image} alt={visit.alt} sizes="100vw" />
  <div class="visit-card">
    <h2 data-reveal>{visit.heading}</h2>
    <p class="hours" data-reveal>{visit.subway}</p>
    <address data-reveal>
      <a href={links.maps}>{visit.address}</a><br />
      <a href={links.tel}>{visit.phoneDisplay}</a>
    </address>
    <a class="btn" href={links.order} data-reveal>{visit.cta}</a>
  </div>
</section>
