const shopifyService = require('./shopify');
const { createProduct } = require('./trendyol');

async function syncProducts(session) {
  const products = await shopifyService.fetchProducts(session);

  for (const product of products) {
    await createProduct(product);
  }

  console.log(`Synced ${products.length} products.`);
}

module.exports = { syncProducts };