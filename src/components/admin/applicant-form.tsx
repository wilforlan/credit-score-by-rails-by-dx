"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ApplicantFinancialDataSchema } from "@/lib/schemas";
import type { ApplicantFinancialData, ExistingCredit } from "@/lib/schemas";

type ApplicantFormProps = {
  onSuccess: () => void;
};

const EMPLOYMENT_STATUS_OPTIONS = [
  { value: "employed", label: "Employed (Permanent)" },
  { value: "self_employed", label: "Self-Employed" },
  { value: "contract", label: "Contract" },
  { value: "probation", label: "Probation" },
];

const EMPLOYMENT_TENURE_OPTIONS = [
  { value: "less_than_6_months", label: "Less than 6 months" },
  { value: "6_to_12_months", label: "6 to 12 months" },
  { value: "1_to_3_years", label: "1 to 3 years" },
  { value: "3_to_5_years", label: "3 to 5 years" },
  { value: "over_5_years", label: "Over 5 years" },
];

const PAYMENT_HISTORY_OPTIONS = [
  { value: "always_on_time", label: "Always on time" },
  { value: "mostly_on_time", label: "Mostly on time" },
  { value: "occasional_late", label: "Occasionally late" },
  { value: "no_history", label: "No credit history" },
];

const CREDIT_TYPE_OPTIONS = [
  { value: "loan", label: "Loan" },
  { value: "overdraft", label: "Overdraft" },
  { value: "credit_card", label: "Credit Card" },
  { value: "hire_purchase", label: "Hire Purchase" },
];

const initialFormState: ApplicantFinancialData = {
  email: "",
  monthlyIncome: 0,
  monthlyExpenses: 0,
  existingDebts: [],
  employmentStatus: "employed",
  employmentTenure: "1_to_3_years",
  employerName: "",
  bankAccountAgeMonths: 0,
  hasBvn: true,
  savingsBalance: 0,
};

