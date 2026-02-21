import { NextResponse } from "next/server";
import { database } from "@/lib/database";
import { calculateCreditScore } from "@/lib/credit-scoring-engine";
import { MOCK_APPLICANTS } from "@/lib/mock-data";

export async function POST() {
  const existing = database.applicants.list();
  if (existing.length > 0) {
    return NextResponse.json({
      message: "Database already has data. Skipping seed.",
      count: existing.length,
    });
  }

  let count = 0;
  for (const data of MOCK_APPLICANTS) {
    const record = database.applicants.create(data);
    const scored = calculateCreditScore(data, record.id);
    database.scoredApplicants.create(record.id, scored);
    count++;
  }

  return NextResponse.json({
    message: `Seeded ${count} sample applicants`,
    count,
  });
}
