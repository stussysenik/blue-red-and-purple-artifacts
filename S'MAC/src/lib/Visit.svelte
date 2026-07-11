<script lang="ts">
  import { visit, links } from '../content'
  import Picture from './Picture.svelte'
  import SubwayBullet from './SubwayBullet.svelte'
</script>

<section class="visit">
  <Picture pic={visit.image} alt={visit.alt} sizes="100vw" />
  <div class="visit-card">
    <h2 data-reveal>{visit.heading}</h2>
    <p class="subway" data-reveal aria-label={visit.subway}>
      {#each visit.subwayLines as ln (ln.line)}
        <span class="subway-line">
          <SubwayBullet line={ln.line} color={ln.color} />
          <span class="subway-stop">{ln.stop}</span>
        </span>
      {/each}
    </p>
    <address data-reveal>
      <a href={links.maps}>{visit.address}</a><br />
      <a href={links.tel}>{visit.phoneDisplay}</a>
    </address>
    <a class="btn" href={links.order} data-reveal>{visit.cta}</a>
  </div>
</section>
