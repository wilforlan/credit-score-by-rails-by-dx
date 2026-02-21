import { NextRequest, NextResponse } from "next/server";
import { ApplicantFinancialDataSchema } from "@/lib/schemas";
import { database } from "@/lib/database";
import { calculateCreditScore } from "@/lib/credit-scoring-engine";

export async function GET() {
  const applicants = database.applicants.list();
  const scored = database.scoredApplicants.list();

  const withScores = applicants.map((a) => {
    const scoreRecord = scored.find((s) => s.applicantId === a.id);
    return {
      id: a.id,
      email: a.email,
      monthlyIncome: a.monthlyIncome,
      employerName: a.employerName,
      employmentTenure: a.employmentTenure,
      score: scoreRecord?.score,
      scoreGrade: scoreRecord?.scoreGrade,
      createdAt: a.createdAt.toISOString(),
    };
  });

  return NextResponse.json({ applicants: withScores });
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const parsed = ApplicantFinancialDataSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.errors[0]?.message ?? "Invalid data" },
      { status: 400 }
    );
  }

  const record = database.applicants.create(parsed.data);
  const scored = calculateCreditScore(parsed.data, record.id);
  database.scoredApplicants.create(record.id, scored);

  return NextResponse.json({
    applicant: {
      id: record.id,
      email: record.email,
      score: scored.score,
      scoreGrade: scored.scoreGrade,
    },
  });
}
