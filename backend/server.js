// VisionAI™ - Local Development Server
// Author: Tanishka Raj
// Serves the frontend as a static site on http://localhost:8080

const express = require('express');
const path = require('path');

const app = express();
const PORT = 8080;

// Serve static files from the frontend directory
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// Fallback: serve index.html for all routes (SPA support)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
});

app.listen(PORT, () => {
  console.log('');
  console.log('  ✅  VisionAI™ Server running!');
  console.log(`  🌐  Open your browser at: http://localhost:${PORT}`);
  console.log('  👩‍💻  Project by: Tanishka Raj');
  console.log('');
});
