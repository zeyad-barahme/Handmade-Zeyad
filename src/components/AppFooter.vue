<script setup>
import logo from '../assets/images/logo.jpg'
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-grid">
      <div class="footer-brand">
        <div class="brand">
          <img :src="logo" alt="Hearthside logo" class="brand-logo" />
          <span class="brand-name">Hearthside</span>
        </div>
        <p>Handmade goods with heart — discover unique pieces from independent makers.</p>
      </div>

      <div class="footer-col">
        <h4>Shop</h4>
        <router-link to="/shop">All Products</router-link>
        <router-link to="/categories">Categories</router-link>
        <router-link to="/search">Search</router-link>
      </div>

      <div class="footer-col">
        <h4>Support</h4>
        <a href="#">Shipping &amp; Returns</a>
        <a href="#">Contact Us</a>
        <a href="#">FAQ</a>
      </div>

      <div class="footer-col">
        <h4>About</h4>
        <a href="#">Our Story</a>
        <a href="#">Meet the Artisans</a>
        <a href="#">Sell on Hearthside</a>
      </div>
    </div>
    <div class="container footer-bottom">
      <span>© {{ year }} Hearthside. All rights reserved.</span>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background: var(--color-surface-soft);
  border-top: 1px solid var(--color-border);
  margin-top: 40px;
}
.footer-grid {
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr 1fr;
  gap: 32px;
  padding: 48px 24px 32px;
}
.brand { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
.brand-logo { width: 32px; height: 32px; border-radius: 9px; object-fit: cover; }
.brand-name { font-family: var(--font-display); font-weight: 700; font-size: 1.15rem; }
.footer-brand p { color: var(--color-text-muted); font-size: 0.88rem; max-width: 320px; }

.footer-col { display: flex; flex-direction: column; gap: 10px; }
.footer-col h4 { font-family: var(--font-body); font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.06em; color: var(--color-text); margin-bottom: 4px; }
.footer-col a { color: var(--color-text-muted); font-size: 0.9rem; }
.footer-col a:hover { color: var(--color-primary); }

.footer-bottom {
  border-top: 1px solid var(--color-border);
  padding: 18px 24px;
  font-size: 0.8rem;
  color: var(--color-text-muted);
}

@media (max-width: 780px) {
  .footer-grid { grid-template-columns: 1fr 1fr; }
}
</style>
