<script lang="ts">
  import { onMount } from 'svelte'
  import Ribbon from './lib/Ribbon.svelte'
  import Nav from './lib/Nav.svelte'
  import Hero from './lib/Hero.svelte'
  import Mosaic from './lib/Mosaic.svelte'
  import Statement from './lib/Statement.svelte'
  import Menu from './lib/Menu.svelte'
  import Visit from './lib/Visit.svelte'
  import Footer from './lib/Footer.svelte'
  import { initMotion } from './motion'

  onMount(() => initMotion())
</script>

<div class="smac">
  <Ribbon />
  <Nav />
  <main>
    <Hero />
    <Mosaic />
    <Statement />
    <Menu />
    <Visit />
  </main>
  <Footer />
</div>
