<script setup>
import { computed } from 'vue'
import { categories, products } from '../data/products'

function countFor(catId) {
  return products.filter((p) => p.category === catId).length
}

const featuredPicks = computed(() => products.slice(2, 6))
</script>

<template>
  <div class="categories-page">
    <div class="container">
      <header class="page-head">
        <p class="eyebrow">Browse</p>
        <h1>Categories</h1>
        <p class="sub">Explore handmade products with ease — from discovery to detail.</p>
      </header>

      <div class="cat-grid">
        <router-link
          v-for="cat in categories"
          :key="cat.id"
          :to="{ name: 'shop', query: { category: cat.id } }"
          class="cat-card card"
        >
          <div class="cat-thumb">
            <img :src="cat.image" :alt="cat.name" />
          </div>
          <div class="cat-body">
            <p class="cat-name">{{ cat.name }}</p>
            <p class="cat-count">{{ countFor(cat.id) }} products</p>
          </div>
        </router-link>
      </div>

      <section class="finder">
        <div class="finder-copy">
          <h2>Can't find what you're looking for?</h2>
          <p>Use search and filters to zero in on the exact piece you have in mind.</p>
        </div>
        <router-link to="/search" class="btn btn-accent">Search Products</router-link>
      </section>

      <section class="picks">
        <div class="section-head">
          <h2>Popular right now</h2>
          <router-link to="/shop" class="link-more">View all →</router-link>
        </div>
        <div class="pick-strip">
          <router-link
            v-for="p in featuredPicks"
            :key="p.id"
            :to="{ name: 'product-detail', params: { id: p.id } }"
            class="pick-card card"
          >
            <img :src="p.image" :alt="p.name" />
            <p class="pick-name">{{ p.name }}</p>
            <p class="pick-price">${{ p.price.toFixed(2) }}</p>
          </router-link>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.categories-page { padding: 40px 0 60px; }
.page-head { max-width: 560px; margin-bottom: 32px; }
.page-head h1 { font-size: clamp(1.9rem, 3vw, 2.6rem); margin: 8px 0 10px; }
.sub { color: var(--color-text-muted); }

.cat-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 48px;
}
.cat-card { display: block; }
.cat-thumb { aspect-ratio: 16 / 10; background: var(--color-surface-soft); overflow: hidden; }
.cat-thumb img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s ease; }
.cat-card:hover .cat-thumb img { transform: scale(1.05); }
.cat-body { padding: 16px; }
.cat-name { font-weight: 800; font-size: 1.05rem; margin: 0 0 4px; }
.cat-count { color: var(--color-text-muted); font-size: 0.85rem; margin: 0; }

.finder {
  background: var(--color-surface-soft);
  border-radius: var(--radius-lg);
  padding: 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
  margin-bottom: 48px;
}
.finder-copy h2 { font-size: 1.25rem; margin-bottom: 6px; }
.finder-copy p { color: var(--color-text-muted); margin: 0; }

.pick-strip {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}
.pick-card { padding-bottom: 14px; }
.pick-card img { aspect-ratio: 1/1; object-fit: cover; width: 100%; }
.pick-name {
  font-size: 0.85rem;
  font-weight: 700;
  margin: 10px 14px 2px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.pick-price { margin: 0 14px; font-weight: 800; color: var(--color-primary); }

@media (max-width: 900px) {
  .cat-grid { grid-template-columns: repeat(2, 1fr); }
  .pick-strip { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 560px) {
  .cat-grid { grid-template-columns: 1fr; }
}
</style>
