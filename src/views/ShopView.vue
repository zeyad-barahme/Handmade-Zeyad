<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ProductCard from '../components/ProductCard.vue'
import { categories, products } from '../data/products'

const route = useRoute()
const router = useRouter()

const activeCategory = ref(route.query.category || 'all')
const sortBy = ref('featured')
const maxPrice = ref(60)
const pageSize = 8
const page = ref(1)

watch(
  () => route.query.category,
  (v) => { activeCategory.value = v || 'all' }
)

function setCategory(id) {
  activeCategory.value = id
  page.value = 1
  router.replace({ query: id === 'all' ? {} : { category: id } })
}

const filtered = computed(() => {
  let list = products.filter((p) => p.price <= maxPrice.value)
  if (activeCategory.value !== 'all') {
    list = list.filter((p) => p.category === activeCategory.value)
  }
  if (sortBy.value === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
  if (sortBy.value === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
  if (sortBy.value === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)
  return list
})

const totalPages = computed(() => Math.max(1, Math.ceil(filtered.value.length / pageSize)))
const paged = computed(() => filtered.value.slice((page.value - 1) * pageSize, page.value * pageSize))

watch(filtered, () => { if (page.value > totalPages.value) page.value = 1 })

function categoryName(id) {
  return categories.find((c) => c.id === id)?.name || 'All Products'
}
</script>

<template>
  <div class="shop-page">
    <div class="container shop-layout">
      <aside class="filters">
        <h3>Filters</h3>

        <div class="filter-group">
          <p class="filter-label">Category</p>
          <ul class="filter-list">
            <li>
              <button :class="{ active: activeCategory === 'all' }" @click="setCategory('all')">
                All Products
              </button>
            </li>
            <li v-for="cat in categories" :key="cat.id">
              <button :class="{ active: activeCategory === cat.id }" @click="setCategory(cat.id)">
                {{ cat.name }}
              </button>
            </li>
          </ul>
        </div>

        <div class="filter-group">
          <p class="filter-label">Max price: ${{ maxPrice }}</p>
          <input type="range" min="15" max="60" step="1" v-model.number="maxPrice" class="range" />
        </div>

        <div class="filter-group">
          <p class="filter-label">Rating</p>
          <ul class="filter-list">
            <li v-for="r in [4.5, 4.0]" :key="r">
              <label class="checkline">
                <input type="checkbox" /> {{ r }}+ stars
              </label>
            </li>
          </ul>
        </div>
      </aside>

      <section class="results">
        <div class="results-head">
          <div>
            <p class="eyebrow">Shop</p>
            <h1>{{ categoryName(activeCategory) }}</h1>
            <p class="count">{{ filtered.length }} products</p>
          </div>
          <select v-model="sortBy" class="sort-select" aria-label="Sort products">
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        <div v-if="paged.length" class="product-grid">
          <ProductCard v-for="p in paged" :key="p.id" :product="p" />
        </div>
        <p v-else class="empty">No products match these filters yet.</p>

        <div class="pagination" v-if="totalPages > 1">
          <button class="btn-icon" :disabled="page === 1" @click="page--">‹</button>
          <span>Page {{ page }} of {{ totalPages }}</span>
          <button class="btn-icon" :disabled="page === totalPages" @click="page++">›</button>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.shop-page { padding: 36px 0 60px; }
.shop-layout {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 32px;
  align-items: start;
}

.filters {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 20px;
  position: sticky;
  top: 92px;
}
.filters h3 { margin-bottom: 16px; font-size: 1.05rem; }
.filter-group { margin-bottom: 22px; }
.filter-label { font-size: 0.82rem; font-weight: 700; color: var(--color-text-muted); margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.04em; }
.filter-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 4px; }
.filter-list button {
  background: none;
  border: none;
  text-align: left;
  padding: 6px 8px;
  border-radius: 8px;
  font-size: 0.88rem;
  color: var(--color-text);
  cursor: pointer;
  width: 100%;
}
.filter-list button:hover { background: var(--color-surface-soft); }
.filter-list button.active { background: var(--color-primary); color: #fff; font-weight: 700; }
.range { width: 100%; accent-color: var(--color-primary); }
.checkline { display: flex; align-items: center; gap: 8px; font-size: 0.88rem; padding: 4px 8px; }

.results-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 22px;
}
.results-head h1 { font-size: clamp(1.5rem, 2.4vw, 2rem); margin: 4px 0; }
.count { color: var(--color-text-muted); font-size: 0.88rem; margin: 0; }
.sort-select {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  padding: 10px 16px;
  background: var(--color-surface);
  font-size: 0.85rem;
  font-weight: 600;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}
.empty { color: var(--color-text-muted); padding: 40px 0; text-align: center; }

.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-top: 32px;
  font-size: 0.88rem;
  color: var(--color-text-muted);
}

@media (max-width: 980px) {
  .shop-layout { grid-template-columns: 1fr; }
  .filters { position: static; }
  .product-grid { grid-template-columns: repeat(3, 1fr); }
}
@media (max-width: 640px) {
  .product-grid { grid-template-columns: repeat(2, 1fr); }
}
</style>
