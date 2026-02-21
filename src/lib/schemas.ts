import { z } from "zod";

export const EmploymentStatusSchema = z.enum([
  "employed",
  "self_employed",
  "contract",
  "probation",
]);

export const EmploymentTenureSchema = z.enum([
  "less_than_6_months",
  "6_to_12_months",
  "1_to_3_years",
  "3_to_5_years",
  "over_5_years",
]);

export const PaymentHistorySchema = z.enum([
  "no_history",
  "occasional_late",
  "mostly_on_time",
  "always_on_time",
]);

export const ExistingCreditSchema = z.object({
  type: z.enum(["loan", "overdraft", "credit_card", "hire_purchase"]),
  balance: z.number().nonnegative(),
  monthlyPayment: z.number().nonnegative(),
  status: PaymentHistorySchema,
});

export const ApplicantFinancialDataSchema = z.object({
  email: z.string().email(),
  monthlyIncome: z.number().positive(),
  monthlyExpenses: z.number().nonnegative(),
  existingDebts: z.array(ExistingCreditSchema).default([]),
  employmentStatus: EmploymentStatusSchema,
  employmentTenure: EmploymentTenureSchema,
  employerName: z.string().min(1),
  bankAccountAgeMonths: z.number().nonnegative(),
  hasBvn: z.boolean(),
  savingsBalance: z.number().nonnegative().optional(),
});

export type EmploymentStatus = z.infer<typeof EmploymentStatusSchema>;
export type EmploymentTenure = z.infer<typeof EmploymentTenureSchema>;
export type PaymentHistory = z.infer<typeof PaymentHistorySchema>;
export type ExistingCredit = z.infer<typeof ExistingCreditSchema>;
export type ApplicantFinancialData = z.infer<typeof ApplicantFinancialDataSchema>;

export const ScoredApplicantSchema = ApplicantFinancialDataSchema.extend({
  id: z.string().uuid(),
  score: z.number().min(300).max(850),
  scoreGrade: z.enum(["poor", "fair", "good", "very_good", "excellent"]),
  scoreBreakdown: z.array(
    z.object({
      factor: z.string(),
      points: z.number(),
      maxPoints: z.number(),
      description: z.string(),
    })
  ),
  createdAt: z.coerce.date(),
});

export type ScoredApplicant = z.infer<typeof ScoredApplicantSchema>;
