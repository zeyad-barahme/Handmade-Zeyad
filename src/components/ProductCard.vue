<script setup>
import { ref } from 'vue'
import StarRating from './StarRating.vue'

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
})

const snackbar = ref(false)

function formatPrice(value) {
  return `$${Number(value).toFixed(2)}`
}

function handleAddToCart() {
  const product = props.product

  const item = {
    id: String(product.id),
    name: product.name,
    price: Number(product.price),
    image: product.image,
    category: product.category,
    quantity: 1,
  }

  const message = {
    type: 'CART_ADD_ITEM',
    source: 'catalog-vue',
    payload: item,
  }

  /*
    إذا المشروع داخل Shell:
    الرسالة تروح للـShell.
  */
  window.parent.postMessage(message, '*')

  /*
    فقط حتى تتأكد محلياً أن الزر اشتغل.
  */
  console.log('[Catalog -> Shell]', message)

  snackbar.value = true
}
</script>

<template>
  <router-link
    :to="{
      name: 'product-detail',
      params: { id: product.id }
    }"
    class="card product-card"
  >
    <div class="thumb">
      <img
        :src="product.image"
        :alt="product.name"
        loading="lazy"
      />

      <v-chip
        v-if="product.tags?.includes('sale')"
        class="corner"
        color="red-darken-1"
        size="small"
        variant="flat"
        label
      >
        Sale
      </v-chip>

      <v-chip
        v-else-if="product.tags?.includes('new')"
        class="corner"
        color="green-darken-1"
        size="small"
        variant="flat"
        label
      >
        New
      </v-chip>
    </div>

    <div class="body">
      <p class="name">
        {{ product.name }}
      </p>

      <StarRating
        :rating="product.rating"
        :reviews="product.reviews"
      />

      <div class="price-row">
        <span class="price">
          {{ formatPrice(product.price) }}
        </span>

        <span
          v-if="product.compareAt"
          class="compare"
        >
          {{ formatPrice(product.compareAt) }}
        </span>
      </div>

      <v-btn
        class="add-btn"
        color="#6f4e37"
        variant="flat"
        rounded="lg"
        block
        @click.prevent.stop="handleAddToCart"
      >
        Add to Cart
      </v-btn>
    </div>

    <!-- تأكيد أن Add to Cart اشتغل -->
    <v-snackbar
      v-model="snackbar"
      :timeout="1800"
      color="#6f4e37"
      location="bottom"
      @click.stop
    >
      {{ product.name }} added to cart
    </v-snackbar>
  </router-link>
</template>

<style scoped>
.product-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  text-decoration: none;
}

.thumb {
  position: relative;
  aspect-ratio: 1 / 1;
  background: var(--color-surface-soft);
  overflow: hidden;
}

.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.product-card:hover .thumb img {
  transform: scale(1.06);
}

.corner {
  position: absolute;
  top: 10px;
  left: 10px;
  z-index: 2;
  font-weight: 700;
}

.body {
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}

.name {
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0;

  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;

  overflow: hidden;
  min-height: 2.4em;
}

.price-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 2px;
}

.price {
  font-weight: 800;
  color: var(--color-text);
}

.compare {
  font-size: 0.8rem;
  color: var(--color-text-muted);
  text-decoration: line-through;
}

.add-btn {
  margin-top: auto;
  text-transform: none;
  font-weight: 700;
  letter-spacing: normal;
}
</style>