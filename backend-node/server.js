import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { config } from './config/config.js';
import { connectDB } from './database/db.js';
import { seedDatabase } from './seeds/seedData.js';

import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import patientRoutes from './routes/patientRoutes.js';
import predictionRoutes from './routes/predictionRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';
import clinicalRoutes from './routes/clinicalRoutes.js';
import datasetRoutes from './routes/datasetRoutes.js';
import reportRoutes from './routes/reportRoutes.js';
import auditRoutes from './routes/auditRoutes.js';

const app = express();

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));

app.get('/health', (req, res) => {
  res.json({
    status: 'HEALTHY',
    system: 'HealthForecast AI Backend',
    technology: 'Node.js + Express + MongoDB',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'HEALTHY',
    system: 'HealthForecast AI Backend',
    technology: 'Node.js + Express + MongoDB',
    timestamp: new Date().toISOString()
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/predictions', predictionRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api', clinicalRoutes);
app.use('/api/datasets', datasetRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api', auditRoutes);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendDist = path.resolve(__dirname, '../frontend/dist');

// Serve compiled React frontend assets
app.use(express.static(frontendDist));

// SPA Client-Side Routing Fallback
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api') || req.path === '/health') {
    return next();
  }
  const indexPath = path.join(frontendDist, 'index.html');
  res.sendFile(indexPath, (err) => {
    if (err) {
      res.json({
        message: 'HealthForecast AI – Hospital Readmission Prediction & Patient Risk Intelligence API',
        version: '1.0.0',
        documentation: '/api/health'
      });
    }
  });
});

app.use((err, req, res, next) => {
  console.error('[API Error]:', err.stack);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error'
  });
});

export const startServer = async (port = config.PORT) => {
  await connectDB();
  await seedDatabase();

  return new Promise((resolve) => {
    const server = app.listen(port, () => {
      console.log(`=======================================================`);
      console.log(` HealthForecast AI Node Backend running on port ${port}`);
      console.log(` Health Endpoint: http://localhost:${port}/health`);
      console.log(` API Endpoint:    http://localhost:${port}/api`);
      console.log(`=======================================================`);
      resolve(server);
    });
  });
};

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename)) {
  startServer();
}

export default app;
