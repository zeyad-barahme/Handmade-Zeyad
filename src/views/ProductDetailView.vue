<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StarRating from '../components/StarRating.vue'
import ProductCard from '../components/ProductCard.vue'
import { getProductById, getRelatedProducts, categories } from '../data/products'

const props = defineProps({ id: { type: String, required: true } })
const route = useRoute()
const router = useRouter()

const product = computed(() => getProductById(props.id))
const activeImage = ref(0)
const activeTab = ref('description')
const qty = ref(1)

watch(product, () => { activeImage.value = 0; activeTab.value = 'description' })

const related = computed(() => (product.value ? getRelatedProducts(product.value) : []))
const categoryName = computed(() => categories.find((c) => c.id === product.value?.category)?.name)

function goToProduct(id) {
  router.push({ name: 'product-detail', params: { id } })
}
</script>

<template>
  <div v-if="product" class="pdp">
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <router-link to="/">Home</router-link>
        <span>/</span>
        <router-link :to="{ name: 'shop', query: { category: product.category } }">{{ categoryName }}</router-link>
        <span>/</span>
        <span class="current">{{ product.name }}</span>
      </nav>

      <div class="pdp-main">
        <div class="gallery">
          <div class="gallery-thumbs">
            <button
              v-for="(img, i) in product.gallery"
              :key="i"
              class="thumb-btn"
              :class="{ active: i === activeImage }"
              @click="activeImage = i"
            >
              <img :src="img" :alt="`${product.name} view ${i + 1}`" />
            </button>
          </div>
          <div class="gallery-main">
            <img :src="product.gallery[activeImage]" :alt="product.name" />
          </div>
        </div>

        <div class="info">
          <p class="eyebrow">{{ categoryName }}</p>
          <h1>{{ product.name }}</h1>
          <StarRating :rating="product.rating" :reviews="product.reviews" />

          <div class="price-block">
            <span class="price">${{ product.price.toFixed(2) }}</span>
            <span v-if="product.compareAt" class="compare">${{ product.compareAt.toFixed(2) }}</span>
            <span v-if="product.tags.includes('sale')" class="badge badge-sale">Sale</span>
            <span v-else-if="product.tags.includes('new')" class="badge badge-new">New</span>
          </div>

          <p class="short-desc">{{ product.description }}</p>

          <ul class="meta-list">
            <li><strong>Material:</strong> {{ product.material }}</li>
            <li><strong>Handmade &amp; one of a kind</strong> — slight variations expected</li>
          </ul>

          <div class="buy-row">
            <div class="qty-stepper">
              <button @click="qty = Math.max(1, qty - 1)" aria-label="Decrease quantity">−</button>
              <span>{{ qty }}</span>
              <button @click="qty++" aria-label="Increase quantity">+</button>
            </div>
            <button class="btn btn-primary">Add to Cart</button>
            <button class="btn btn-accent">Buy Now</button>
          </div>

          <div class="trust-row">
            <span>🤍 Handmade</span>
            <span>🔒 Secure Checkout</span>
            <span>↩ Easy Returns</span>
            <span>📦 Global Shipping</span>
          </div>
        </div>
      </div>

      <div class="tabs">
        <div class="tab-nav">
          <button :class="{ active: activeTab === 'description' }" @click="activeTab = 'description'">Description</button>
          <button :class="{ active: activeTab === 'details' }" @click="activeTab = 'details'">Details</button>
          <button :class="{ active: activeTab === 'shipping' }" @click="activeTab = 'shipping'">Shipping &amp; Returns</button>
          <button :class="{ active: activeTab === 'reviews' }" @click="activeTab = 'reviews'">Reviews ({{ product.reviews }})</button>
        </div>
        <div class="tab-panel">
          <p v-if="activeTab === 'description'">{{ product.description }}</p>
          <ul v-else-if="activeTab === 'details'">
            <li>Material: {{ product.material }}</li>
            <li>Category: {{ categoryName }}</li>
            <li>Care: hand wash recommended to preserve finish</li>
          </ul>
          <p v-else-if="activeTab === 'shipping'">
            Ships within 3–5 business days. Free returns within 30 days if the piece arrives damaged
            or isn't quite right for you.
          </p>
          <p v-else>
            Rated {{ product.rating.toFixed(1) }} out of 5 from {{ product.reviews }} customers who love
            the handmade quality and character of this piece.
          </p>
        </div>
      </div>

      <section class="related">
        <div class="section-head">
          <h2>You may also like</h2>
        </div>
        <div class="product-grid">
          <ProductCard v-for="p in related" :key="p.id" :product="p" @click="goToProduct(p.id)" />
        </div>
      </section>
    </div>
  </div>

  <div v-else class="container not-found">
    <h1>Product not found</h1>
    <router-link to="/shop" class="btn btn-primary">Back to Shop</router-link>
  </div>
