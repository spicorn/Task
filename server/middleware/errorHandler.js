import { logger } from '../utils/logger.js';

export const errorHandler = (err, req, res, next) => {
  logger.error('Error occurred:', {
    error: err.message || err,
    stack: err.stack,
    path: req.path,
    method: req.method,
    type: err.type
  });

  // Validation errors from express-validator
  if (err.type === 'validation') {
    return res.status(400).json({
      error: 'Validation Error',
      message: err.message || 'Validation failed',
      details: err.errors
    });
  }

  // External service errors (can be Error instance or plain object)
  if (err.type === 'external_service') {
    return res.status(502).json({
      error: 'External Service Error',
      message: err.message || 'External service unavailable',
      service: err.service
    });
  }

  // Internal errors
  if (err.type === 'internal_error') {
    return res.status(500).json({
      error: 'Internal Server Error',
      message: err.message || 'An unexpected error occurred'
    });
  }

  // Default error response
  const statusCode = err.statusCode || 500;
  const message = process.env.NODE_ENV === 'production' 
    ? 'Internal Server Error' 
    : (err.message || 'An error occurred');

  res.status(statusCode).json({
    error: err.name || 'Error',
    message: message,
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack })
  });
};

