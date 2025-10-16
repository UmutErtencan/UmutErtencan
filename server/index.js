const express = require('express');
require('dotenv').config();
const { shopifyApi, LATEST_API_VERSION } = require('@shopify/shopify-api');
const { restResources } = require('@shopify/shopify-api/rest/admin/2024-07');

const app = express();
const port = process.env.PORT || 3000;

const shopify = shopifyApi({
  apiKey: process.env.SHOPIFY_API_KEY,
  apiSecretKey: process.env.SHOPIFY_API_SECRET,
  scopes: process.env.SCOPES.split(','),
  hostName: process.env.HOST.replace(/https?:\/\//, ""),
  apiVersion: LATEST_API_VERSION,
  restResources,
  isEmbeddedApp: true,
  sessionStorage: new shopifyApi.session.FileSessionStorage('/tmp/sessions'),
});

app.get('/auth', async (req, res) => {
  // The shop name is passed as a query parameter
  const { shop } = req.query;
  if (!shop) {
    return res.status(400).send("Missing shop parameter");
  }

  const authUrl = await shopify.auth.begin({
    shop: shop,
    callbackPath: '/auth/callback',
    isOnline: false,
  });

  res.redirect(authUrl);
});

app.get('/auth/callback', async (req, res) => {
  try {
    const session = await shopify.auth.callback({
      rawRequest: req,
      rawResponse: res,
    });

    // You would now have a session with an access token.
    // You should store this session securely. For this example, it's in memory.
    console.log('Session received:', session);

    // Redirect to the app's home page.
    res.redirect(`/?shop=${session.shop}`);
  } catch (error) {
    console.error('Failed to complete OAuth callback:', error);
    res.status(500).send('Authentication failed');
  }
});

const { syncProducts } = require('./services/sync');

app.get('/', (req, res) => {
  res.send('Hello World! App is installed.');
});

app.get('/sync-products', async (req, res) => {
  const { shop } = req.query;
  if (!shop) {
    return res.status(400).send("Missing shop parameter");
  }

  const sessions = await shopify.config.sessionStorage.findSessionsByShop(shop);
  if (!sessions.length) {
    return res.status(401).send("No session found for the active shop. Please re-authenticate.");
  }
  const session = sessions[0];

  try {
    await syncProducts(session);
    res.send('Product synchronization complete.');
  } catch (error) {
    console.error('Failed to sync products:', error);
    res.status(500).send('Product synchronization failed.');
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});