import React, { useState } from 'react';
import { AppProvider, Page, Card, Button, Text } from '@shopify/polaris';
import '@shopify/polaris/build/esm/styles.css';

function App() {
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState('');

  const handleSync = async () => {
    setIsSyncing(true);
    setSyncMessage('');
    try {
      const response = await fetch('/sync-products');
      const message = await response.text();
      setSyncMessage(message);
    } catch (error) {
      setSyncMessage('An error occurred during synchronization.');
    }
    setIsSyncing(false);
  };

  return (
    <AppProvider i18n={{}}>
      <Page title="Trendyol Integration">
        <Card>
          <div style={{ padding: '2rem' }}>
            <Text variant="headingMd" as="h2">
              Synchronize Products
            </Text>
            <div style={{ marginTop: '1rem', marginBottom: '1rem' }}>
              <Button onClick={handleSync} loading={isSyncing}>
                Sync Products
              </Button>
            </div>
            {syncMessage && <p>{syncMessage}</p>}
          </div>
        </Card>
      </Page>
    </AppProvider>
  );
}

export default App;