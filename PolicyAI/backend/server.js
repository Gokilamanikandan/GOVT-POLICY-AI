require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const uploadRoutes = require('./routes/upload');
const summarizeRoutes = require('./routes/summarize');
const chatRoutes = require('./routes/chat');
const translateRoutes = require('./routes/translate');
const eligibilityRoutes = require('./routes/eligibility');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// Ensure uploads dir exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

// CORS - allow the configured frontend origin(s)
const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map(s => s.trim());
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    callback(new Error('Not allowed by CORS'));
  }
}));

app.use(express.json({ limit: '2mb' }));

app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'PolicyAI backend', time: new Date().toISOString() });
});
app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.use('/upload', uploadRoutes);
app.use('/summarize', summarizeRoutes);
app.use('/chat', chatRoutes);
app.use('/translate', translateRoutes);
app.use('/eligibility', eligibilityRoutes);

app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`PolicyAI backend running on http://localhost:${PORT}`);
});
