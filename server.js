const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS for all routes
app.use(cors());
app.use(express.json());

const PANDASCORE_API = "https://api.pandascore.co";
const PANDASCORE_TOKEN = process.env.PANDASCORE_TOKEN;

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ 
    status: 'ok', 
    service: 'esports-proxy',
    version: '1.0.0',
    endpoints: {
      cs2: ['/api/cs2/live', '/api/cs2/upcoming', '/api/cs2/past'],
      dota2: ['/api/dota2/live', '/api/dota2/upcoming', '/api/dota2/past']
    }
  });
});

// CS2 endpoints
app.get('/api/cs2/live', async (req, res) => {
  try {
    const response = await fetch(`${PANDASCORE_API}/csgo/matches/running?token=${PANDASCORE_TOKEN}&per_page=50`);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching CS2 live matches:', error);
    res.status(500).json({ error: 'Failed to fetch CS2 live matches' });
  }
});

app.get('/api/cs2/upcoming', async (req, res) => {
  try {
    const response = await fetch(`${PANDASCORE_API}/csgo/matches/upcoming?token=${PANDASCORE_TOKEN}&per_page=50`);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching CS2 upcoming matches:', error);
    res.status(500).json({ error: 'Failed to fetch CS2 upcoming matches' });
  }
});

app.get('/api/cs2/past', async (req, res) => {
  try {
    const response = await fetch(`${PANDASCORE_API}/csgo/matches/past?token=${PANDASCORE_TOKEN}&per_page=50`);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching CS2 past matches:', error);
    res.status(500).json({ error: 'Failed to fetch CS2 past matches' });
  }
});

// DOTA2 endpoints
app.get('/api/dota2/live', async (req, res) => {
  try {
    const response = await fetch(`${PANDASCORE_API}/dota2/matches/running?token=${PANDASCORE_TOKEN}&per_page=50`);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching DOTA2 live matches:', error);
    res.status(500).json({ error: 'Failed to fetch DOTA2 live matches' });
  }
});

app.get('/api/dota2/upcoming', async (req, res) => {
  try {
    const response = await fetch(`${PANDASCORE_API}/dota2/matches/upcoming?token=${PANDASCORE_TOKEN}&per_page=50`);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching DOTA2 upcoming matches:', error);
    res.status(500).json({ error: 'Failed to fetch DOTA2 upcoming matches' });
  }
});

app.get('/api/dota2/past', async (req, res) => {
  try {
    const response = await fetch(`${PANDASCORE_API}/dota2/matches/past?token=${PANDASCORE_TOKEN}&per_page=50`);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching DOTA2 past matches:', error);
    res.status(500).json({ error: 'Failed to fetch DOTA2 past matches' });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 Esports Proxy Server running on port ${PORT}`);
  console.log(`📊 PandaScore API: ${PANDASCORE_API}`);
  console.log(`🔑 Token configured: ${PANDASCORE_TOKEN ? 'Yes' : 'No'}`);
});
