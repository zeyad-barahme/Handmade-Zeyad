<script setup>
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'

import StarRating from '../components/StarRating.vue'
import ProductCard from '../components/ProductCard.vue'

import {
  getProductById,
  getRelatedProducts,
  categories,
} from '../data/products'

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})

const router = useRouter()

const product = computed(() => getProductById(props.id))

const activeImage = ref(0)
const activeTab = ref('description')
const qty = ref(1)

const snackbar = ref(false)
const snackbarText = ref('')

watch(product, () => {
  activeImage.value = 0
  activeTab.value = 'description'
  qty.value = 1
})

const related = computed(() =>
  product.value
    ? getRelatedProducts(product.value)
    : []
)

const categoryName = computed(() =>
  categories.find(
    (category) =>
      category.id === product.value?.category
  )?.name || ''
)

/* =========================
   Quantity
========================= */

function decreaseQty() {
  if (qty.value > 1) {
    qty.value--
  }
}

function increaseQty() {
  qty.value++
}

/* =========================
   Create product data
   for Cart / Shell
========================= */

function createCartItem() {
  if (!product.value) return null

  return {
    id: String(product.value.id),
    name: product.value.name,
    price: Number(product.value.price),
    image: product.value.image,
    category: product.value.category,
    quantity: Number(qty.value),
  }
}

/* =========================
   Add To Cart
========================= */

function handleAddToCart() {
  const item = createCartItem()

  if (!item) return

  const message = {
    type: 'CART_ADD_ITEM',
    source: 'catalog-vue',
    payload: item,
  }

  /*
    If Catalog is running inside Shell iframe,
    this sends the product to the Shell.
  */
  if (window.parent !== window) {
    window.parent.postMessage(message, '*')
  }

  /*
    This also fires a local event.
    Useful for testing and future integration.
  */
  window.dispatchEvent(
    new CustomEvent('catalog:add-to-cart', {
      detail: item,
    })
  )

  console.log(
    '[Catalog] CART_ADD_ITEM',
    message
  )

  snackbarText.value =
    `${product.value.name} added to cart`

  snackbar.value = true
}

/* =========================
   Buy Now
========================= */

function handleBuyNow() {
  const item = createCartItem()

  if (!item) return

  const addMessage = {
    type: 'CART_ADD_ITEM',
    source: 'catalog-vue',
    payload: item,
  }

  const navigationMessage = {
    type: 'SHELL_NAVIGATE',
    source: 'catalog-vue',
    payload: {
      target: 'cart',
    },
  }

  if (window.parent !== window) {
    window.parent.postMessage(
      addMessage,
      '*'
    )

    window.parent.postMessage(
      navigationMessage,
      '*'
    )
  }

  console.log(
    '[Catalog] Buy Now',
    addMessage
  )

  snackbarText.value =
    `${product.value.name} added to cart`

  snackbar.value = true
}

/* =========================
   Related Product
========================= */

function goToProduct(id) {
  router.push({
    name: 'product-detail',
    params: { id },
  })
}
</script>

