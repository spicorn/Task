# Loan Eligibility API

A robust, production-ready Loan Eligibility API built for DRS Capital Zimbabwe. This API evaluates loan applications by verifying salary information and credit history through integrated mock services.

## 🏗️ Architecture

This API follows a clean, modular architecture with separation of concerns:

- **Routes**: HTTP endpoint handlers with validation
- **Services**: Business logic and external service integrations
- **Middleware**: Error handling, validation, and logging
- **Utils**: Shared utilities (logging, etc.)

## 🚀 Features

- ✅ Loan eligibility assessment based on multiple criteria
- ✅ Integration with mock Salary Verification API
- ✅ Integration with mock Credit Bureau API
- ✅ Comprehensive validation and error handling
- ✅ Structured logging with Winston
- ✅ Realistic Zimbabwean names and ID formats
- ✅ Simulated network delays and service failures
- ✅ RESTful API design

## 📋 Business Rules

The API evaluates loan applications based on the following rules:

1. **Salary Requirement**: Monthly salary must be at least 3x the monthly repayment amount
2. **Credit Score**: Must be 600 or above
3. **Active Defaults**: No active defaults allowed
4. **Active Loans**: Maximum of 3 active loans

If any rule is violated, the application is declined with specific reasons.

## 🛠️ Tech Stack

- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js
- **Validation**: express-validator
- **Logging**: Winston
- **CORS**: Enabled for cross-origin requests

## 📦 Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
```

## 🏃 Running Locally

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The API will be available at `http://localhost:3000`

## 📡 API Endpoints

### 1. Health Check
```
GET /health
```

### 2. Check Loan Eligibility
```
POST /api/loan-eligibility
Content-Type: application/json

{
  "nationalId": "63-1234567-A-12",
  "loanAmount": 10000,
  "termMonths": 12
}
```

**Response (Approved):**
```json
{
  "success": true,
  "data": {
    "eligible": true,
    "nationalId": "63-1234567-A-12",
    "loanAmount": 10000,
    "termMonths": 12,
    "reasons": [],
    "message": "Loan application approved",
    "details": {
      "monthlyRepayment": 888.49,
      "requiredMonthlySalary": 2665.47,
      "applicantMonthlySalary": 8500,
      "creditScore": 720,
      "activeLoans": 1,
      "activeDefaults": 0
    }
  }
}
```

**Response (Declined):**
```json
{
  "success": true,
  "data": {
    "eligible": false,
    "nationalId": "87-4567890-D-45",
    "loanAmount": 10000,
    "termMonths": 12,
    "reasons": [
      "Credit score too low. Required: 600, Current: 590",
      "Active defaults found. Count: 1"
    ],
    "message": "Loan application declined",
    "details": {
      "monthlyRepayment": 888.49,
      "requiredMonthlySalary": 2665.47,
      "applicantMonthlySalary": 15000,
      "creditScore": 590,
      "activeLoans": 1,
      "activeDefaults": 1
    }
  }
}
```

### 3. Salary Verification (Mock Service)
```
GET /api/salary-verification/:nationalId
```

### 4. Credit Bureau Report (Mock Service)
```
GET /api/credit-bureau/:nationalId
```

## 🧪 Test Cases

### Test Applicants (Zimbabwean Names)

1. **Tendai Moyo** (`63-1234567-A-12`)
   - Salary: $8,500/month
   - Credit Score: 720
   - Active Loans: 1
   - Status: ✅ Eligible

2. **Rutendo Chiwenga** (`89-2345678-B-23`)
   - Salary: $12,000/month
   - Credit Score: 680
   - Active Loans: 2
   - Status: ✅ Eligible

3. **Tafadzwa Nkomo** (`95-3456789-C-34`)
   - Salary: $6,500/month
   - Credit Score: 750
   - Active Loans: 0
   - Status: ✅ Eligible

4. **Kudzai Mutasa** (`87-4567890-D-45`)
   - Salary: $15,000/month
   - Credit Score: 590
   - Active Loans: 1
   - Active Defaults: 1
   - Status: ❌ Declined (low credit score, active defaults)

5. **Nyasha Mugabe** (`91-5678901-E-56`)
   - Salary: $5,500/month
   - Credit Score: 650
   - Active Loans: 3
   - Status: ❌ Declined (at maximum active loans)

