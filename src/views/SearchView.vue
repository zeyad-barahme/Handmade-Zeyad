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

const sortOptions = [
  { title: 'Relevance', value: 'relevance' },
  { title: 'Price: Low to High', value: 'price-asc' },
  { title: 'Price: High to Low', value: 'price-desc' },
  { title: 'Top Rated', value: 'rating' },
]

watch(
  () => route.query.q,
  (value) => {
    query.value = value || ''
  }
)

function clearFilters() {
  activeCategories.value = []
  minRating.value = 0
}

const results = computed(() => {
  const q = query.value.trim().toLowerCase()

  let list = products.filter((product) => {
    const matchesQuery =
      !q ||
      product.name.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q) ||
      product.material.toLowerCase().includes(q)

    const matchesCategory =
      activeCategories.value.length === 0 ||
      activeCategories.value.includes(product.category)

    const matchesRating =
      product.rating >= minRating.value

    return (
      matchesQuery &&
      matchesCategory &&
      matchesRating
    )
  })

  if (sortBy.value === 'price-asc') {
    list = [...list].sort(
      (a, b) => a.price - b.price
    )
  }

  if (sortBy.value === 'price-desc') {
    list = [...list].sort(
      (a, b) => b.price - a.price
    )
  }

  if (sortBy.value === 'rating') {
    list = [...list].sort(
      (a, b) => b.rating - a.rating
    )
  }

  return list
})

function onSubmit() {
  router.replace({
    query: query.value
      ? { q: query.value }
      : {},
  })
}
</script>

<template>
  <div class="search-page">
    <div class="container">

      <!-- Search Header -->
      <header class="search-head">
        <p class="eyebrow">
          Find it fast
        </p>

        <h1>
          Search Results
        </h1>

        <form
          class="search-form"
          @submit.prevent="onSubmit"
        >
          <!-- Vuetify Search Field -->
          <v-text-field
            v-model="query"
            label="Search products"
            placeholder="Search for mugs, macrame, jewelry..."
            variant="outlined"
            density="comfortable"
            hide-details
            rounded="lg"
            class="search-field"
          />

          <!-- Vuetify Search Button -->
          <v-btn
            type="submit"
            color="#6f4e37"
            variant="flat"
            rounded="lg"
            height="48"
            class="search-button"
          >
            Search
          </v-btn>
        </form>
      </header>

      <div class="search-layout">

        <!-- Filters -->
        <v-card
          class="filters"
          variant="outlined"
          rounded="lg"
        >
          <div class="filter-row">
            <h3>
              Filters
            </h3>

            <v-btn
              variant="text"
              color="#6f4e37"
              size="small"
              @click="clearFilters"
            >
              Clear all
            </v-btn>
          </div>

          <div class="filter-group">
            <p class="filter-label">
              Category
            </p>

            <!-- Vuetify Checkboxes -->
            <v-checkbox
              v-for="cat in categories"
              :key="cat.id"
              v-model="activeCategories"
              :label="cat.name"
              :value="cat.id"
              color="#6f4e37"
              density="compact"
              hide-details
              class="category-checkbox"
            />
          </div>

          <div class="filter-group">
            <p class="filter-label">
              Minimum rating
            </p>

            <!-- Vuetify Rating Filter -->
            <v-btn-toggle
              v-model="minRating"
              color="#6f4e37"
              variant="outlined"
              divided
              mandatory
              class="rating-toggle"
            >
              <v-btn
                :value="0"
                size="small"
              >
                Any
              </v-btn>

              <v-btn
                :value="4"
                size="small"
              >
                4+ ★
              </v-btn>

              <v-btn
                :value="4.5"
                size="small"
              >
                4.5+ ★
              </v-btn>
            </v-btn-toggle>
          </div>
        </v-card>

        <!-- Results -->
        <section class="results">

          <div class="results-head">
            <p class="count">
              {{ results.length }}
              result{{ results.length === 1 ? '' : 's' }}

              <template v-if="query">
                for "{{ query }}"
              </template>
            </p>

            <!-- Vuetify Sort -->
            <v-select
              v-model="sortBy"
              :items="sortOptions"
              item-title="title"
              item-value="value"
              label="Sort by"
              variant="outlined"
              density="compact"
              hide-details
              rounded="lg"
              class="sort-select"
            />
          </div>

          <!-- Products -->
          <div
            v-if="results.length"
            class="product-grid"
          >
            <ProductCard
              v-for="product in results"
              :key="product.id"
              :product="product"
            />
          </div>

          <!-- Empty State -->
          <v-card
            v-else
            class="empty"
            variant="outlined"
            rounded="lg"
          >
            <p>
              No matches yet. Try a different search
              term or clear your filters.
            </p>

            <v-btn
              color="#6f4e37"
              variant="outlined"
              rounded="lg"
              @click="clearFilters"
            >
              Clear filters
            </v-btn>
          </v-card>

        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.search-page {
  padding: 36px 0 60px;
}

.search-head {
  max-width: 700px;
  margin-bottom: 30px;
}

.search-head h1 {
  font-size: clamp(1.6rem, 2.6vw, 2.2rem);
  margin: 6px 0 18px;
}

.search-form {
  display: flex;
  align-items: center;
  gap: 12px;
}

.search-field {
  flex: 1;
}

.search-button {
  text-transform: none;
  font-weight: 700;
  letter-spacing: normal;
}

/* Layout */
.search-layout {
  display: grid;
  grid-template-columns: 250px 1fr;
  gap: 32px;
  align-items: start;
}

/* Filters */
.filters {
  padding: 20px;
  position: sticky;
  top: 92px;
  background: var(--color-surface);
  border-color: var(--color-border);
}

.filter-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.filter-row h3 {
  font-size: 1.05rem;
  margin: 0;
}

.filter-group {
  margin-bottom: 24px;
}

.filter-group:last-child {
  margin-bottom: 0;
}

.filter-label {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--color-text-muted);
  margin-bottom: 10px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.category-checkbox {
  margin-left: -8px;
}

.rating-toggle {
  width: 100%;
}

.rating-toggle :deep(.v-btn) {
  flex: 1;
  text-transform: none;
  letter-spacing: normal;
}

/* Results */
.results {
  min-width: 0;
}

.results-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;
}

.count {
  color: var(--color-text-muted);
  font-size: 0.9rem;
  margin: 0;
}

.sort-select {
  width: 220px;
  flex: 0 0 220px;
}

/* Products */
.product-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

/* Empty */
.empty {
  text-align: center;
  padding: 50px 20px;
  color: var(--color-text-muted);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  border-color: var(--color-border);
}

.empty p {
  margin: 0;
}

/* Responsive */
@media (max-width: 980px) {
  .search-layout {
    grid-template-columns: 1fr;
  }

  .filters {
    position: static;
  }

  .product-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 640px) {
  .search-form {
    flex-direction: column;
    align-items: stretch;
  }

  .search-button {
    width: 100%;
  }

  .results-head {
    align-items: stretch;
  }

  .sort-select {
    width: 100%;
    flex: 1 1 100%;
  }

  .product-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>