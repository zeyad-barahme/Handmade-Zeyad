<script setup>
import StarRating from './StarRating.vue'

defineProps({
  product: { type: Object, required: true },
})

function formatPrice(v) {
  return `$${v.toFixed(2)}`
}
</script>

<template>
  <router-link
    :to="{ name: 'product-detail', params: { id: product.id } }"
    class="card product-card"
  >
    <div class="thumb">
      <img
        :src="product.image"
        :alt="product.name"
        loading="lazy"
      />

      <span
        v-if="product.tags?.includes('sale')"
        class="badge badge-sale corner"
      >
        Sale
      </span>

      <span
        v-else-if="product.tags?.includes('new')"
        class="badge badge-new corner"
      >
        New
      </span>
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

      <button
        class="btn btn-primary btn-sm btn-full add-btn"
        @click.prevent="$emit('add-to-cart', product)"
      >
        Add to Cart
      </button>
    </div>
  </router-link>
</template>

<style scoped>
.product-card {
  display: flex;
  flex-direction: column;
  height: 100%;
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
}
</style>