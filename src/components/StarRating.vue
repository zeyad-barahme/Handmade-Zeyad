<script setup>
defineProps({
  rating: { type: Number, required: true },
  reviews: { type: Number, default: null },
})
</script>

<template>
  <span class="stars" :aria-label="`Rated ${rating} out of 5`">
    <template v-for="n in 5" :key="n">
      <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.1 6.5L12 17.5l-5.8 3 1.1-6.5L2.5 9.4l6.6-.9L12 2.5z"
          :fill="n <= Math.round(rating) ? 'currentColor' : 'none'"
          :stroke="n <= Math.round(rating) ? 'none' : 'currentColor'"
          stroke-width="1.4"
        />
      </svg>
    </template>
    <span class="rating-num">{{ rating.toFixed(1) }}</span>
    <span v-if="reviews !== null" class="rating-count">({{ reviews }})</span>
  </span>
</template>

<style scoped>
.rating-num { color: var(--color-text); font-weight: 700; margin-left: 4px; }
.rating-count { color: var(--color-text-muted); font-weight: 500; }
</style>
