import type { ApplicantFinancialData, ExistingCredit } from "./schemas";

export const getMockApplicantData = (
  overrides?: Partial<ApplicantFinancialData>
): ApplicantFinancialData => {
  const existingDebts: ExistingCredit[] = [
    {
      type: "loan",
      balance: 150000,
      monthlyPayment: 25000,
      status: "mostly_on_time",
    },
    {
      type: "credit_card",
      balance: 45000,
      monthlyPayment: 15000,
      status: "always_on_time",
    },
  ];

  return {
    email: "adeyemi.oluwaseun@example.com",
    monthlyIncome: 450000,
    monthlyExpenses: 120000,
    existingDebts,
    employmentStatus: "employed",
    employmentTenure: "3_to_5_years",
    employerName: "First Bank of Nigeria Plc",
    bankAccountAgeMonths: 36,
    hasBvn: true,
    savingsBalance: 900000,
    ...overrides,
  };
};

export const MOCK_APPLICANTS: ApplicantFinancialData[] = [
  getMockApplicantData({
    email: "adeyemi.oluwaseun@example.com",
    monthlyIncome: 450000,
    employerName: "First Bank of Nigeria Plc",
  }),
  getMockApplicantData({
    email: "chioma.ikechukwu@example.com",
    monthlyIncome: 280000,
    monthlyExpenses: 95000,
    existingDebts: [
      {
        type: "loan",
        balance: 200000,
        monthlyPayment: 35000,
        status: "occasional_late",
      },
    ],
    employmentStatus: "contract",
    employmentTenure: "6_to_12_months",
    employerName: "MTN Nigeria",
    bankAccountAgeMonths: 18,
    hasBvn: true,
    savingsBalance: 150000,
  }),
  getMockApplicantData({
    email: "ibrahim.musa@example.com",
    monthlyIncome: 620000,
    monthlyExpenses: 180000,
    existingDebts: [],
    employmentStatus: "employed",
    employmentTenure: "over_5_years",
    employerName: "Nigerian National Petroleum Corporation",
    bankAccountAgeMonths: 60,
    hasBvn: true,
    savingsBalance: 2500000,
  }),
];
