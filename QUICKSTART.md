# Quick Start Guide

## 🚀 Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Server**
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

3. **Test the API**

   The server will start on `http://localhost:3000`

   **Health Check:**
   ```bash
   curl http://localhost:3000/health
   ```

   **Check Loan Eligibility:**
   ```bash
   curl -X POST http://localhost:3000/api/loan-eligibility \
     -H "Content-Type: application/json" \
     -d '{
       "nationalId": "63-1234567-A-12",
       "loanAmount": 10000,
       "termMonths": 12
     }'
   ```

## 📝 Test Cases

### Eligible Applicants
- **Tendai Moyo**: `63-1234567-A-12` - $10,000 loan ✅
- **Rutendo Chiwenga**: `89-2345678-B-23` - $15,000 loan ✅
- **Tafadzwa Nkomo**: `95-3456789-C-34` - Any loan ✅

### Declined Applicants
- **Kudzai Mutasa**: `87-4567890-D-45` - Low credit score & defaults ❌
- **Nyasha Mugabe**: `91-5678901-E-56` - Maximum active loans ❌
- **Panashe Marufu**: `93-7890123-G-78` - Exceeds maximum loans ❌

## 🌐 API Endpoints

- `GET /health` - Health check
- `POST /api/loan-eligibility` - Check loan eligibility
- `GET /api/salary-verification/:nationalId` - Mock salary verification
- `GET /api/credit-bureau/:nationalId` - Mock credit bureau report

See `README.md` for full documentation.

