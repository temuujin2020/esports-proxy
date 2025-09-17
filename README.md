# Esports Proxy Server

A simple proxy server for PandaScore esports API to handle CORS and API key management.

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set environment variables:**
   Create a `.env` file with:
   ```
   PANDASCORE_TOKEN=your_pandascore_token_here
   PORT=3000
   ```

3. **Run the server:**
   ```bash
   npm start
   ```

## API Endpoints

### Health Check
- `GET /` - Server status and available endpoints

### CS2 (Counter-Strike 2)
- `GET /api/cs2/live` - Live CS2 matches
- `GET /api/cs2/upcoming` - Upcoming CS2 matches  
- `GET /api/cs2/past` - Past CS2 matches

### DOTA2
- `GET /api/dota2/live` - Live DOTA2 matches
- `GET /api/dota2/upcoming` - Upcoming DOTA2 matches
- `GET /api/dota2/past` - Past DOTA2 matches

## Deployment

This server is designed to be deployed on Render.com as a Web Service.

### Render.com Setup:
1. Connect your GitHub repository
2. Set environment variables in Render dashboard
3. Deploy as a Web Service
4. Use the provided URL as your API base

## Features

- ✅ CORS enabled for all origins
- ✅ Error handling and logging
- ✅ PandaScore API integration
- ✅ Support for CS2 and DOTA2
- ✅ Live, upcoming, and past matches
- ✅ 50 matches per request limit
