// src/integration/shellBridge.js

function absoluteImageUrl(image) {
  if (!image) return ''

  try {
    return new URL(image, window.location.origin).href
  } catch {
    return image
  }
}

/**
 * Send a product from Catalog -> Shell
 */
export function addToCart(product, quantity = 1) {
  const message = {
    type: 'CART_ADD_ITEM',
    source: 'catalog-vue',

    payload: {
      id: String(product.id),
      name: product.name,
      price: Number(product.price),
      image: absoluteImageUrl(product.image),
      category: product.category,
      quantity: Number(quantity) || 1,
    },
  }

  // When running inside the Shell iframe
  if (window.parent !== window) {
    window.parent.postMessage(message, '*')
  }

  // Useful when testing Catalog by itself
  window.dispatchEvent(
    new CustomEvent('catalog:add-to-cart', {
      detail: message.payload,
    })
  )

  console.log('[Catalog] Add to cart:', message.payload)
}

/**
 * Ask the Shell to open another microfrontend
 * cart / account / catalog
 */
export function navigateToMicrofrontend(target) {
  const message = {
    type: 'SHELL_NAVIGATE',
    source: 'catalog-vue',

    payload: {
      target,
    },
  }

  if (window.parent !== window) {
    window.parent.postMessage(message, '*')
  }

  console.log('[Catalog] Navigation request:', target)
}

/**
 * Tell Shell that Catalog finished loading
 */
export function notifyCatalogReady() {
  if (window.parent !== window) {
    window.parent.postMessage(
      {
        type: 'CATALOG_READY',
        source: 'catalog-vue',
      },
      '*'
    )
  }
}