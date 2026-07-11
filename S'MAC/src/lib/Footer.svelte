<script lang="ts">
  import { links, footerCredit, studio } from '../content'
</script>

<footer class="footer">
  <div class="footer-social">
    <a href={links.instagram}>Instagram</a>
    <a href={links.facebook}>Facebook</a>
    <a href={links.catering}>Catering</a>
    <a href={links.giftcards}>Gift Cards</a>
  </div>
  <p class="credit">
    <span>{footerCredit.before}<b>{studio}</b></span>
    <span class="sep" aria-hidden="true">·</span>
    <span>{footerCredit.after}</span>
  </p>
</footer>
