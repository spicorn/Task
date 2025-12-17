import express from 'express';
import { body } from 'express-validator';
import { checkLoanEligibility } from '../services/loanEligibilityService.js';
import { validate } from '../middleware/validation.js';
import { logger } from '../utils/logger.js';

const router = express.Router();

// Validation rules for loan eligibility request
const loanEligibilityValidation = [
  body('nationalId')
    .trim()
    .notEmpty()
    .withMessage('National ID is required')
    .matches(/^\d{2}-\d{7}-[A-Z]-\d{2}$/)
    .withMessage('National ID must be in format: YY-XXXXXXX-X-XX (e.g., 63-1234567-A-12)'),
  body('loanAmount')
    .isFloat({ min: 100, max: 1000000 })
    .withMessage('Loan amount must be between $100 and $1,000,000')
    .toFloat(),
  body('termMonths')
    .isInt({ min: 1, max: 120 })
    .withMessage('Loan term must be between 1 and 120 months')
    .toInt()
];

/**
 * POST /api/loan-eligibility
 * Check loan eligibility for an applicant
 */
router.post('/', loanEligibilityValidation, validate, async (req, res, next) => {
  try {
    const { nationalId, loanAmount, termMonths } = req.body;

    const result = await checkLoanEligibility(nationalId, loanAmount, termMonths);

    const statusCode = result.eligible ? 200 : 200; // Always 200, eligibility is in response body
    
    res.status(statusCode).json({
      success: true,
      data: result
    });

  } catch (error) {
    next(error);
  }
});

export { router as loanEligibilityRouter };

