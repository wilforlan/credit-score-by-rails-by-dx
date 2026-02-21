"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Card, CardHeader } from "@/components/ui/card";
import { LogoutButton } from "@/components/admin/logout-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type ApplicantDetail = {
  applicant: {
    id: string;
    email: string;
    monthlyIncome: number;
    monthlyExpenses: number;
    existingDebts: Array<{
      type: string;
      balance: number;
      monthlyPayment: number;
      status: string;
    }>;
    employmentStatus: string;
    employmentTenure: string;
    employerName: string;
    bankAccountAgeMonths: number;
    hasBvn: boolean;
    savingsBalance?: number;
    createdAt: string;
  };
  scored: {
    score: number;
    scoreGrade: string;
    scoreBreakdown: Array<{
      factor: string;
      points: number;
      maxPoints: number;
      description: string;
    }>;
    createdAt: string;
  } | null;
};

function formatCurrency(n: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(n);
}

const GRADE_COLORS: Record<string, string> = {
  excellent: "bg-emerald-500",
  very_good: "bg-emerald-400",
  good: "bg-lime-400",
  fair: "bg-amber-400",
  poor: "bg-red-400",
};

export default function ApplicantDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [data, setData] = useState<ApplicantDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/applicants/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Not found");
        return res.json();
      })
      .then(setData)
      .catch(() => router.push("/admin"))
      .finally(() => setLoading(false));
  }, [id, router]);

  if (loading || !data) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <span className="h-10 w-10 animate-spin rounded-full border-2 border-primary-600 border-t-transparent" />
      </div>
    );
  }

  const { applicant, scored } = data;

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div>
          <Link
            href="/admin"
            className="text-sm text-primary-600 hover:underline"
          >
            Back to Admin
          </Link>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">
            {applicant.email}
          </h1>
          </div>
          <LogoutButton />
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader title="Financial Summary" />
          <dl className="space-y-3">
            <div className="flex justify-between">
              <dt className="text-slate-600">Monthly Income</dt>
              <dd className="font-medium">{formatCurrency(applicant.monthlyIncome)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-600">Monthly Expenses</dt>
              <dd className="font-medium">{formatCurrency(applicant.monthlyExpenses)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-600">Savings Balance</dt>
              <dd className="font-medium">
                {applicant.savingsBalance !== undefined
                  ? formatCurrency(applicant.savingsBalance)
                  : "N/A"}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-600">Employer</dt>
              <dd className="font-medium">{applicant.employerName}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-600">Employment Tenure</dt>
              <dd className="font-medium">{applicant.employmentTenure.replace(/_/g, " ")}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-600">Bank Account Age</dt>
              <dd className="font-medium">{applicant.bankAccountAgeMonths} months</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-600">Has BVN</dt>
              <dd className="font-medium">{applicant.hasBvn ? "Yes" : "No"}</dd>
            </div>
          </dl>
        </Card>

        {scored && (
          <Card>
            <CardHeader
              title="Credit Score"
              subtitle={`Calculated ${new Date(scored.createdAt).toLocaleDateString()}`}
            />
            <div className="mb-6 flex items-center gap-4">
              <div
                className={`flex h-24 w-24 items-center justify-center rounded-2xl text-3xl font-bold text-white ${
                  GRADE_COLORS[scored.scoreGrade] ?? "bg-slate-400"
                }`}
              >
                {scored.score}
              </div>
              <div>
                <Badge
                  variant={
                    ["excellent", "very_good", "good"].includes(scored.scoreGrade)
                      ? "success"
                      : scored.scoreGrade === "fair"
                        ? "warning"
                        : "error"
                  }
                >
                  {scored.scoreGrade.replace("_", " ")}
                </Badge>
                <p className="mt-1 text-sm text-slate-600">
                  Score range: 300 - 850
                </p>
              </div>
            </div>
            <h3 className="mb-3 font-medium text-slate-800">Score Breakdown</h3>
            <div className="space-y-3">
              {scored.scoreBreakdown.map((item) => (
                <div key={item.factor} className="rounded-lg bg-slate-50 p-3">
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="font-medium text-slate-700">{item.factor}</span>
                    <span className="text-slate-600">
                      {item.points} / {item.maxPoints}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-primary-500 transition-all"
                      style={{
                        width: `${(item.points / item.maxPoints) * 100}%`,
                      }}
                    />
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{item.description}</p>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>

      {applicant.existingDebts.length > 0 && (
        <Card>
          <CardHeader title="Existing Debts" />
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-slate-600">
                  <th className="pb-2 font-medium">Type</th>
                  <th className="pb-2 font-medium">Balance</th>
                  <th className="pb-2 font-medium">Monthly Payment</th>
                  <th className="pb-2 font-medium">Payment History</th>
                </tr>
              </thead>
              <tbody>
                {applicant.existingDebts.map((d, i) => (
                  <tr key={i} className="border-b border-slate-100">
                    <td className="py-3">{d.type.replace("_", " ")}</td>
                    <td className="py-3">{formatCurrency(d.balance)}</td>
                    <td className="py-3">{formatCurrency(d.monthlyPayment)}</td>
                    <td className="py-3">{d.status.replace("_", " ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <div className="flex gap-4">
        <Link href="/scoring-rules">
          <Button variant="outline">View Scoring Rules</Button>
        </Link>
        <Link href="/admin">
          <Button>Back to Admin</Button>
        </Link>
      </div>
    </div>
  );
}
