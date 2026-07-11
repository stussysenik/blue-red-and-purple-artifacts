<script lang="ts">
  import { menu, macs } from '../content'
</script>

<section class="menu" id="menu">
  <div class="menu-head">
    <h2>{menu.heading}</h2>
    <span class="label">{menu.label}</span>
  </div>
  <div class="menu-grid">
    {#each macs as mac (mac.name)}
      <div class="menu-item" data-reveal>
        <b>{mac.name}{#if mac.star}*{/if}<i>{mac.ingredients}</i></b>
        <span class="price">{mac.price}</span>
      </div>
    {/each}
  </div>
  <p class="menu-note label">{menu.note}</p>
</section>
