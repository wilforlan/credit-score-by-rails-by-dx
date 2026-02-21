export const SCORING_RULES = {
  scoreRange: { min: 300, max: 850 },
  grades: [
    { range: [300, 579], label: "Poor", description: "High risk" },
    { range: [580, 669], label: "Fair", description: "Moderate risk" },
    { range: [670, 739], label: "Good", description: "Acceptable risk" },
    { range: [740, 799], label: "Very Good", description: "Low risk" },
    { range: [800, 850], label: "Excellent", description: "Minimal risk" },
  ],
  factors: [
    {
      id: "debt_to_income",
      name: "Debt-to-Income Ratio",
      maxPoints: 200,
      laymanDescription:
        "How much of your monthly income goes toward paying debts. Lenders prefer when less than 36% of your income is used for debt payments.",
      thresholds: [
        { max: 0.2, points: 200 },
        { max: 0.3, points: 170 },
        { max: 0.36, points: 140 },
        { max: 0.43, points: 100 },
        { max: 0.5, points: 50 },
        { max: 1, points: 0 },
      ],
    },
    {
      id: "employment_stability",
      name: "Employment Stability",
      maxPoints: 150,
      laymanDescription:
        "How long you have been with your current employer. Longer tenure shows job stability and reliable income.",
      tenureMapping: {
        over_5_years: 150,
        "3_to_5_years": 130,
        "1_to_3_years": 100,
        "6_to_12_months": 60,
        less_than_6_months: 20,
      },
    },
    {
      id: "employment_type",
      name: "Employment Type",
      maxPoints: 80,
      laymanDescription:
        "Permanent employment is viewed more favourably than contract or probation roles.",
      statusMapping: {
        employed: 80,
        self_employed: 60,
        contract: 45,
        probation: 25,
      },
    },
    {
      id: "payment_history",
      name: "Payment History",
      maxPoints: 200,
      laymanDescription:
        "Your track record of paying bills and loans on time. Consistent on-time payments build trust with lenders.",
      historyMapping: {
        always_on_time: 200,
        mostly_on_time: 150,
        occasional_late: 80,
        no_history: 40,
      },
    },
    {
      id: "bank_relationship",
      name: "Banking Relationship",
      maxPoints: 100,
      laymanDescription:
        "Having a BVN and an established bank account shows you are part of the formal financial system.",
      bvnPoints: 50,
      accountAgeThresholds: [
        { months: 24, points: 50 },
        { months: 12, points: 35 },
        { months: 6, points: 20 },
        { months: 0, points: 0 },
      ],
    },
    {
      id: "savings_buffer",
      name: "Savings Buffer",
      maxPoints: 120,
      laymanDescription:
        "Having savings shows you can handle unexpected expenses and are less likely to default.",
      thresholds: [
        { minMonthsIncome: 6, points: 120 },
        { minMonthsIncome: 3, points: 80 },
        { minMonthsIncome: 1, points: 40 },
        { minMonthsIncome: 0, points: 0 },
      ],
    },
  ],
} as const;