<template>
  <div
    v-if="product"
    class="pdp"
  >
    <div class="container">

      <!-- Breadcrumb -->
      <nav
        class="breadcrumbs"
        aria-label="Breadcrumb"
      >
        <router-link to="/">
          Home
        </router-link>

        <span>/</span>

        <router-link
          :to="{
            name: 'shop',
            query: {
              category: product.category,
            },
          }"
        >
          {{ categoryName }}
        </router-link>

        <span>/</span>

        <span class="current">
          {{ product.name }}
        </span>
      </nav>

      <!-- Main Product -->
      <div class="pdp-main">

        <!-- Gallery -->
        <div class="gallery">

          <div class="gallery-thumbs">
            <button
              v-for="(img, i) in product.gallery"
              :key="i"
              class="thumb-btn"
              :class="{
                active: i === activeImage,
              }"
              @click="activeImage = i"
            >
              <img
                :src="img"
                :alt="`${product.name} view ${i + 1}`"
              />
            </button>
          </div>

          <div class="gallery-main">
            <img
              :src="
                product.gallery[activeImage]
              "
              :alt="product.name"
            />
          </div>

        </div>

        <!-- Information -->
        <div class="info">

          <p class="eyebrow">
            {{ categoryName }}
          </p>

          <h1>
            {{ product.name }}
          </h1>

          <StarRating
            :rating="product.rating"
            :reviews="product.reviews"
          />

          <!-- Price -->
          <div class="price-block">

            <span class="price">
              ${{ product.price.toFixed(2) }}
            </span>

            <span
              v-if="product.compareAt"
              class="compare"
            >
              ${{ product.compareAt.toFixed(2) }}
            </span>

            <v-chip
              v-if="
                product.tags?.includes('sale')
              "
              color="red-darken-1"
              size="small"
              variant="flat"
              label
            >
              Sale
            </v-chip>

            <v-chip
              v-else-if="
                product.tags?.includes('new')
              "
              color="green-darken-1"
              size="small"
              variant="flat"
              label
            >
              New
            </v-chip>

          </div>

          <!-- Description -->
          <p class="short-desc">
            {{ product.description }}
          </p>

          <!-- Details -->
          <ul class="meta-list">
            <li>
              <strong>Material:</strong>
              {{ product.material }}
            </li>

            <li>
              <strong>
                Handmade &amp; one of a kind
              </strong>
              — slight variations expected
            </li>
          </ul>

          <!-- Cart -->
          <div class="buy-row">

            <!-- Quantity -->
            <div class="qty-stepper">

              <button
                type="button"
                aria-label="Decrease quantity"
                @click="decreaseQty"
              >
                −
              </button>

              <span>
                {{ qty }}
              </span>

              <button
                type="button"
                aria-label="Increase quantity"
                @click="increaseQty"
              >
                +
              </button>

            </div>

            <!-- Add to Cart -->
            <v-btn
              class="cart-btn"
              color="#6f4e37"
              variant="flat"
              rounded="lg"
              size="large"
              @click="handleAddToCart"
            >
              Add to Cart
            </v-btn>

            <!-- Buy Now -->
            <v-btn
              class="buy-btn"
              color="#c97b63"
              variant="flat"
              rounded="lg"
              size="large"
              @click="handleBuyNow"
            >
              Buy Now
            </v-btn>

          </div>

          <!-- Trust -->
          <div class="trust-row">
            <span>🤍 Handmade</span>
            <span>🔒 Secure Checkout</span>
            <span>↩ Easy Returns</span>
            <span>📦 Global Shipping</span>
          </div>

        </div>
      </div>

      <!-- Tabs -->
      <div class="tabs">

        <div class="tab-nav">

          <button
            :class="{
              active:
                activeTab === 'description',
            }"
            @click="
              activeTab = 'description'
            "
          >
            Description
          </button>

          <button
            :class="{
              active:
                activeTab === 'details',
            }"
            @click="
              activeTab = 'details'
            "
          >
            Details
          </button>

          <button
            :class="{
              active:
                activeTab === 'shipping',
            }"
            @click="
              activeTab = 'shipping'
            "
          >
            Shipping &amp; Returns
          </button>

          <button
            :class="{
              active:
                activeTab === 'reviews',
            }"
            @click="
              activeTab = 'reviews'
            "
          >
            Reviews ({{ product.reviews }})
          </button>

        </div>

        <div class="tab-panel">

          <p
            v-if="
              activeTab === 'description'
            "
          >
            {{ product.description }}
          </p>

          <ul
            v-else-if="
              activeTab === 'details'
            "
          >
            <li>
              Material:
              {{ product.material }}
            </li>

            <li>
              Category:
              {{ categoryName }}
            </li>

            <li>
              Care: hand wash recommended
              to preserve finish
            </li>
          </ul>

          <p
            v-else-if="
              activeTab === 'shipping'
            "
          >
            Ships within 3–5 business days.
            Free returns within 30 days if the
            piece arrives damaged or isn't quite
            right for you.
          </p>

          <p v-else>
            Rated
            {{ product.rating.toFixed(1) }}
            out of 5 from
            {{ product.reviews }}
            customers who love the handmade
            quality and character of this piece.
          </p>

        </div>
      </div>

      <!-- Related -->
      <section class="related">

        <div class="section-head">
          <h2>
            You may also like
          </h2>
        </div>

        <div class="product-grid">

          <ProductCard
            v-for="p in related"
            :key="p.id"
            :product="p"
            @click="goToProduct(p.id)"
          />

        </div>

      </section>

    </div>

    <!-- Confirmation -->
    <v-snackbar
      v-model="snackbar"
      :timeout="2200"
      color="#6f4e37"
    >
      {{ snackbarText }}

      <template #actions>
        <v-btn
          variant="text"
          @click="snackbar = false"
        >
          Close
        </v-btn>
      </template>
    </v-snackbar>

  </div>

  <!-- Product Not Found -->
  <div
    v-else
    class="container not-found"
  >
    <h1>
      Product not found
    </h1>

    <router-link
      to="/shop"
      class="btn btn-primary"
    >
      Back to Shop
    </router-link>
  </div>
