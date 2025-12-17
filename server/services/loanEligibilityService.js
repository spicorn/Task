import { verifySalary } from './salaryVerificationService.js';
import { getCreditReport } from './creditBureauService.js';
import { logger } from '../utils/logger.js';

const MINIMUM_CREDIT_SCORE = 600;
const MAXIMUM_ACTIVE_LOANS = 3;
const SALARY_TO_REPAYMENT_RATIO = 3;

/**
 * Calculate monthly repayment amount
 * @param {number} loanAmount - Total loan amount
 * @param {number} termMonths - Loan term in months
 * @param {number} annualInterestRate - Annual interest rate (default 12%)
 * @returns {number} Monthly repayment amount
 */
const calculateMonthlyRepayment = (loanAmount, termMonths, annualInterestRate = 0.12) => {
  const monthlyRate = annualInterestRate / 12;
  if (monthlyRate === 0) {
    return loanAmount / termMonths;
  }
  return loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, termMonths)) / 
         (Math.pow(1 + monthlyRate, termMonths) - 1);
};

/**
 * Check loan eligibility based on business rules
 * @param {string} nationalId - Zimbabwean national ID
 * @param {number} loanAmount - Loan amount requested
 * @param {number} termMonths - Loan term in months
 * @returns {Promise<Object>} Eligibility decision with reasons
 */
export const checkLoanEligibility = async (nationalId, loanAmount, termMonths) => {
  logger.info('Checking loan eligibility', { nationalId, loanAmount, termMonths });

  const eligibilityResult = {
    eligible: false,
    nationalId,
    loanAmount,
    termMonths,
    reasons: [],
    details: {}
  };

  try {
    // Fetch salary information
    let salaryInfo;
    try {
      salaryInfo = await verifySalary(nationalId);
    } catch (error) {
      logger.error('Salary verification service error', { error: error.message, nationalId });
      const serviceError = new Error('Unable to verify salary information. Please try again later.');
      serviceError.type = 'external_service';
      serviceError.service = 'Salary Verification';
      throw serviceError;
    }

    if (!salaryInfo.found) {
      eligibilityResult.reasons.push('Salary information not found');
      eligibilityResult.details.salaryVerification = salaryInfo;
      return eligibilityResult;
    }

    // Fetch credit information
    let creditInfo;
    try {
      creditInfo = await getCreditReport(nationalId);
    } catch (error) {
      logger.error('Credit bureau service error', { error: error.message, nationalId });
      const serviceError = new Error('Unable to retrieve credit information. Please try again later.');
      serviceError.type = 'external_service';
      serviceError.service = 'Credit Bureau';
      throw serviceError;
    }

    if (!creditInfo.found) {
      eligibilityResult.reasons.push('Credit information not found');
      eligibilityResult.details.creditReport = creditInfo;
      return eligibilityResult;
    }

    // Calculate monthly repayment
    const monthlyRepayment = calculateMonthlyRepayment(loanAmount, termMonths);
    const requiredMonthlySalary = monthlyRepayment * SALARY_TO_REPAYMENT_RATIO;

    eligibilityResult.details = {
      monthlyRepayment: Math.round(monthlyRepayment * 100) / 100,
      requiredMonthlySalary: Math.round(requiredMonthlySalary * 100) / 100,
      applicantMonthlySalary: salaryInfo.monthlySalary,
      creditScore: creditInfo.creditScore,
      activeLoans: creditInfo.activeLoans,
      activeDefaults: creditInfo.activeDefaults
    };

    // Rule 1: Monthly salary must be at least 3x the monthly repayment
    if (salaryInfo.monthlySalary < requiredMonthlySalary) {
      eligibilityResult.reasons.push(
        `Insufficient salary. Required: $${requiredMonthlySalary.toFixed(2)}, ` +
        `Current: $${salaryInfo.monthlySalary.toFixed(2)}`
      );
    }

    // Rule 2: Credit score must be 600 or above
    if (creditInfo.creditScore < MINIMUM_CREDIT_SCORE) {
      eligibilityResult.reasons.push(
        `Credit score too low. Required: ${MINIMUM_CREDIT_SCORE}, ` +
        `Current: ${creditInfo.creditScore}`
      );
    }

    // Rule 3: No active defaults
    if (creditInfo.activeDefaults > 0) {
      eligibilityResult.reasons.push(
        `Active defaults found. Count: ${creditInfo.activeDefaults}`
      );
    }

    // Rule 4: Maximum 3 active loans
    if (creditInfo.activeLoans >= MAXIMUM_ACTIVE_LOANS) {
      eligibilityResult.reasons.push(
        `Too many active loans. Maximum allowed: ${MAXIMUM_ACTIVE_LOANS}, ` +
        `Current: ${creditInfo.activeLoans}`
      );
    }

    // If no reasons for rejection, applicant is eligible
    if (eligibilityResult.reasons.length === 0) {
      eligibilityResult.eligible = true;
      eligibilityResult.message = 'Loan application approved';
      logger.info('Loan eligibility approved', { nationalId, loanAmount });
    } else {
      eligibilityResult.message = 'Loan application declined';
      logger.info('Loan eligibility declined', { 
        nationalId, 
        loanAmount, 
        reasons: eligibilityResult.reasons 
      });
    }

    return eligibilityResult;

  } catch (error) {
    // Re-throw external service errors
    if (error.type === 'external_service') {
      throw error;
    }
    
    // Handle unexpected errors
    logger.error('Unexpected error in loan eligibility check', { 
      error: error.message, 
      stack: error.stack,
      nationalId 
    });
    const internalError = new Error('An unexpected error occurred while processing your application');
    internalError.type = 'internal_error';
    throw internalError;
  }
};

