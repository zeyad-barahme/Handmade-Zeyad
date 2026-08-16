<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import logo from '../assets/images/logo.jpg'

const router = useRouter()
const query = ref('')
const menuOpen = ref(false)

function submitSearch() {
  router.push({
    name: 'search',
    query: query.value ? { q: query.value } : {},
  })

  menuOpen.value = false
}
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">

      <router-link
        to="/"
        class="brand"
        @click="menuOpen = false"
      >
        <img
          :src="logo"
          alt="Hearthside logo"
          class="brand-logo"
        />

        <span class="brand-name">
          Hearthside
        </span>
      </router-link>

      <nav
        class="main-nav"
        :class="{ open: menuOpen }"
      >
        <router-link
          to="/"
          @click="menuOpen = false"
        >
          Home
        </router-link>

        <router-link
          to="/categories"
          @click="menuOpen = false"
        >
          Categories
        </router-link>

        <router-link
          to="/shop"
          @click="menuOpen = false"
        >
          Shop
        </router-link>

        <router-link
          to="/search"
          @click="menuOpen = false"
        >
          Search
        </router-link>
      </nav>

      <form
        class="search-bar"
        @submit.prevent="submitSearch"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="11"
            cy="11"
            r="7"
            stroke="currentColor"
            stroke-width="2"
          />

          <path
            d="M21 21l-4.3-4.3"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          />
        </svg>

        <input
          v-model="query"
          type="search"
          placeholder="Search handmade goods..."
          aria-label="Search products"
        />
      </form>

      <div class="header-actions">

        <!-- Cart -->
        <button
          class="btn-icon"
          aria-label="Cart"
          title="Cart"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L21 8H6"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />

            <circle
              cx="9"
              cy="20"
              r="1.4"
              fill="currentColor"
            />

            <circle
              cx="18"
              cy="20"
              r="1.4"
              fill="currentColor"
            />
          </svg>
        </button>

        <!-- Account -->
        <button
          class="btn-icon"
          aria-label="Account"
          title="Account"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle
              cx="12"
              cy="8"
              r="3.4"
              stroke="currentColor"
              stroke-width="1.6"
            />

            <path
              d="M4.5 20a7.5 7.5 0 0 1 15 0"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
            />
          </svg>
        </button>

        <!-- Mobile Menu -->
        <button
          class="btn-icon nav-toggle"
          aria-label="Menu"
          @click="menuOpen = !menuOpen"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M4 7h16M4 12h16M4 17h16"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
            />
          </svg>
        </button>

      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(248, 244, 236, 0.92);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--color-border);
}

.header-inner {
  display: flex;
  align-items: center;
  gap: 24px;
  height: 72px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.brand-logo {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  object-fit: cover;
}

.brand-name {
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--color-text);
}

.main-nav {
  display: flex;
  gap: 22px;
  flex-shrink: 0;
}

.main-nav a {
  font-weight: 600;
  font-size: 0.92rem;
  color: var(--color-text-muted);
  padding: 6px 2px;
  border-bottom: 2px solid transparent;
}

.main-nav a:hover,
.main-nav a.router-link-exact-active {
  color: var(--color-primary);
  border-color: var(--color-primary);
}

.search-bar {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  padding: 8px 16px;
  max-width: 420px;
  color: var(--color-text-muted);
}

.search-bar input {
  border: none;
  background: transparent;
  outline: none;
  font-size: 0.88rem;
  width: 100%;
  color: var(--color-text);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.nav-toggle {
  display: none;
}

@media (max-width: 900px) {
  .main-nav {
    position: absolute;
    top: 72px;
    left: 0;
    right: 0;
    background: var(--color-surface);
    border-bottom: 1px solid var(--color-border);
    flex-direction: column;
    gap: 0;
    display: none;
  }

  .main-nav.open {
    display: flex;
  }

  .main-nav a {
    padding: 14px 24px;
    border-bottom: 1px solid var(--color-border);
  }

  .search-bar {
    display: none;
  }

  .nav-toggle {
    display: inline-flex;
  }
}
</style>