</template>

<style scoped>
.pdp {
  padding: 28px 0 60px;
}

.breadcrumbs {
  display: flex;
  gap: 8px;
  align-items: center;
  font-size: 0.82rem;
  color: var(--color-text-muted);
  margin-bottom: 24px;
}

.breadcrumbs a:hover {
  color: var(--color-primary);
}

.breadcrumbs .current {
  color: var(--color-text);
  font-weight: 600;
}

.pdp-main {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  margin-bottom: 48px;
}

.gallery {
  display: flex;
  gap: 14px;
}

.gallery-thumbs {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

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

.thumb-btn.active {
  border-color: var(--color-primary);
}

.thumb-btn img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.gallery-main {
  flex: 1;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--color-surface-soft);
  aspect-ratio: 1 / 1;
}

.gallery-main img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.info h1 {
  font-size: clamp(
    1.5rem,
    2.4vw,
    2rem
  );

  margin: 8px 0 12px;
}

.price-block {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin: 16px 0;
}

.price {
  font-size: 1.7rem;
  font-weight: 800;
  color: var(--color-text);
}

.compare {
  font-size: 1rem;
  color: var(--color-text-muted);
  text-decoration: line-through;
}

.short-desc {
  color: var(--color-text-muted);
  line-height: 1.6;
  margin-bottom: 18px;
}

.meta-list {
  list-style: none;
  padding: 0;
  margin: 0 0 24px;

  display: flex;
  flex-direction: column;

  gap: 6px;

  font-size: 0.9rem;
}

.buy-row {
  display: flex;
  align-items: center;
  gap: 12px;

  flex-wrap: wrap;

  margin-bottom: 20px;
}

.qty-stepper {
  display: flex;
  align-items: center;

  border: 1px solid var(--color-border);

  border-radius: var(--radius-pill);

  overflow: hidden;
}

.qty-stepper button {
  width: 38px;
  height: 44px;

  background: var(--color-surface);

  border: none;

  cursor: pointer;

  font-size: 1.1rem;

  color: var(--color-text);
}

.qty-stepper button:hover {
  background: var(--color-surface-soft);
}

.qty-stepper span {
  width: 32px;

  text-align: center;

  font-weight: 700;
}

.cart-btn,
.buy-btn {
  text-transform: none;
  font-weight: 700;
  letter-spacing: normal;
}

.trust-row {
  display: flex;
  gap: 18px;
  flex-wrap: wrap;

  font-size: 0.82rem;

  color: var(--color-text-muted);

  border-top:
    1px solid
    var(--color-border);

  padding-top: 16px;
}

.tabs {
  margin-bottom: 56px;
}

.tab-nav {
  display: flex;
  gap: 4px;

  border-bottom:
    1px solid
    var(--color-border);

  margin-bottom: 20px;

  overflow-x: auto;
}

.tab-nav button {
  background: none;
  border: none;

  padding: 12px 18px;

  font-weight: 700;
  font-size: 0.88rem;

  color: var(--color-text-muted);

  cursor: pointer;

  border-bottom:
    2px solid transparent;

  white-space: nowrap;
}

.tab-nav button.active {
  color: var(--color-primary);
  border-color: var(--color-primary);
}

.tab-panel {
  color: var(--color-text-muted);
  line-height: 1.7;
  max-width: 720px;
}

.tab-panel ul {
  padding-left: 20px;
}

.product-grid {
  display: grid;
  grid-template-columns:
    repeat(4, 1fr);

  gap: 20px;
}

.not-found {
  padding: 80px 0;

  text-align: center;

  display: flex;
  flex-direction: column;
  align-items: center;

  gap: 18px;
}

@media (max-width: 900px) {
  .pdp-main {
    grid-template-columns: 1fr;
  }

  .product-grid {
    grid-template-columns:
      repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .gallery {
    flex-direction: column-reverse;
  }

  .gallery-thumbs {
    flex-direction: row;
    overflow-x: auto;
  }

  .buy-row {
    align-items: stretch;
  }

  .cart-btn,
  .buy-btn {
    flex: 1;
  }
}
</style>