export function ApplicantForm({ onSuccess }: ApplicantFormProps) {
  const [formData, setFormData] = useState<ApplicantFinancialData>({
    ...initialFormState,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const updateField = <K extends keyof ApplicantFinancialData>(
    field: K,
    value: ApplicantFinancialData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const addDebt = () => {
    setFormData((prev) => ({
      ...prev,
      existingDebts: [
        ...prev.existingDebts,
        {
          type: "loan",
          balance: 0,
          monthlyPayment: 0,
          status: "no_history",
        },
      ],
    }));
  };

  const updateDebt = (index: number, updates: Partial<ExistingCredit>) => {
    setFormData((prev) => ({
      ...prev,
      existingDebts: prev.existingDebts.map((d, i) =>
        i === index ? { ...d, ...updates } : d
      ),
    }));
  };

  const removeDebt = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      existingDebts: prev.existingDebts.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const parsed = ApplicantFinancialDataSchema.safeParse({
      ...formData,
      monthlyIncome: Number(formData.monthlyIncome) || 0,
      monthlyExpenses: Number(formData.monthlyExpenses) || 0,
      bankAccountAgeMonths: Number(formData.bankAccountAgeMonths) || 0,
      savingsBalance: formData.savingsBalance
        ? Number(formData.savingsBalance)
        : 0,
      existingDebts: formData.existingDebts.map((d) => ({
        ...d,
        balance: Number(d.balance) || 0,
        monthlyPayment: Number(d.monthlyPayment) || 0,
      })),
    });

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      parsed.error.errors.forEach((err) => {
        const path = err.path.join(".");
        fieldErrors[path] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("/api/applicants", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setErrors({ submit: data.error ?? "Failed to create applicant" });
        return;
      }

      setFormData({ ...initialFormState });
      onSuccess();
    } catch {
      setErrors({ submit: "Network error. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        label="Email"
        type="email"
        value={formData.email}
        onChange={(e) => updateField("email", e.target.value)}
        error={errors.email}
        placeholder="applicant@example.com"
        required
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Monthly Income (NGN)"
          type="number"
          min={1}
          value={formData.monthlyIncome || ""}
          onChange={(e) =>
            updateField("monthlyIncome", Number(e.target.value) || 0)
          }
          error={errors.monthlyIncome}
          placeholder="450000"
        />
        <Input
          label="Monthly Expenses (NGN)"
          type="number"
          min={0}
          value={formData.monthlyExpenses || ""}
          onChange={(e) =>
            updateField("monthlyExpenses", Number(e.target.value) || 0)
          }
          error={errors.monthlyExpenses}
          placeholder="120000"
        />
      </div>

      <Input
        label="Employer Name"
        value={formData.employerName}
        onChange={(e) => updateField("employerName", e.target.value)}
        error={errors.employerName}
        placeholder="Company name"
        required
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Select
          label="Employment Status"
          options={EMPLOYMENT_STATUS_OPTIONS}
          value={formData.employmentStatus}
          onChange={(e) =>
            updateField(
              "employmentStatus",
              e.target.value as ApplicantFinancialData["employmentStatus"]
            )
          }
          error={errors.employmentStatus}
        />
        <Select
          label="Employment Tenure"
          options={EMPLOYMENT_TENURE_OPTIONS}
          value={formData.employmentTenure}
          onChange={(e) =>
            updateField(
              "employmentTenure",
              e.target.value as ApplicantFinancialData["employmentTenure"]
            )
          }
          error={errors.employmentTenure}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Bank Account Age (months)"
          type="number"
          min={0}
          value={formData.bankAccountAgeMonths || ""}
          onChange={(e) =>
            updateField("bankAccountAgeMonths", Number(e.target.value) || 0)
          }
          error={errors.bankAccountAgeMonths}
          placeholder="24"
        />
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">
            Has BVN
          </label>
          <select
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-800"
            value={formData.hasBvn ? "yes" : "no"}
            onChange={(e) => updateField("hasBvn", e.target.value === "yes")}
          >
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>
      </div>

      <Input
        label="Savings Balance (NGN)"
        type="number"
        min={0}
        value={formData.savingsBalance ?? ""}
        onChange={(e) =>
          updateField(
            "savingsBalance",
            e.target.value ? Number(e.target.value) : 0
          )
        }
        error={errors.savingsBalance}
        placeholder="Optional"
      />

      <div>
        <div className="mb-2 flex items-center justify-between">
          <label className="text-sm font-medium text-slate-700">
            Existing Debts
          </label>
          <Button
            type="button"
            variant="ghost"
            onClick={addDebt}
            className="text-sm"
          >
            Add Debt
          </Button>
        </div>
        <div className="space-y-4">
          {formData.existingDebts.map((debt, index) => (
            <div
              key={index}
              className="rounded-lg border border-slate-200 bg-slate-50 p-4"
            >
              <div className="mb-3 flex justify-between">
                <span className="text-sm font-medium text-slate-600">
                  Debt #{index + 1}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => removeDebt(index)}
                  className="text-sm text-red-600 hover:bg-red-50"
                >
                  Remove
                </Button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Select
                  label="Type"
                  options={CREDIT_TYPE_OPTIONS}
                  value={debt.type}
                  onChange={(e) =>
                    updateDebt(index, {
                      type: e.target.value as ExistingCredit["type"],
                    })
                  }
                />
                <Select
                  label="Payment History"
                  options={PAYMENT_HISTORY_OPTIONS}
                  value={debt.status}
                  onChange={(e) =>
                    updateDebt(index, {
                      status: e.target.value as ExistingCredit["status"],
                    })
                  }
                />
                <Input
                  label="Balance (NGN)"
                  type="number"
                  min={0}
                  value={debt.balance || ""}
                  onChange={(e) =>
                    updateDebt(index, {
                      balance: Number(e.target.value) || 0,
                    })
                  }
                />
                <Input
                  label="Monthly Payment (NGN)"
                  type="number"
                  min={0}
                  value={debt.monthlyPayment || ""}
                  onChange={(e) =>
                    updateDebt(index, {
                      monthlyPayment: Number(e.target.value) || 0,
                    })
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {errors.submit && (
        <p className="text-sm text-red-600">{errors.submit}</p>
      )}

      <Button type="submit" isLoading={isLoading} className="w-full">
        Create & Score Applicant
      </Button>
    </form>
  );
}
