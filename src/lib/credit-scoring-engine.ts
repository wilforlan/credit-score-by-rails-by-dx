import type {
  ApplicantFinancialData,
  ScoredApplicant,
  PaymentHistory,
} from "./schemas";
import { SCORING_RULES } from "./scoring-rules";

type ScoreBreakdownItem = {
  factor: string;
  points: number;
  maxPoints: number;
  description: string;
};

const BASE_SCORE = 300;

function getScoreGrade(score: number): ScoredApplicant["scoreGrade"] {
  if (score >= 800) return "excellent";
  if (score >= 740) return "very_good";
  if (score >= 670) return "good";
  if (score >= 580) return "fair";
  return "poor";
}

function calculateDebtToIncomePoints(
  data: ApplicantFinancialData
): ScoreBreakdownItem {
  const totalDebtPayments = data.existingDebts.reduce(
    (sum, d) => sum + d.monthlyPayment,
    0
  );
  const dti =
    data.monthlyIncome > 0
      ? (totalDebtPayments + data.monthlyExpenses) / data.monthlyIncome
      : 1;

  const factor = SCORING_RULES.factors.find((f) => f.id === "debt_to_income");
  const threshold = factor?.thresholds.find((t) => dti <= t.max) ?? {
    points: 0,
  };

  return {
    factor: factor?.name ?? "Debt-to-Income Ratio",
    points: threshold.points,
    maxPoints: factor?.maxPoints ?? 200,
    description: factor?.laymanDescription ?? "",
  };
}

const EMPLOYMENT_TENURE_POINTS: Record<string, number> = {
  over_5_years: 150,
  "3_to_5_years": 130,
  "1_to_3_years": 100,
  "6_to_12_months": 60,
  less_than_6_months: 20,
};

function calculateEmploymentStabilityPoints(
  data: ApplicantFinancialData
): ScoreBreakdownItem {
  const factor = SCORING_RULES.factors.find(
    (f) => f.id === "employment_stability"
  );
  const points = EMPLOYMENT_TENURE_POINTS[data.employmentTenure] ?? 0;

  return {
    factor: factor?.name ?? "Employment Stability",
    points,
    maxPoints: factor?.maxPoints ?? 150,
    description: factor?.laymanDescription ?? "",
  };
}

const EMPLOYMENT_STATUS_POINTS: Record<string, number> = {
  employed: 80,
  self_employed: 60,
  contract: 45,
  probation: 25,
};

function calculateEmploymentTypePoints(
  data: ApplicantFinancialData
): ScoreBreakdownItem {
  const factor = SCORING_RULES.factors.find(
    (f) => f.id === "employment_type"
  );
  const points = EMPLOYMENT_STATUS_POINTS[data.employmentStatus] ?? 0;

  return {
    factor: factor?.name ?? "Employment Type",
    points,
    maxPoints: factor?.maxPoints ?? 80,
    description: factor?.laymanDescription ?? "",
  };
}

function getWorstPaymentHistory(
  data: ApplicantFinancialData
): PaymentHistory {
  if (data.existingDebts.length === 0) return "no_history";

  const order: PaymentHistory[] = [
    "always_on_time",
    "mostly_on_time",
    "occasional_late",
    "no_history",
  ];
  const worstIndex = Math.min(
    ...data.existingDebts.map((d) => order.indexOf(d.status))
  );
  return order[worstIndex];
}

const PAYMENT_HISTORY_POINTS: Record<string, number> = {
  always_on_time: 200,
  mostly_on_time: 150,
  occasional_late: 80,
  no_history: 40,
};

function calculatePaymentHistoryPoints(
  data: ApplicantFinancialData
): ScoreBreakdownItem {
  const factor = SCORING_RULES.factors.find(
    (f) => f.id === "payment_history"
  );
  const history = getWorstPaymentHistory(data);
  const points = PAYMENT_HISTORY_POINTS[history] ?? 0;

  return {
    factor: factor?.name ?? "Payment History",
    points,
    maxPoints: factor?.maxPoints ?? 200,
    description: factor?.laymanDescription ?? "",
  };
}

function calculateBankRelationshipPoints(
  data: ApplicantFinancialData
): ScoreBreakdownItem {
  const factor = SCORING_RULES.factors.find(
    (f) => f.id === "bank_relationship"
  );
  let points = 0;

  if (data.hasBvn) {
    points += factor?.bvnPoints ?? 50;
  }

  const ageThreshold = factor?.accountAgeThresholds.find(
    (t) => data.bankAccountAgeMonths >= t.months
  );
  points += ageThreshold?.points ?? 0;

  return {
    factor: factor?.name ?? "Banking Relationship",
    points,
    maxPoints: factor?.maxPoints ?? 100,
    description: factor?.laymanDescription ?? "",
  };
}

function calculateSavingsBufferPoints(
  data: ApplicantFinancialData
): ScoreBreakdownItem {
  const factor = SCORING_RULES.factors.find(
    (f) => f.id === "savings_buffer"
  );
  const savings = data.savingsBalance ?? 0;
  const monthsOfIncome =
    data.monthlyIncome > 0 ? savings / data.monthlyIncome : 0;

  const threshold = factor?.thresholds.find(
    (t) => monthsOfIncome >= t.minMonthsIncome
  );
  const points = threshold?.points ?? 0;

  return {
    factor: factor?.name ?? "Savings Buffer",
    points,
    maxPoints: factor?.maxPoints ?? 120,
    description: factor?.laymanDescription ?? "",
  };
}

export function calculateCreditScore(
  data: ApplicantFinancialData,
  applicantId: string
): ScoredApplicant {
  const breakdown: ScoreBreakdownItem[] = [
    calculateDebtToIncomePoints(data),
    calculateEmploymentStabilityPoints(data),
    calculateEmploymentTypePoints(data),
    calculatePaymentHistoryPoints(data),
    calculateBankRelationshipPoints(data),
    calculateSavingsBufferPoints(data),
  ];

  const totalPoints = breakdown.reduce((sum, b) => sum + b.points, 0);
  const maxPossible = breakdown.reduce((sum, b) => sum + b.maxPoints, 0);
  const score = Math.round(
    BASE_SCORE + (totalPoints / maxPossible) * (850 - BASE_SCORE)
  );
  const clampedScore = Math.min(
    SCORING_RULES.scoreRange.max,
    Math.max(SCORING_RULES.scoreRange.min, score)
  );

  return {
    ...data,
    id: applicantId,
    score: clampedScore,
    scoreGrade: getScoreGrade(clampedScore),
    scoreBreakdown: breakdown,
    createdAt: new Date(),
  };
}
