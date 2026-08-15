<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ProductCard from '../components/ProductCard.vue'
import { categories, products } from '../data/products'

const route = useRoute()
const router = useRouter()

const query = ref(route.query.q || '')
const activeCategories = ref([])
const minRating = ref(0)
const sortBy = ref('relevance')

watch(
  () => route.query.q,
  (v) => { query.value = v || '' }
)

function toggleCategory(id) {
  const i = activeCategories.value.indexOf(id)
  if (i === -1) activeCategories.value.push(id)
  else activeCategories.value.splice(i, 1)
}

function clearFilters() {
  activeCategories.value = []
  minRating.value = 0
}

const results = computed(() => {
  const q = query.value.trim().toLowerCase()
  let list = products.filter((p) => {
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.material.toLowerCase().includes(q)
    const matchesCategory =
      activeCategories.value.length === 0 || activeCategories.value.includes(p.category)
    const matchesRating = p.rating >= minRating.value
    return matchesQuery && matchesCategory && matchesRating
  })
  if (sortBy.value === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
  if (sortBy.value === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
  if (sortBy.value === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)
  return list
})

function onSubmit() {
  router.replace({ query: query.value ? { q: query.value } : {} })
}
</script>

<template>
  <div class="search-page">
    <div class="container">
      <header class="search-head">
        <p class="eyebrow">Find it fast</p>
        <h1>Search Results</h1>
        <form class="search-input" @submit.prevent="onSubmit">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2" />
            <path d="M21 21l-4.3-4.3" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
          <input v-model="query" type="search" placeholder="Search for mugs, macrame, jewelry..." />
          <button type="submit" class="btn btn-primary btn-sm">Search</button>
        </form>
      </header>

      <div class="search-layout">
        <aside class="filters">
          <div class="filter-row">
            <h3>Filters</h3>
            <button class="clear" @click="clearFilters">Clear all</button>
          </div>

          <div class="filter-group">
            <p class="filter-label">Category</p>
            <label v-for="cat in categories" :key="cat.id" class="checkline">
              <input
                type="checkbox"
                :checked="activeCategories.includes(cat.id)"
                @change="toggleCategory(cat.id)"
              />
              {{ cat.name }}
            </label>
          </div>

          <div class="filter-group">
            <p class="filter-label">Minimum rating</p>
            <div class="rating-options">
              <button
                v-for="r in [0, 4, 4.5]"
                :key="r"
                class="chip"
                :class="{ active: minRating === r }"
                @click="minRating = r"
              >
                {{ r === 0 ? 'Any' : `${r}+ ★` }}
              </button>
            </div>
          </div>
        </aside>

        <section class="results">
          <div class="results-head">
            <p class="count">
              {{ results.length }} result{{ results.length === 1 ? '' : 's' }}
              <template v-if="query"> for "{{ query }}"</template>
            </p>
            <select v-model="sortBy" class="sort-select" aria-label="Sort results">
              <option value="relevance">Relevance</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          <div v-if="results.length" class="product-grid">
            <ProductCard v-for="p in results" :key="p.id" :product="p" />
          </div>
          <div v-else class="empty">
            <p>No matches yet. Try a different search term or clear your filters.</p>
            <button class="btn btn-outline" @click="clearFilters">Clear filters</button>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.search-page { padding: 36px 0 60px; }
.search-head { max-width: 640px; margin-bottom: 30px; }
.search-head h1 { font-size: clamp(1.6rem, 2.6vw, 2.2rem); margin: 6px 0 18px; }

.search-input {
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  padding: 8px 10px 8px 18px;
  color: var(--color-text-muted);
}
.search-input input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-size: 0.95rem;
  color: var(--color-text);
}

.search-layout {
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
.filter-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.filter-row h3 { font-size: 1.05rem; }
.clear { background: none; border: none; color: var(--color-primary); font-size: 0.8rem; font-weight: 700; cursor: pointer; }

.filter-group { margin-bottom: 22px; }
.filter-label { font-size: 0.82rem; font-weight: 700; color: var(--color-text-muted); margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.04em; }
.checkline { display: flex; align-items: center; gap: 8px; font-size: 0.88rem; padding: 5px 0; cursor: pointer; }
.rating-options { display: flex; gap: 8px; flex-wrap: wrap; }
.rating-options .chip { padding: 6px 12px; font-size: 0.78rem; }

.results-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;
}
.count { color: var(--color-text-muted); font-size: 0.9rem; margin: 0; }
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
.empty {
  text-align: center;
  padding: 60px 20px;
  color: var(--color-text-muted);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

@media (max-width: 980px) {
  .search-layout { grid-template-columns: 1fr; }
  .filters { position: static; }
  .product-grid { grid-template-columns: repeat(3, 1fr); }
}
@media (max-width: 640px) {
  .product-grid { grid-template-columns: repeat(2, 1fr); }
}
</style>
