import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { loanEligibilityRouter } from './routes/loanEligibility.js';
import { salaryVerificationRouter } from './routes/salaryVerification.js';
import { creditBureauRouter } from './routes/creditBureau.js';
import { errorHandler } from './middleware/errorHandler.js';
import { logger } from './utils/logger.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.path}`, { 
    ip: req.ip,
    body: req.body 
  });
  next();
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    service: 'Loan Eligibility API'
  });
});

// API Routes
app.use('/api/loan-eligibility', loanEligibilityRouter);
app.use('/api/salary-verification', salaryVerificationRouter);
app.use('/api/credit-bureau', creditBureauRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Not Found',
    message: `Route ${req.method} ${req.path} not found`
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  logger.info(`🚀 Server running on port ${PORT}`);
  logger.info(`📋 Health check: http://localhost:${PORT}/health`);
  logger.info(`💳 Loan Eligibility API: http://localhost:${PORT}/api/loan-eligibility`);
});

export default app;

