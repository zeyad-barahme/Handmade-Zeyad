<script setup>
import { computed } from 'vue'
import ProductCard from '../components/ProductCard.vue'
import heroImage from '../assets/images/hero_handmade_ceramics.png'
import artisanSketch from '../assets/images/artisan_sketch_workspace.png'
import artisanMacrame from '../assets/images/artisan_macrame_workspace.png'
import { categories, products } from '../data/products'

const featured = computed(() => products.slice(0, 8))

const artisans = [
  { name: 'Sofia Bennett', craft: 'Ceramics & Pottery', image: artisanSketch },
  { name: 'Maya Lopez', craft: 'Macrame & Weaving', image: artisanMacrame },
]
</script>

<template>
  <div class="home">
    <!-- Hero -->
    <section class="hero">
      <div class="container hero-inner">
        <div class="hero-copy">
          <p class="eyebrow">Discover &amp; shop</p>
          <h1>Handmade with<br />love, made for you</h1>
          <p class="hero-sub">
            Discover unique handmade crafts from talented creators — pottery, jewelry,
            woodwork and more, each piece made by hand.
          </p>
          <div class="hero-actions">
            <router-link to="/shop" class="btn btn-primary">Shop Now</router-link>
            <router-link to="/categories" class="btn btn-outline">Explore Categories</router-link>
          </div>
        </div>
        <div class="hero-art">
          <img :src="heroImage" alt="Handmade ceramic vases and bowls arranged on a wooden tray" />
        </div>
      </div>
    </section>

    <!-- Shop by category -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <h2>Shop by Category</h2>
          <router-link to="/categories" class="link-more">View all →</router-link>
        </div>
        <div class="category-strip">
          <router-link
            v-for="cat in categories"
            :key="cat.id"
            :to="{ name: 'shop', query: { category: cat.id } }"
            class="category-pill"
          >
            <span class="cat-img"><img :src="cat.image" :alt="cat.name" /></span>
            <span class="cat-name">{{ cat.name }}</span>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Featured picks -->
    <section class="section alt">
      <div class="container">
        <div class="section-head">
          <h2>Featured Picks</h2>
          <router-link to="/shop" class="link-more">Shop all →</router-link>
        </div>
        <div class="product-grid">
          <ProductCard v-for="p in featured" :key="p.id" :product="p" />
        </div>
      </div>
    </section>

    <!-- Meet the artisans -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <h2>Meet the Artisans</h2>
        </div>
        <div class="artisan-grid">
          <div v-for="a in artisans" :key="a.name" class="artisan-card">
            <img :src="a.image" :alt="a.name + ' at work'" />
            <div class="artisan-info">
              <p class="artisan-name">{{ a.name }}</p>
              <p class="artisan-craft">{{ a.craft }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA banner -->
    <section class="cta-banner">
      <div class="container cta-inner">
        <h2>Can't find what you're looking for?</h2>
        <router-link to="/search" class="btn btn-accent">Search Products</router-link>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  background: linear-gradient(180deg, #f1ebda 0%, var(--color-bg) 100%);
  padding: 56px 0 40px;
}
.hero-inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 40px;
}
.hero-copy h1 {
  font-size: clamp(2.2rem, 4vw, 3.4rem);
  margin: 10px 0 18px;
}
.hero-sub {
  color: var(--color-text-muted);
  font-size: 1.02rem;
  max-width: 460px;
  margin-bottom: 26px;
}
.hero-actions { display: flex; gap: 14px; flex-wrap: wrap; }
.hero-art img {
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-hover);
  width: 100%;
}

.section.alt { background: var(--color-surface-soft); }

.category-strip {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 16px;
}
.category-pill {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  text-align: center;
}
.cat-img {
  width: 84px;
  height: 84px;
  border-radius: 50%;
  overflow: hidden;
  border: 1px solid var(--color-border);
  background: var(--color-surface);
}
.cat-img img { width: 100%; height: 100%; object-fit: cover; }
.cat-name { font-size: 0.82rem; font-weight: 700; }
.category-pill:hover .cat-img { border-color: var(--color-primary); }
.category-pill:hover .cat-name { color: var(--color-primary); }

.product-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.artisan-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}
.artisan-card {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  aspect-ratio: 16 / 10;
}
.artisan-card img { width: 100%; height: 100%; object-fit: cover; }
.artisan-info {
  position: absolute;
  left: 0; right: 0; bottom: 0;
  padding: 18px 20px;
  background: linear-gradient(0deg, rgba(61,47,34,0.75), transparent);
  color: #fff;
}
.artisan-name { font-weight: 800; font-size: 1.05rem; margin: 0; }
.artisan-craft { font-size: 0.85rem; opacity: 0.9; margin: 2px 0 0; }

.cta-banner {
  background: var(--color-primary);
  padding: 46px 0;
}
.cta-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}
.cta-inner h2 { color: #fff; font-size: 1.5rem; }

@media (max-width: 980px) {
  .hero-inner { grid-template-columns: 1fr; }
  .hero-art { order: -1; }
  .product-grid { grid-template-columns: repeat(3, 1fr); }
  .category-strip { grid-template-columns: repeat(3, 1fr); }
}
@media (max-width: 640px) {
  .product-grid { grid-template-columns: repeat(2, 1fr); }
  .category-strip { grid-template-columns: repeat(2, 1fr); }
  .artisan-grid { grid-template-columns: 1fr; }
}
</style>
