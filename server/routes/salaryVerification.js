import express from 'express';
import { param } from 'express-validator';
import { verifySalary } from '../services/salaryVerificationService.js';
import { validate } from '../middleware/validation.js';

const router = express.Router();

// Validation for national ID parameter
const nationalIdValidation = [
  param('nationalId')
    .trim()
    .matches(/^\d{2}-\d{7}-[A-Z]-\d{2}$/)
    .withMessage('National ID must be in format: YY-XXXXXXX-X-XX')
];

/**
 * GET /api/salary-verification/:nationalId
 * Mock endpoint to verify salary information
 */
router.get('/:nationalId', nationalIdValidation, validate, async (req, res, next) => {
  try {
    const { nationalId } = req.params;
    const result = await verifySalary(nationalId);
    
    const statusCode = result.found ? 200 : 404;
    res.status(statusCode).json({
      success: result.found,
      data: result
    });

  } catch (error) {
    next(error);
  }
});

export { router as salaryVerificationRouter };

