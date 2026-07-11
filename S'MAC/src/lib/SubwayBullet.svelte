<script lang="ts">
  // A single MTA route bullet — the colored disc + white Helvetica glyph that
  // every New Yorker reads without thinking. Purely decorative here (the stop
  // name beside it carries the meaning), so the disc is aria-hidden.
  let { line, color }: { line: string; color: string } = $props()
</script>

<span class="bullet" style:background={color} aria-hidden="true">{line}</span>
