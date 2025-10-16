const { shopifyApi } = require('@shopify/shopify-api');

async function fetchProducts(session) {
  const client = new shopifyApi.clients.Rest({session});
  const {data: products} = await client.get({
    path: 'products',
  });
  return products;
}

module.exports = { fetchProducts };