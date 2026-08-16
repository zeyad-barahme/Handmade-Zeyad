<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ProductCard from '../components/ProductCard.vue'
import { categories, products } from '../data/products'

const route = useRoute()
const router = useRouter()

const activeCategory = ref(
  route.query.category || 'all'
)

const sortBy = ref('featured')
const maxPrice = ref(60)
const minRating = ref(0)

const pageSize = 8
const page = ref(1)

const sortOptions = [
  {
    title: 'Featured',
    value: 'featured',
  },
  {
    title: 'Price: Low to High',
    value: 'price-asc',
  },
  {
    title: 'Price: High to Low',
    value: 'price-desc',
  },
  {
    title: 'Top Rated',
    value: 'rating',
  },
]

watch(
  () => route.query.category,
  (value) => {
    activeCategory.value =
      value || 'all'
  }
)

function setCategory(id) {
  activeCategory.value = id
  page.value = 1

  router.replace({
    query:
      id === 'all'
        ? {}
        : { category: id },
  })
}

const filtered = computed(() => {
  let list = products.filter(
    (product) =>
      product.price <= maxPrice.value &&
      product.rating >= minRating.value
  )

  if (activeCategory.value !== 'all') {
    list = list.filter(
      (product) =>
        product.category === activeCategory.value
    )
  }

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

const totalPages = computed(() =>
  Math.max(
    1,
    Math.ceil(
      filtered.value.length / pageSize
    )
  )
)

const paged = computed(() =>
  filtered.value.slice(
    (page.value - 1) * pageSize,
    page.value * pageSize
  )
)

watch(
  [maxPrice, minRating, sortBy],
  () => {
    page.value = 1
  }
)

watch(filtered, () => {
  if (page.value > totalPages.value) {
    page.value = 1
  }
})

function categoryName(id) {
  return (
    categories.find(
      (category) => category.id === id
    )?.name || 'All Products'
  )
}
</script>

<template>
  <div class="shop-page">
    <div class="container shop-layout">

      <!-- Filters -->
      <v-card
        class="filters"
        variant="outlined"
        rounded="lg"
      >
        <h3>
          Filters
        </h3>

        <!-- Categories -->
        <div class="filter-group">
          <p class="filter-label">
            Category
          </p>

          <div class="category-list">

            <v-btn
              block
              :variant="
                activeCategory === 'all'
                  ? 'flat'
                  : 'text'
              "
              :color="
                activeCategory === 'all'
                  ? '#6f4e37'
                  : undefined
              "
              class="category-button"
              @click="setCategory('all')"
            >
              All Products
            </v-btn>

            <v-btn
              v-for="cat in categories"
              :key="cat.id"
              block
              :variant="
                activeCategory === cat.id
                  ? 'flat'
                  : 'text'
              "
              :color="
                activeCategory === cat.id
                  ? '#6f4e37'
                  : undefined
              "
              class="category-button"
              @click="setCategory(cat.id)"
            >
              {{ cat.name }}
            </v-btn>

          </div>
        </div>

        <!-- Price -->
        <div class="filter-group">
          <p class="filter-label">
            Max price: ${{ maxPrice }}
          </p>

          <v-slider
            v-model="maxPrice"
            :min="15"
            :max="60"
            :step="1"
            color="#6f4e37"
            track-color="#ded7cf"
            thumb-label
            hide-details
          />
        </div>

        <!-- Rating -->
        <div class="filter-group">
          <p class="filter-label">
            Minimum rating
          </p>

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

      <!-- Products -->
      <section class="results">

        <div class="results-head">
          <div>
            <p class="eyebrow">
              Shop
            </p>

            <h1>
              {{ categoryName(activeCategory) }}
            </h1>

            <p class="count">
              {{ filtered.length }} products
            </p>
          </div>

          <!-- Vuetify Sort -->
          <v-select
            v-model="sortBy"
            :items="sortOptions"
            item-title="title"
            item-value="value"
            label="Sort by"
            variant="outlined"
            density="compact"
            rounded="lg"
            hide-details
            class="sort-select"
          />
        </div>

        <!-- Product Grid -->
        <div
          v-if="paged.length"
          class="product-grid"
        >
          <ProductCard
            v-for="product in paged"
            :key="product.id"
            :product="product"
          />
        </div>

        <!-- Empty -->
        <v-card
          v-else
          class="empty"
          variant="outlined"
          rounded="lg"
        >
          No products match these filters yet.
        </v-card>

        <!-- Vuetify Pagination -->
        <div
          v-if="totalPages > 1"
          class="pagination"
        >
          <v-pagination
            v-model="page"
            :length="totalPages"
            color="#6f4e37"
            rounded="circle"
            density="comfortable"
          />
        </div>

      </section>
    </div>
  </div>
</template>

<style scoped>
.shop-page {
  padding: 36px 0 60px;
}

.shop-layout {
  display: grid;
  grid-template-columns: 250px 1fr;
  gap: 32px;
  align-items: start;
}

/* Filters */
.filters {
  background: var(--color-surface);
  border-color: var(--color-border);
  padding: 20px;
  position: sticky;
  top: 92px;
}

.filters h3 {
  margin: 0 0 18px;
  font-size: 1.05rem;
}

.filter-group {
  margin-bottom: 26px;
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

/* Categories */
.category-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.category-button {
  justify-content: flex-start;
  text-transform: none;
  letter-spacing: normal;
  font-size: 0.88rem;
}

/* Rating */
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
  align-items: flex-end;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 22px;
}

.results-head h1 {
  font-size: clamp(
    1.5rem,
    2.4vw,
    2rem
  );
  margin: 4px 0;
}

.count {
  color: var(--color-text-muted);
  font-size: 0.88rem;
  margin: 0;
}

.sort-select {
  width: 220px;
  flex: 0 0 220px;
}

/* Product Grid */
.product-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

/* Empty */
.empty {
  color: var(--color-text-muted);
  padding: 50px 20px;
  text-align: center;
  border-color: var(--color-border);
}

/* Pagination */
.pagination {
  display: flex;
  justify-content: center;
  margin-top: 32px;
}

/* Responsive */
@media (max-width: 980px) {
  .shop-layout {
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
  .sort-select {
    width: 100%;
    flex: 1 1 100%;
  }

  .product-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>