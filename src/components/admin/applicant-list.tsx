"use client";

import { useEffect, useState } from "react";
import { Card, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type ApplicantWithScore = {
  id: string;
  email: string;
  monthlyIncome: number;
  employerName: string;
  employmentTenure: string;
  score?: number;
  scoreGrade?: string;
  createdAt: string;
};

const GRADE_VARIANTS: Record<string, "success" | "warning" | "error" | "info" | "default"> = {
  excellent: "success",
  very_good: "success",
  good: "info",
  fair: "warning",
  poor: "error",
};

function formatCurrency(n: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(n);
}

function formatTenure(value: string): string {
  const map: Record<string, string> = {
    less_than_6_months: "< 6 months",
    "6_to_12_months": "6-12 months",
    "1_to_3_years": "1-3 years",
    "3_to_5_years": "3-5 years",
    over_5_years: "5+ years",
  };
  return map[value] ?? value;
}

export function ApplicantList() {
  const [applicants, setApplicants] = useState<ApplicantWithScore[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/applicants")
      .then((res) => res.json())
      .then((data) => {
        setApplicants(data.applicants ?? []);
      })
      .catch(() => setApplicants([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <Card>
        <div className="flex items-center justify-center py-12">
          <span className="h-8 w-8 animate-spin rounded-full border-2 border-primary-600 border-t-transparent" />
        </div>
      </Card>
    );
  }

  if (applicants.length === 0) {
    return (
      <Card>
        <CardHeader
          title="Applicants"
          subtitle="Scored applicants will appear here"
        />
        <div className="rounded-lg border-2 border-dashed border-slate-200 py-12 text-center text-slate-500">
          No applicants yet. Add one using the form on the left.
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader
        title="Applicants"
        subtitle={`${applicants.length} applicant(s) on record`}
      />
      <div className="space-y-4">
        {applicants.map((a) => (
          <div
            key={a.id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-slate-200 bg-slate-50/50 p-4"
          >
            <div className="min-w-0 flex-1">
              <p className="font-medium text-slate-800">{a.email}</p>
              <p className="text-sm text-slate-600">
                {a.employerName} - {formatTenure(a.employmentTenure)}
              </p>
              <p className="text-sm text-slate-500">
                Income: {formatCurrency(a.monthlyIncome)}
              </p>
            </div>
            <div className="flex items-center gap-3">
              {a.score !== undefined && a.scoreGrade && (
                <div className="text-right">
                  <p className="text-2xl font-bold text-slate-800">{a.score}</p>
                  <Badge variant={GRADE_VARIANTS[a.scoreGrade] ?? "default"}>
                    {a.scoreGrade.replace("_", " ")}
                  </Badge>
                </div>
              )}
              <a href={`/admin/${a.id}`}>
                <Button variant="outline" className="text-sm">
                  View Details
                </Button>
              </a>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
