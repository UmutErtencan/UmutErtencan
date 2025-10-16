async function createProduct(product) {
  console.log('Creating product on Trendyol:', product.title);
  // This is a placeholder. In a real app, you would make an API call to Trendyol.
  return { success: true, trendyolId: `TR-${product.id}` };
}

module.exports = { createProduct };