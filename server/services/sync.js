const shopifyService = require('./shopify');
const trendyolService = require('./trendyol');

async function syncProducts(session) {
  const products = await shopifyService.fetchProducts(session);

  for (const product of products) {
    await trendyolService.createProduct(product);
  }

  console.log(`Synced ${products.length} products.`);
}

module.exports = { syncProducts };