</template>

<style scoped>
.pdp { padding: 28px 0 60px; }
.breadcrumbs {
  display: flex;
  gap: 8px;
  align-items: center;
  font-size: 0.82rem;
  color: var(--color-text-muted);
  margin-bottom: 24px;
}
.breadcrumbs a:hover { color: var(--color-primary); }
.breadcrumbs .current { color: var(--color-text); font-weight: 600; }

.pdp-main {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  margin-bottom: 48px;
}

.gallery { display: flex; gap: 14px; }
.gallery-thumbs { display: flex; flex-direction: column; gap: 10px; }
.thumb-btn {
  width: 68px;
  height: 68px;
  border-radius: var(--radius-sm);
  overflow: hidden;
  border: 2px solid transparent;
  padding: 0;
  cursor: pointer;
  background: var(--color-surface-soft);
}
.thumb-btn.active { border-color: var(--color-primary); }
.thumb-btn img { width: 100%; height: 100%; object-fit: cover; }
.gallery-main {
  flex: 1;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--color-surface-soft);
  aspect-ratio: 1/1;
}
.gallery-main img { width: 100%; height: 100%; object-fit: cover; }

.info h1 { font-size: clamp(1.5rem, 2.4vw, 2rem); margin: 8px 0 12px; }
.price-block { display: flex; align-items: center; gap: 12px; margin: 16px 0; }
.price { font-size: 1.7rem; font-weight: 800; color: var(--color-text); }
.compare { font-size: 1rem; color: var(--color-text-muted); text-decoration: line-through; }
.short-desc { color: var(--color-text-muted); line-height: 1.6; margin-bottom: 18px; }

.meta-list { list-style: none; padding: 0; margin: 0 0 24px; display: flex; flex-direction: column; gap: 6px; font-size: 0.9rem; }

.buy-row { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 20px; }
.qty-stepper {
  display: flex;
  align-items: center;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  overflow: hidden;
}
.qty-stepper button {
  width: 38px; height: 40px;
  background: var(--color-surface);
  border: none;
  cursor: pointer;
  font-size: 1.1rem;
}
.qty-stepper span { width: 32px; text-align: center; font-weight: 700; }

.trust-row {
  display: flex;
  gap: 18px;
  flex-wrap: wrap;
  font-size: 0.82rem;
  color: var(--color-text-muted);
  border-top: 1px solid var(--color-border);
  padding-top: 16px;
}

.tabs { margin-bottom: 56px; }
.tab-nav { display: flex; gap: 4px; border-bottom: 1px solid var(--color-border); margin-bottom: 20px; overflow-x: auto; }
.tab-nav button {
  background: none;
  border: none;
  padding: 12px 18px;
  font-weight: 700;
  font-size: 0.88rem;
  color: var(--color-text-muted);
  cursor: pointer;
  border-bottom: 2px solid transparent;
  white-space: nowrap;
}
.tab-nav button.active { color: var(--color-primary); border-color: var(--color-primary); }
.tab-panel { color: var(--color-text-muted); line-height: 1.7; max-width: 720px; }
.tab-panel ul { padding-left: 20px; }

.product-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.not-found { padding: 80px 0; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 18px; }

@media (max-width: 900px) {
  .pdp-main { grid-template-columns: 1fr; }
  .product-grid { grid-template-columns: repeat(2, 1fr); }
}
</style>
