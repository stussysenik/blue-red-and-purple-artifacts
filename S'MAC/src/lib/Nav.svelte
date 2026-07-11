<script lang="ts">
  import { links, logo } from '../content'
  import Picture from './Picture.svelte'
</script>

<nav class="nav" aria-label="Main">
  <a class="wordmark" href="#top" aria-label="S'MAC — home">
    <span class="wordmark-pan">
      <Picture pic={logo} alt="" sizes="140px" eager />
    </span>
  </a>
  <a class="nav-cta" href={links.order}>Order Pickup &amp; Delivery</a>
</nav>