6. **Farai Sibanda** (`85-6789012-F-67`)
   - Salary: $18,000/month
   - Credit Score: 780
   - Active Loans: 2
   - Status: ✅ Eligible

7. **Panashe Marufu** (`93-7890123-G-78`)
   - Salary: $7,200/month
   - Credit Score: 620
   - Active Loans: 4
   - Status: ❌ Declined (exceeds maximum active loans)

8. **Tawanda Chidzonga** (`88-8901234-H-89`)
   - Salary: $4,800/month
   - Credit Score: 710
   - Active Loans: 1
   - Status: ✅ Eligible (for smaller loans)

## 📝 Example Requests

### Using cURL

```bash
# Check eligibility
curl -X POST http://localhost:3000/api/loan-eligibility \
  -H "Content-Type: application/json" \
  -d '{
    "nationalId": "63-1234567-A-12",
    "loanAmount": 10000,
    "termMonths": 12
  }'

# Verify salary
curl http://localhost:3000/api/salary-verification/63-1234567-A-12

# Get credit report
curl http://localhost:3000/api/credit-bureau/63-1234567-A-12
```

### Using JavaScript (Fetch)

```javascript
const response = await fetch('http://localhost:3000/api/loan-eligibility', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    nationalId: '63-1234567-A-12',
    loanAmount: 10000,
    termMonths: 12
  })
});

const result = await response.json();
console.log(result);
```

## ☁️ Deployment

### Recommended Platforms

1. **Railway** (Recommended for quick deployment)
   - Connect GitHub repo
   - Set `PORT` environment variable
   - Deploy automatically

2. **Render**
   - Create new Web Service
   - Connect repository
   - Build command: `npm install`
   - Start command: `npm start`

3. **Heroku**
   - Create Procfile: `web: node server/index.js`
   - Deploy via Git

4. **AWS Elastic Beanstalk / EC2**
   - Traditional deployment option
   - Requires more configuration

### Environment Variables

Set the following in your deployment platform:

```env
PORT=3000
NODE_ENV=production
LOG_LEVEL=info
```

## 🔒 Error Handling

The API handles various error scenarios:

- **Validation Errors**: Returns 400 with detailed validation messages
- **External Service Failures**: Returns 502 with service identification
- **Not Found**: Returns 404 for missing resources
- **Internal Errors**: Returns 500 with error details (detailed in development, generic in production)

## 📊 Logging

Structured logging is implemented using Winston:

- Request/response logging
- Error tracking with stack traces
- Service call logging
- Eligibility decision logging

Logs are output to console and can be configured to write to files in production.

## 🎯 Improvements for Production

Given more time, I would implement:

1. **Database Integration**
   - Replace mock data with PostgreSQL/MongoDB
   - Implement proper data persistence
   - Add database migrations

2. **Authentication & Authorization**
   - JWT-based authentication
   - API key management
   - Role-based access control

3. **Rate Limiting**
   - Prevent abuse with rate limiting middleware
   - Per-IP and per-API-key limits

4. **Caching**
   - Redis for caching credit reports and salary data
   - Reduce external service calls
   - Improve response times

5. **Testing**
   - Unit tests for services
   - Integration tests for API endpoints
   - Load testing with realistic scenarios

6. **Monitoring & Observability**
   - APM integration (e.g., New Relic, Datadog)
   - Health check endpoints with detailed metrics
   - Alerting for service failures

7. **API Documentation**
   - OpenAPI/Swagger documentation
   - Interactive API explorer
   - Postman collection

8. **Security Enhancements**
   - Input sanitization
   - SQL injection prevention
   - XSS protection
   - HTTPS enforcement

9. **Performance Optimization**
   - Connection pooling for external services
   - Request batching where applicable
   - Async processing for heavy operations

10. **Compliance**
    - GDPR compliance for data handling
    - Audit logging
    - Data retention policies

## 📄 License

This project is created for technical assessment purposes.

## 👤 Author

Built for DRS Capital Zimbabwe Technical Assessment

---

**Live API URL**: [Deploy to your preferred platform and update this]

**GitHub Repository**: [Your repository URL]
