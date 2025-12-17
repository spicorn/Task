// Simple test script to verify the API is working
import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:3000';

async function testAPI() {
  console.log('🧪 Testing Loan Eligibility API...\n');

  // Test 1: Health Check
  try {
    console.log('1. Testing health endpoint...');
    const healthResponse = await fetch(`${BASE_URL}/health`);
    const healthData = await healthResponse.json();
    console.log('✅ Health check:', healthData);
  } catch (error) {
    console.error('❌ Health check failed:', error.message);
    return;
  }

  // Test 2: Eligible Applicant
  try {
    console.log('\n2. Testing eligible applicant (Tendai Moyo)...');
    const eligibleResponse = await fetch(`${BASE_URL}/api/loan-eligibility`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nationalId: '63-1234567-A-12',
        loanAmount: 10000,
        termMonths: 12
      })
    });
    const eligibleData = await eligibleResponse.json();
    console.log('✅ Eligible applicant result:', JSON.stringify(eligibleData, null, 2));
  } catch (error) {
    console.error('❌ Eligible applicant test failed:', error.message);
  }

  // Test 3: Declined Applicant
  try {
    console.log('\n3. Testing declined applicant (Kudzai Mutasa)...');
    const declinedResponse = await fetch(`${BASE_URL}/api/loan-eligibility`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nationalId: '87-4567890-D-45',
        loanAmount: 10000,
        termMonths: 12
      })
    });
    const declinedData = await declinedResponse.json();
    console.log('✅ Declined applicant result:', JSON.stringify(declinedData, null, 2));
  } catch (error) {
    console.error('❌ Declined applicant test failed:', error.message);
  }

  // Test 4: Validation Error
  try {
    console.log('\n4. Testing validation error...');
    const validationResponse = await fetch(`${BASE_URL}/api/loan-eligibility`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nationalId: 'invalid-id',
        loanAmount: 10000,
        termMonths: 12
      })
    });
    const validationData = await validationResponse.json();
    console.log('✅ Validation error result:', JSON.stringify(validationData, null, 2));
  } catch (error) {
    console.error('❌ Validation test failed:', error.message);
  }

  console.log('\n✨ Tests completed!');
}

testAPI().catch(console.error);

