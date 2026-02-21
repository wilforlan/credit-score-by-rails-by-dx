# CreditScore NG

An AI-powered credit scoring application for employed persons in Nigeria. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Admin Portal**: Collect applicant financial data (income, expenses, employment, banking) and generate credit scores
- **Transparent Scoring**: Public scoring rules page explaining each factor in plain language
- **Nigerian Credit Rules**: Scoring aligned with Nigerian financial practices (Credit Reporting Act 2017, DTI ratios, BVN, employment tenure)
- **In-Memory Database**: No external database required for development
- **Light Theme**: Clean, accessible UI with Tailwind CSS

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
  app/              # Next.js App Router pages
  components/       # Reusable UI components
  lib/              # Schemas, database, scoring engine
```

## Scoring Factors

1. **Debt-to-Income Ratio** (up to 200 pts) - Prefer under 36%
2. **Employment Stability** (up to 150 pts) - Tenure with current employer
3. **Employment Type** (up to 80 pts) - Permanent vs contract
4. **Payment History** (up to 200 pts) - Track record of on-time payments
5. **Banking Relationship** (up to 100 pts) - BVN and account age
6. **Savings Buffer** (up to 120 pts) - Emergency fund relative to income

Score range: 300 (Poor) to 850 (Excellent).

## API Routes

- `POST /api/applicants` - Create applicant and run credit score
- `GET /api/applicants` - List all applicants with scores
- `GET /api/applicants/[id]` - Get applicant detail and score breakdown
- `POST /api/seed` - Load sample mock data
