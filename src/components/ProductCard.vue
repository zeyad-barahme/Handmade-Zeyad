<script setup>
import StarRating from './StarRating.vue'

const props = defineProps({
  product: { type: Object, required: true },
})

function formatPrice(v) {
  return `$${v.toFixed(2)}`
}
</script>

<template>
  <router-link :to="{ name: 'product-detail', params: { id: product.id } }" class="card product-card">
    <div class="thumb">
      <img :src="product.image" :alt="product.name" loading="lazy" />
      <span v-if="product.tags?.includes('sale')" class="badge badge-sale corner">Sale</span>
      <span v-else-if="product.tags?.includes('new')" class="badge badge-new corner">New</span>
      <button class="wish" aria-label="Add to wishlist" @click.prevent>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M12 21s-7.5-4.9-10-9.3C.4 8.3 2 4.5 5.8 4a5 5 0 0 1 6.2 2.6A5 5 0 0 1 18.2 4c3.8.5 5.4 4.3 3.8 7.7C19.5 16.1 12 21 12 21Z" stroke="currentColor" stroke-width="1.6"/></svg>
      </button>
    </div>
    <div class="body">
      <p class="name">{{ product.name }}</p>
      <StarRating :rating="product.rating" :reviews="product.reviews" />
      <div class="price-row">
        <span class="price">{{ formatPrice(product.price) }}</span>
        <span v-if="product.compareAt" class="compare">{{ formatPrice(product.compareAt) }}</span>
      </div>
      <button class="btn btn-primary btn-sm btn-full add-btn" @click.prevent="$emit('add-to-cart', product)">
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
.product-card:hover .thumb img { transform: scale(1.06); }

.corner { position: absolute; top: 10px; left: 10px; }
.wish {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: none;
  background: rgba(255,255,255,0.9);
  color: var(--color-text);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.wish:hover { color: var(--color-accent); }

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
.price-row { display: flex; align-items: center; gap: 8px; margin-top: 2px; }
.price { font-weight: 800; color: var(--color-text); }
.compare { font-size: 0.8rem; color: var(--color-text-muted); text-decoration: line-through; }
.add-btn { margin-top: auto; }
</style>
