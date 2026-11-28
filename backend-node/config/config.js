import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const config = {
  PORT: process.env.PORT || 5000,
  JWT_SECRET: process.env.JWT_SECRET || 'healthforecast-secure-production-jwt-key-2026',
  JWT_EXPIRES_IN: '24h',
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/healthforecast',
  LOW_RISK_THRESHOLD: 0.25,
  HIGH_RISK_THRESHOLD: 0.55,
  DATASET_PATH: path.resolve(__dirname, '../../data/diabetic_data.csv'),
};
