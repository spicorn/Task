import { logger } from '../utils/logger.js';

// Mock database of credit information for Zimbabwean applicants
const MOCK_CREDIT_DATABASE = {
  '63-1234567-A-12': {
    nationalId: '63-1234567-A-12',
    name: 'Tendai Moyo',
    creditScore: 720,
    activeLoans: 1,
    activeDefaults: 0,
    totalDebt: 3500,
    lastPaymentDate: '2024-01-15',
    creditHistory: [
      { date: '2023-06-10', type: 'loan_payment', amount: 500, status: 'completed' },
      { date: '2023-12-15', type: 'loan_payment', amount: 500, status: 'completed' }
    ]
  },
  '89-2345678-B-23': {
    nationalId: '89-2345678-B-23',
    name: 'Rutendo Chiwenga',
    creditScore: 680,
    activeLoans: 2,
    activeDefaults: 0,
    totalDebt: 12000,
    lastPaymentDate: '2024-01-20',
    creditHistory: [
      { date: '2023-08-05', type: 'loan_payment', amount: 800, status: 'completed' },
      { date: '2024-01-20', type: 'loan_payment', amount: 800, status: 'completed' }
    ]
  },
  '95-3456789-C-34': {
    nationalId: '95-3456789-C-34',
    name: 'Tafadzwa Nkomo',
    creditScore: 750,
    activeLoans: 0,
    activeDefaults: 0,
    totalDebt: 0,
    lastPaymentDate: null,
    creditHistory: []
  },
  '87-4567890-D-45': {
    nationalId: '87-4567890-D-45',
    name: 'Kudzai Mutasa',
    creditScore: 590, // Below threshold
    activeLoans: 1,
    activeDefaults: 1, // Has active default
    totalDebt: 8500,
    lastPaymentDate: '2023-11-10',
    creditHistory: [
      { date: '2023-11-10', type: 'default', amount: 2500, status: 'defaulted' }
    ]
  },
  '91-5678901-E-56': {
    nationalId: '91-5678901-E-56',
    name: 'Nyasha Mugabe',
    creditScore: 650,
    activeLoans: 3, // At maximum
    activeDefaults: 0,
    totalDebt: 15000,
    lastPaymentDate: '2024-01-18',
    creditHistory: [
      { date: '2024-01-18', type: 'loan_payment', amount: 600, status: 'completed' }
    ]
  },
  '85-6789012-F-67': {
    nationalId: '85-6789012-F-67',
    name: 'Farai Sibanda',
    creditScore: 780,
    activeLoans: 2,
    activeDefaults: 0,
    totalDebt: 22000,
    lastPaymentDate: '2024-01-22',
    creditHistory: [
      { date: '2024-01-22', type: 'loan_payment', amount: 1200, status: 'completed' }
    ]
  },
  '93-7890123-G-78': {
    nationalId: '93-7890123-G-78',
    name: 'Panashe Marufu',
    creditScore: 620,
    activeLoans: 4, // Exceeds maximum
    activeDefaults: 0,
    totalDebt: 18000,
    lastPaymentDate: '2024-01-12',
    creditHistory: [
      { date: '2024-01-12', type: 'loan_payment', amount: 900, status: 'completed' }
    ]
  },
  '88-8901234-H-89': {
    nationalId: '88-8901234-H-89',
    name: 'Tawanda Chidzonga',
    creditScore: 710,
    activeLoans: 1,
    activeDefaults: 0,
    totalDebt: 4200,
    lastPaymentDate: '2024-01-25',
    creditHistory: [
      { date: '2024-01-25', type: 'loan_payment', amount: 350, status: 'completed' }
    ]
  }
};

// Simulate network delay and potential failures
const simulateNetworkDelay = () => {
  const delay = Math.random() * 300 + 100; // 100-400ms
  return new Promise(resolve => setTimeout(resolve, delay));
};

const simulateServiceFailure = () => {
  // 5% chance of service failure
  return Math.random() < 0.05;
};

/**
 * Retrieve credit information for a given national ID
 * @param {string} nationalId - Zimbabwean national ID
 * @returns {Promise<Object>} Credit bureau report
 */
export const getCreditReport = async (nationalId) => {
  await simulateNetworkDelay();

  // Simulate service failure
  if (simulateServiceFailure()) {
    logger.warn('Credit Bureau Service failure simulated', { nationalId });
    throw new Error('Credit Bureau Service temporarily unavailable');
  }

  const creditInfo = MOCK_CREDIT_DATABASE[nationalId];

  if (!creditInfo) {
    logger.info('Credit report: Applicant not found', { nationalId });
    return {
      found: false,
      nationalId,
      message: 'No credit information found for this national ID'
    };
  }

  logger.info('Credit report retrieved successfully', { 
    nationalId, 
    creditScore: creditInfo.creditScore,
    activeLoans: creditInfo.activeLoans,
    activeDefaults: creditInfo.activeDefaults
  });

  return {
    found: true,
    nationalId: creditInfo.nationalId,
    name: creditInfo.name,
    creditScore: creditInfo.creditScore,
    activeLoans: creditInfo.activeLoans,
    activeDefaults: creditInfo.activeDefaults,
    totalDebt: creditInfo.totalDebt,
    lastPaymentDate: creditInfo.lastPaymentDate,
    creditHistory: creditInfo.creditHistory,
    reportDate: new Date().toISOString()
  };
};

