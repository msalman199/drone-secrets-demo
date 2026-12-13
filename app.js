const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

const apiKey = process.env.API_KEY || 'default-key';
const dbPassword = process.env.DB_PASSWORD || 'default-password';
const secretToken = process.env.SECRET_TOKEN || 'default-token';

app.get('/', (req, res) => {
  res.json({
    message: 'Hello from Drone CI Secrets Demo!',
    environment: process.env.NODE_ENV || 'development',
    hasApiKey: !!apiKey && apiKey !== 'default-key',
    hasDbPassword: !!dbPassword && dbPassword !== 'default-password',
    hasSecretToken: !!secretToken && secretToken !== 'default-token'
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
  console.log('Secrets status:');
  console.log(`- API Key: ${apiKey !== 'default-key' ? 'Configured' : 'Using default'}`);
  console.log(`- DB Password: ${dbPassword !== 'default-password' ? 'Configured' : 'Using default'}`);
  console.log(`- Secret Token: ${secretToken !== 'default-token' ? 'Configured' : 'Using default'}`);
});
