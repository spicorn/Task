import { logger } from '../utils/logger.js';

// Mock database of Zimbabwean applicants with realistic salary data
const MOCK_SALARY_DATABASE = {
  '63-1234567-A-12': { // Format: YY-XXXXXXX-X-XX (Zimbabwean ID format)
    nationalId: '63-1234567-A-12',
    name: 'Tendai Moyo',
    monthlySalary: 8500,
    currency: 'USD',
    employmentStatus: 'employed',
    employer: 'Econet Wireless Zimbabwe',
    employmentStartDate: '2020-03-15'
  },
  '89-2345678-B-23': {
    nationalId: '89-2345678-B-23',
    name: 'Rutendo Chiwenga',
    monthlySalary: 12000,
    currency: 'USD',
    employmentStatus: 'employed',
    employer: 'CBZ Bank',
    employmentStartDate: '2018-07-20'
  },
  '95-3456789-C-34': {
    nationalId: '95-3456789-C-34',
    name: 'Tafadzwa Nkomo',
    monthlySalary: 6500,
    currency: 'USD',
    employmentStatus: 'employed',
    employer: 'Delta Corporation',
    employmentStartDate: '2021-11-10'
  },
  '87-4567890-D-45': {
    nationalId: '87-4567890-D-45',
    name: 'Kudzai Mutasa',
    monthlySalary: 15000,
    currency: 'USD',
    employmentStatus: 'employed',
    employer: 'Zimbabwe Revenue Authority',
    employmentStartDate: '2019-05-08'
  },
  '91-5678901-E-56': {
    nationalId: '91-5678901-E-56',
    name: 'Nyasha Mugabe',
    monthlySalary: 5500,
    currency: 'USD',
    employmentStatus: 'employed',
    employer: 'OK Zimbabwe',
    employmentStartDate: '2022-02-14'
  },
  '85-6789012-F-67': {
    nationalId: '85-6789012-F-67',
    name: 'Farai Sibanda',
    monthlySalary: 18000,
    currency: 'USD',
    employmentStatus: 'employed',
    employer: 'Standard Chartered Bank Zimbabwe',
    employmentStartDate: '2017-09-22'
  },
  '93-7890123-G-78': {
    nationalId: '93-7890123-G-78',
    name: 'Panashe Marufu',
    monthlySalary: 7200,
    currency: 'USD',
    employmentStatus: 'employed',
    employer: 'Telecel Zimbabwe',
    employmentStartDate: '2020-12-05'
  },
  '88-8901234-H-89': {
    nationalId: '88-8901234-H-89',
    name: 'Tawanda Chidzonga',
    monthlySalary: 4800,
    currency: 'USD',
    employmentStatus: 'employed',
    employer: 'Innscor Africa',
    employmentStartDate: '2023-01-18'
  }
};

// Simulate network delay and potential failures
const simulateNetworkDelay = () => {
  const delay = Math.random() * 200 + 50; // 50-250ms
  return new Promise(resolve => setTimeout(resolve, delay));
};

const simulateServiceFailure = () => {
  // 5% chance of service failure
  return Math.random() < 0.05;
};

/**
 * Verify salary information for a given national ID
 * @param {string} nationalId - Zimbabwean national ID
 * @returns {Promise<Object>} Salary verification result
 */
export const verifySalary = async (nationalId) => {
  await simulateNetworkDelay();

  // Simulate service failure
  if (simulateServiceFailure()) {
    logger.warn('Salary Verification Service failure simulated', { nationalId });
    throw new Error('Salary Verification Service temporarily unavailable');
  }

  const applicant = MOCK_SALARY_DATABASE[nationalId];

  if (!applicant) {
    logger.info('Salary verification: Applicant not found', { nationalId });
    return {
      found: false,
      nationalId,
      message: 'No salary information found for this national ID'
    };
  }

  logger.info('Salary verification successful', { 
    nationalId, 
    monthlySalary: applicant.monthlySalary 
  });

  return {
    found: true,
    nationalId: applicant.nationalId,
    name: applicant.name,
    monthlySalary: applicant.monthlySalary,
    currency: applicant.currency,
    employmentStatus: applicant.employmentStatus,
    employer: applicant.employer,
    employmentStartDate: applicant.employmentStartDate,
    verifiedAt: new Date().toISOString()
  };
};

